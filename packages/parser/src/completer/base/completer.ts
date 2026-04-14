import {CommonTokenStream, Lexer, Token} from 'antlr4ng';
import {DefaultSQLCompleterConfig, SQLCompleterConfig} from '../types/config';
import {
    AutocompleteOption,
    AutocompleteOptionType,
    CompletionsItems,
    Cursor,
    MetaInfo,
} from '../types/interface';
import {TokenList} from 'antlr4-c3';
import {isInvalidTokenString} from '../hive/util';
import {SplitLexer, SplitParser} from '../../grammar/split';
import {ParserErrorStrategy} from './error';

export abstract class BaseCompleter {
    abstract preferredRulesColumn: number[];
    abstract preferredRulesTable: number[];
    abstract preferredRulesDatabase: number[];
    abstract preferredSnippet: number[];

    /** 是否是补全，用于区分 findCursorToken 遇到token最后一个字符的行为*/
    is_completion: boolean = false;
    /** 忽略原有字母排序，需要更优先排序的关键词 */
    preferredKeywords: Record<string, string> = {};

    /** 设置优先关键词 */
    setPreferredKeywords(keywords: Record<string, string>) {
        this.preferredKeywords = keywords;
    }

    constructor(
        config: SQLCompleterConfig,
        _default?: DefaultSQLCompleterConfig,
    ) {
        this.preferredKeywords =
            config.preferredKeywords ?? _default?.preferredKeywords ?? {};
        this.getColumnsByTable = config.getColumnsByTable;
        this.getTableNamesByDataBase = config.getTableNamesByDataBase;
        this.getDataBaseByPrefix = config.getDataBaseByPrefix;
    }

    /** 是否需要库名 */
    isDatabaseNeeded(ruleId: number, ruleList: string[]) {
        return (
            this.preferredRulesDatabase.includes(ruleId) ||
            ruleList.includes('databaseName')
        );
    }

    /** 是否需要表名 */
    isTableNameNeeded(ruleId: number) {
        return this.preferredRulesTable.includes(ruleId);
    }

    /** 是否需要字段名 */
    isColumnNeeded(ruleId) {
        return this.preferredRulesColumn.includes(ruleId);
    }

    /** 匹配规则 */
    isRuleNeeded(ruleId) {
        return this.preferredSnippet.includes(ruleId);
    }

    /** 获取options */
    promiseOption() {
        const promises: Promise<AutocompleteOption[]>[] = [];
        const completeItems: AutocompleteOption[] = [];

        return {
            push: (promise: Promise<AutocompleteOption[]>) => {
                promises.push(promise);
            },
            next: completeItems,
            walk: async () => {
                const res = await Promise.all(promises);
                res.map((item) => {
                    completeItems.push(...item);
                });
                return completeItems;
            },
        };
    }

    /** 扩展token group */
    expandTokenGroup(token: string, itemsStringFromTokens: string[]) {
        if (token) {
            if (token.includes('ORDER')) {
                itemsStringFromTokens.push('ORDER BY');
            }
            if (token.includes('GROUP')) {
                itemsStringFromTokens.push('GROUP BY');
            }
            if (token.includes('UNION')) {
                itemsStringFromTokens.push('UNION ALL');
            }
            if (
                [
                    'OUTER',
                    'RIGHT',
                    'LEFT',
                    'INNER',
                    'FULL',
                    'CROSS',
                    'NATURAL',
                ].includes(token)
            ) {
                itemsStringFromTokens.push(`${token} JOIN`);
            }
        }
    }

    /**
     * 生成自动补全选项
     * @param value - 选项值
     * @param type - 选项类型，默认为关键字
     * @returns 自动补全选项
     */
    genAutocompleteOption(
        value: string,
        type = AutocompleteOptionType.KEYWORD,
        info?: Record<string, string>,
    ): AutocompleteOption {
        return {
            value,
            optionType: type,
            label: value,
            info,
        };
    }

    /**
     * 处理关键词
     */
    getMonacoCompletionItems(items: AutocompleteOption[]) {
        return [...items].map((item, index) => {
            return {
                label: item.label,
                kind: item.optionType,
                insertText: item.value,
                sortText: (index * 2 + 1000000).toString(), // 设置排序文本
                info: item.info,
            };
        });
    }

    /** 获取token名称 */
    private tokenTypeToCandidateString<T extends Lexer>(
        lexer: T,
        token_type: number,
    ): string {
        return lexer.vocabulary
            .getLiteralName(token_type)
            ?.replace(/^'|'$/g, '');
    }

    /** 推荐token */
    generateCandidatesFromTokens<T extends Lexer>(
        lexer: T,
        [token, tokens]: [number, TokenList],
    ) {
        const current = this.tokenTypeToCandidateString(lexer, token);
        return current;
        // const next = tokens.map((token) => {
        //     return this.tokenTypeToCandidateString(lexer, token);
        // });

        // return current ? [current, ...next].join(' ') : '';
    }

    /** 模糊匹配数据集 */
    getDataBaseByPrefix: SQLCompleterConfig['getDataBaseByPrefix'];

    /** 获取表名 */
    getTableNamesByDataBase: SQLCompleterConfig['getTableNamesByDataBase'];

    /** 获取字段名 */
    getColumnsByTable: SQLCompleterConfig['getColumnsByTable'];

    /** 搜索库名 */
    async genDatabaseSuggestions(prefix: string) {
        const completeItems: AutocompleteOption[] = [];
        const databases = await this.getDataBaseByPrefix(prefix?.trim());
        databases.map((database) => {
            completeItems.push(
                this.genAutocompleteOption(
                    database.name,
                    AutocompleteOptionType.DATABASE,
                    database.info,
                ),
            );
        });
        return completeItems;
    }

    /** 推荐表名 */
    async genTableSuggestions(prefix: string, db?: string) {
        const completeItems: AutocompleteOption[] = [];
        const tables = await this.getTableNamesByDataBase(prefix, db);
        tables.map((table) => {
            completeItems.push(
                this.genAutocompleteOption(
                    table.name,
                    AutocompleteOptionType.TABLE,
                    table.info,
                ),
            );
        });
        return completeItems;
    }

    /** 推荐字段 */
    async genColumnSuggestions(
        table_name: string,
        prefix?: string,
        db?: string,
    ) {
        const completeItems: AutocompleteOption[] = [];

        const columns = await this.getColumnsByTable(
            table_name,
            isInvalidTokenString(prefix) ? '' : prefix,
            db,
        );
        columns.map((column) => {
            completeItems.push(
                this.genAutocompleteOption(
                    column.name,
                    AutocompleteOptionType.COLUMN,
                    column.info,
                ),
            );
        });
        return completeItems;
    }

    /**
     * 处理关键词
     */
    newKeywordItems(items: string[]) {
        return Array.from(new Set(items)).map((item, index) => {
            return {
                label: item,
                kind: AutocompleteOptionType.KEYWORD,
                insertText: item,
                sortText: this.preferredKeywords[item]
                    ? 'a'
                    : 'z' + index.toString(), // 如果是频关键词中的，设置排序文本
            };
        });
    }

    /** 通过cursor寻找token */
    findTokenByCursor(tokenStream: CommonTokenStream, cursor: Cursor) {
        const allTokens = tokenStream.getTokens();
        const tokenIndex = this.findCursorToken(allTokens, cursor)?.tokenIndex;
        // console.log(
        //     'findTokenByCursor',
        //     cursor,
        //     tokenIndex,
        //     allTokens[tokenIndex ?? allTokens.length - 1].text,
        // );
        const tokenString =
            allTokens[tokenIndex ?? allTokens.length - 1].text.trim();
        return {tokenIndex, tokenString};
    }

    /**
     * 获取光标对应的token顺序
     * @param tokenStream
     * @param cursor
     * @returns
     */
    findCursorToken(
        allTokens: Token[],
        cursor: {lineNumber: number; column: number},
    ) {
        const {lineNumber: caretLine, column} = cursor;
        const caretCol = column - 1;
        let left = 0;
        let right = allTokens.length - 1;

        while (left <= right) {
            const mid = left + ((right - left) >> 1);
            const token = allTokens[mid];
            const next_token = allTokens[mid + 1];
            /** 比当前元素大 */
            if (token.line > caretLine) {
                right = mid - 1;
            } else if (token.line === caretLine) {
                // 范围计算是左开右闭(3, 4]，但是针对0坐标是[0，4]
                if (token.column + (token.text?.length ?? 0) == caretCol) {
                    return this.is_completion ? token : next_token;
                } else if (token.column == caretCol && caretCol == 0) {
                    return token;
                } else if (token.column >= caretCol) {
                    right = mid - 1;
                } else if (
                    /** 当前同行，比元素小 */
                    token.column + (token.text?.length ?? 0) <
                    caretCol
                ) {
                    left = mid + 1;
                } else {
                    return token;
                }
            } else if (token.line < caretLine) {
                /** 处理有多行的情况 */
                if (next_token?.line && next_token.line - token.line > 1) {
                    if (
                        next_token.line >= caretLine &&
                        token.line <= caretLine
                    ) {
                        if (
                            next_token.line == caretLine &&
                            next_token.column > caretCol
                        ) {
                            return token;
                        } else {
                            left = mid + 1;
                        }
                        return token;
                    } else {
                        left = mid + 1;
                    }
                } else {
                    /** 单行 */
                    left = mid + 1;
                }
            }
        }
        return undefined;
    }

    /** 支持split */
    genSplitParser(input) {
        const split_lexer = new SplitLexer(input);
        const split_token_stream = new CommonTokenStream(split_lexer);

        const split_parser = new SplitParser(split_token_stream);
        split_token_stream.fill();
        split_parser.removeErrorListeners();
        split_parser.errorHandler = new ParserErrorStrategy();
        return {split_lexer, split_token_stream, split_parser};
    }

    /** 补全 */
    abstract completionsFor(
        code: string,
        cursor: Cursor,
    ): Promise<CompletionsItems[]>;

    /** 获取当前sql中的表信息 */
    abstract genMetaInfo(sql: string, cursor: Cursor): Promise<MetaInfo[]>;
}
