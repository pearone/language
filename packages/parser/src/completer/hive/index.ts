// import HiveSQLParser from "./parser";
import {CodeCompletionCore, type ICandidateRule} from 'antlr4-c3';
import {
    CharStreams,
    CommonTokenStream,
    ParseTreeWalker,
    type ParserRuleContext,
    type Token,
} from 'antlr4ng';
import {HiveLexer, HiveParser} from '../../grammar/hive';
import {ParserErrorStrategy} from '../base/error';

import {
    type AtomSelectStatementContext,
    SelectItemContext,
    type SwitchDatabaseStatementContext,
    TableSourceContext,
} from '../../grammar/hive/HiveParser';
import {HiveSQLVisitor, type TableDetail} from './visitor';

import {HiveSplitLexer} from '../../grammar/hive-split/HiveSplitLexer';
import {HiveSplitParser} from '../../grammar/hive-split/HiveSplitParser';
import {BaseCompleter} from '../base/completer';
import {default_prefer_keywords} from '../base/constant';
import type {SQLCompleterConfig} from '../types/config';
import {
    type AutocompleteOption,
    AutocompleteOptionType,
    type CompletionsItems,
    type Cursor,
    type CursorSQL,
    type CursorToken,
    EntityContextType,
    type EntityInfo,
    LanguageType,
    type MetaInfo,
    type UseGrammarType,
} from '../types/interface';
import {HIVE_KEYWORDS} from './keywords';
import {HiveSQLListener} from './listener/listener';
import {HiveSQLMetaInfoVisitor} from './meta-visitor';
import {HiveSplitVisitor} from './split-visitor';
import {isInvalidTokenString} from './util';

export class HiveSQLCompleter extends BaseCompleter {
    preferredRulesDatabase: number[];
    preferredSnippet: number[];

    type = LanguageType.Hive;
    lexer: HiveLexer;
    parser: HiveParser;
    visitor: HiveSQLVisitor | undefined = undefined;
    listener: HiveSQLListener | undefined = undefined;
    /**所有token*/
    allTokens: Token[] = [];
    /**当前token*/
    tokenString = '';
    /**当前token的index*/
    tokenIndex = 0;

    /** 需要db的地方 */
    preferredRulesDb: number[] = [HiveParser.RULE_dataBaseName];

    /** 需要table的地方，一定要有:tb、tb_alias、db.tb*/
    preferredRulesTable: number[] = [HiveParser.RULE_tableName];

    /** 需要column的地方，一定要有:col、tb.col、tb_alias.col */
    preferredRulesColumn: number[] = [
        // HiveParser.RULE_selectItem,
        // HiveParser.RULE_columnRefOrder,
        // HiveParser.RULE_tableOrColumn,
        HiveParser.RULE_id_,
    ];

    /** 需要匹配的规则 */
    preferredRuleOptions = [
        // 先匹配table，table需要放在前面
        this.preferredRulesTable,
        this.preferredRulesColumn,
        this.preferredRulesDb,
    ];

    /**
     * 忽略的token
     */
    ignoreTokens: number[] = [HiveParser.KW_ABORT];

    use_grammar_range: UseGrammarType<SwitchDatabaseStatementContext>;
    /**
     * 有没有写 use db;
     */
    used_db: undefined | string = undefined;

    /** constructor */
    constructor(config: SQLCompleterConfig) {
        super(config, {
            preferredKeywords: default_prefer_keywords,
        });

        this.allTokens = [];
        this.tokenString = '';
        this.tokenIndex = 0;
    }

    /** 获取当前cursor所在的sql */
    async genCursorSQL(
        code: string,
        cursor: Cursor,
        replace = '',
    ): Promise<CursorSQL> {
        const {tokenIndex, currStatement} = this.splitCurrentStatement(
            code,
            cursor,
        );

        const inputStream = CharStreams.fromString(currStatement);
        const lexer = new HiveLexer(inputStream);
        const tokenStream = new CommonTokenStream(lexer);
        tokenStream.fill();
        const allTokens = tokenStream.getTokens();

        /**
         * 方案： https://docs.58corp.com/#/space/1818901946740834304
         * 需要记录光标位于那两个关键字的范围内
         */
        const rule_start_keyword = [],
            rule_end_keyword = [];

        const sql = allTokens.reduce((pre, cur, index) => {
            if (cur.type === -1 && index !== tokenIndex) {
                return pre;
            }
            const text = cur.text;
            const upper_text = cur.text.toUpperCase();

            if (index < tokenIndex) {
                if (HIVE_KEYWORDS.includes(upper_text)) {
                    rule_start_keyword.push(upper_text);
                }
            } else if (index > tokenIndex) {
                if (HIVE_KEYWORDS.includes(upper_text)) {
                    rule_end_keyword.push(upper_text);
                }
            }

            if (index === tokenIndex) {
                if (cur.type === -1) {
                    return pre + replace;
                } else {
                    return pre + cur.text + replace;
                }
            }
            return pre + cur.text;
        }, '');

        return Promise.resolve({
            sql,
            rule: [...rule_start_keyword, '{{FILL_HERE}}', ...rule_end_keyword],
        });
    }

    /**
     * 获取当前cursor的token
     */
    async genCursorToken(code: string, cursor: Cursor): Promise<CursorToken> {
        const inputStream = CharStreams.fromString(code);
        const lexer = new HiveLexer(inputStream);
        const tokenStream = new CommonTokenStream(lexer);
        tokenStream.fill();

        const allTokens = tokenStream.getTokens();
        const selected_token = this.findCursorToken(allTokens, cursor);

        return Promise.resolve({
            text: selected_token.text,
            start: selected_token.start,
            stop: selected_token.stop,
            line: selected_token.line,
            column: selected_token.column,
            tokenIndex: selected_token.tokenIndex,
            type: selected_token.type,
        });
    }

    /**
     * 获取sql meta信息
     * @param code
     * @param cursor
     */
    async genMetaInfo(
        origin_code: string,
        cursor: Cursor,
    ): Promise<MetaInfo[]> {
        const {currStatement, tokenIndex} = this.splitCurrentStatement(
            origin_code,
            cursor,
        );

        if (tokenIndex === undefined) {
            return Promise.resolve([] as MetaInfo[]);
        }

        const parser = this.genHiveParser(currStatement);
        parser.removeErrorListeners();
        parser.errorHandler = new ParserErrorStrategy();

        const visitor = new HiveSQLMetaInfoVisitor(this.used_db);
        const _parseUseTree = parser.program();
        _parseUseTree.accept(visitor);

        const meta_info: MetaInfo[] = [...visitor.meta_info];

        return meta_info;
    }

    /**
     * 获取sql entity信息
     * @param code
     * @param cursor
     */
    async genEntityByCursor(code: string, cursor: Cursor): Promise<EntityInfo> {
        // this.splitCurrentStatement(code, cursor);
        const {tokenIndex, split_input, token} = this.splitCurrentSubQuery(
            code,
            cursor,
        );
        // console.log(
        //     'after split',
        //     token.map((item) => item.text),
        //     split_input,
        //     CharStreams.fromString(split_input),
        //     this.used_db,
        // );
        const inputStream = CharStreams.fromString(split_input);
        const lexer = new HiveLexer(inputStream);
        const tokenStream = new CommonTokenStream(lexer);
        const parser = new HiveParser(tokenStream);
        const visitor = new HiveSQLVisitor(
            tokenIndex,
            this.use_grammar_range?.database,
        );
        const _parseTree = parser.program();
        _parseTree.accept(visitor);

        const all_tokens = tokenStream.getTokens();
        const cursor_token = all_tokens[tokenIndex];
        // console.log('token_table', visitor.token_table);
        // console.log('token_column', visitor.token_column);
        // console.log(
        //     'hive genEntityByCursor',
        //     cursor_token,
        //     visitor,
        //     tokenIndex,
        //     token[tokenIndex],
        //     token.map((item) => item.text),
        //     all_tokens.map((item) => item.text),
        //     all_tokens[tokenIndex],
        // );

        const res_map = {};

        if (visitor.token_column) {
            // 存在token_column，说明cursor落在column中
            let {start, end, db_name, table_name, column_name, alias, text} =
                visitor.token_column;
            const entity_info = {db_name, table_name, column_name, text};
            // 判断是否为自定义变量
            if (visitor.token_column.is_date_variable) {
                // 增加 ${ 两个字符的偏移
                res_map[start + 2] = {
                    type: EntityContextType.DATE_VARIABLE,
                    ...entity_info,
                };
            }
            if (visitor.token_column.ctx instanceof SelectItemContext) {
                // 如果在 SelectItemContext 中，拿到column的位置
                const column = visitor.token_column.ctx.columnName();
                start = column.start.tokenIndex;
                end = column.stop.tokenIndex;
            }
            if (end - start > 4) {
                res_map[start] = {
                    type: EntityContextType.DATABASE,
                    ...entity_info,
                };
                res_map[start + 2] = {
                    type: EntityContextType.TABLE,
                    ...entity_info,
                };
                res_map[start + 4] = {
                    type: EntityContextType.COLUMN,
                    ...entity_info,
                };
            } else if (end - start === 2) {
                res_map[start] = {
                    type: EntityContextType.TABLE,
                    ...entity_info,
                };
                res_map[start + 2] = {
                    type: EntityContextType.COLUMN,
                    ...entity_info,
                };
            } else if (end === start) {
                res_map[start] = {
                    type: EntityContextType.COLUMN,
                    ...entity_info,
                };
            }

            /**
             * 注：这里将别名处理为了所对应的类型，如需区分可以定义为EntityContextType.Alias
             * 下面的table以及mysql中同上
             */
            if (visitor.token_column.alias) {
                res_map[
                    (
                        visitor.token_column.ctx as SelectItemContext
                    )._alias.start.tokenIndex
                ] = {type: EntityContextType.COLUMN, ...entity_info};
            }
        }

        if (visitor.token_table && !visitor.token_table.is_sub_query_table) {
            // console.log('token_table', visitor.token_table);
            let {start, end, db_name, table_name, alias} = visitor.token_table;
            const entity_info = {db_name, table_name, alias};
            if (visitor.token_table.ctx instanceof TableSourceContext) {
                // 如果在SelectColumnElementContext中，拿到column的位置
                const table = visitor.token_table.ctx.tableName();
                start = table.start.tokenIndex;
                end = table.stop.tokenIndex;
            }
            if (end - start === 2) {
                res_map[start] = {
                    type: EntityContextType.DATABASE,
                    ...entity_info,
                };
                res_map[start + 2] = {
                    type: EntityContextType.TABLE,
                    ...entity_info,
                };
            } else if (end === start) {
                res_map[start] = {
                    type: EntityContextType.TABLE,
                    ...entity_info,
                };
            }

            if (visitor.token_table.alias) {
                res_map[visitor.token_table.ctx._alias.start.tokenIndex] = {
                    type: EntityContextType.TABLE,
                    ...entity_info,
                };
            }
        }

        if (visitor.token_db) {
            res_map[visitor.token_db.ctx.start.tokenIndex] = {
                type: EntityContextType.DATABASE,
                ...visitor.token_db,
            };
        }
        // console.log('return', res_map[tokenIndex]);
        const res = res_map[tokenIndex];
        // 处理别名 实体为alias的不用处理
        if (res && res.type !== EntityContextType.ALIAS) {
            if (
                res.column_name &&
                visitor.column_alias_mapping[res.column_name]
            ) {
                // console.log(
                //     'column_alias_mapping',
                //     listener.column_alias_mapping,
                //     listener.column_alias_mapping[res.column_name],
                // );
                const column_info =
                    visitor.column_alias_mapping[res.column_name];
                res.column_name = column_info.column_name;
                res.table_name = column_info.table_name;
                res.db_name = column_info.db_name;
            }
            if (res.table_name && visitor.table_alias_mapping[res.table_name]) {
                const table_info = visitor.table_alias_mapping[res.table_name];
                res.table_name = table_info.table_name;
                res.db_name = table_info.db_name;
            }
        }

        // 如果column找不到tb db，需要找到当前语句中可能的tb db
        if (res && res.type === EntityContextType.COLUMN && !res.db_name) {
            const tables = visitor.token_query?.tables || [];
            res.candidate_tables = tables.map((table) => {
                return {
                    table_name: table.table_name,
                    db_name: table.db_name,
                };
            });
        }
        // console.log('query', visitor.outer_query_range, visitor.token_query);

        return (
            res_map[tokenIndex] || {
                type: EntityContextType.KEY_WORD,
                text: cursor_token.text,
            }
        );
    }

    async genSubQueryByCursor(
        code: string,
        cursor: Cursor,
    ): Promise<{start_offset: number; end_offset: number}[]> {
        // this.splitCurrentStatement(code, cursor);
        const {tokenIndex, split_input, token, tokenIndexOffset} =
            this.splitCurrentSubQuery(code, cursor);
        // console.log(
        //     'after split',
        //     token.map((item) => item.text),
        //     split_input,
        //     CharStreams.fromString(split_input),
        //     this.used_db,
        // );
        const inputStream = CharStreams.fromString(split_input);
        const lexer = new HiveLexer(inputStream);
        const tokenStream = new CommonTokenStream(lexer);
        const parser = new HiveParser(tokenStream);
        const visitor = new HiveSQLVisitor(
            tokenIndex,
            this.use_grammar_range?.database,
        );
        const _parseTree = parser.program();
        _parseTree.accept(visitor);

        const all_tokens = tokenStream.getTokens();
        const cursor_token = all_tokens[tokenIndex];
        console.log('listener.token_sub_query', visitor.token_sub_query);

        return visitor.token_sub_query
            .map((query) => {
                return {
                    start_offset:
                        all_tokens[query.start].start + tokenIndexOffset,
                    end_offset:
                        all_tokens[query.end].text === ';'
                            ? all_tokens[query.end].stop - 1
                            : all_tokens[query.end].stop + tokenIndexOffset,
                };
            })
            .filter((query, idx, self) => {
                return (
                    idx ===
                    self.findIndex(
                        (t) =>
                            t.start_offset === query.start_offset &&
                            t.end_offset === query.end_offset,
                    )
                );
            });
    }
    /**
     * 获取补全推荐的所有字段
     * @param origin_code
     * @param position
     * @returns
     */
    async completionsFor(origin_code: string, cursor: Cursor) {
        this.is_completion = true;
        const {currStatement, tokenIndex} = this.splitCurrentStatement(
            origin_code,
            cursor,
        );
        this.tokenIndex = tokenIndex;
        const inputStream = CharStreams.fromString(currStatement);

        this.lexer = new HiveLexer(inputStream);
        const tokenStream = new CommonTokenStream(this.lexer);
        this.parser = new HiveParser(tokenStream);

        tokenStream.fill();
        this.parser.removeErrorListeners();
        this.parser.errorHandler = new ParserErrorStrategy();
        this.visitor = new HiveSQLVisitor(tokenIndex);
        this.allTokens = tokenStream.getTokens();
        this.tokenString =
            this.allTokens[
                tokenIndex ?? this.allTokens.length - 1
            ]?.text.trim() ?? '';

        this.addListener();

        if (
            tokenIndex === undefined ||
            [HiveParser.COMMENT_INPUT, HiveParser.LINE_COMMENT].includes(
                this.allTokens[tokenIndex ?? this.allTokens.length - 1]?.type,
            )
        ) {
            return Promise.resolve([] as CompletionsItems[]);
        }

        // 利用antlrC3做自动补全
        const {
            hasColumnCandidatePosition,
            hasTableCandidatePosition,
            completeItemsFromRules,
            completeItemsFromTokens,
        } = await this.useAntlrC3ForComplete();

        // 处理c3没有识别为字段名，且非表名位置，且敲了.的情况( 表别名.字段名 )
        if (
            !hasColumnCandidatePosition &&
            !hasTableCandidatePosition &&
            this.tokenString === '.'
        ) {
            const tokens = await this.handleTokenDot(tokenIndex);
            completeItemsFromRules.push(...tokens);
        }

        const completionsItems: CompletionsItems[] = this.uniqueArray([
            ...this.getMonacoCompletionItems(completeItemsFromRules),
            ...this.newKeywordItems(completeItemsFromTokens),
        ]);

        return Promise.resolve(completionsItems);
    }

    addListener() {
        this.listener = new HiveSQLListener();
        const _parseTree = this.parser.withClause();
        const walker = new ParseTreeWalker();
        walker.walk(this.listener, _parseTree);
    }

    uniqueArray(completionsItems: CompletionsItems[]) {
        // 去重
        const items_lut = {} as Record<string, string[]>;
        completionsItems = completionsItems.filter((item) => {
            if (items_lut[item.label]) {
                // 如果已经存在，判断字段类型是否一致，如果一致，则不添加
                if (items_lut[item.label].includes(item.kind)) {
                    // console.log(items_lut[item.label], item.kind);
                    return false;
                } else {
                    items_lut[item.label].push(item.kind);
                    return true;
                }
            } else {
                items_lut[item.label] = [item.kind];
                return true;
            }
        });

        return completionsItems;
    }

    genHiveParser(statement?: string) {
        const inputStream = CharStreams.fromString(statement);

        const lexer = new HiveLexer(inputStream);
        const tokenStream = new CommonTokenStream(lexer);
        const parser = new HiveParser(tokenStream);

        tokenStream.fill();

        return parser;
    }

    /**
     * 利用antlrC3做自动补全
     */
    async useAntlrC3ForComplete() {
        this.parser.reset();
        const core = new CodeCompletionCore(this.parser);

        const completeItemsFromTokens: string[] = [],
            completeItemsFromRules: AutocompleteOption[] = [];

        let hasColumnCandidatePosition = false;
        let hasTableCandidatePosition = false;

        // preferredRules里逐个匹配
        for (const rule of this.preferredRuleOptions) {
            core.ignoredTokens = new Set(this.ignoreTokens);
            core.preferredRules = new Set(rule);

            const candidates = core.collectCandidates(this.tokenIndex);

            for (const candidateToken of candidates.tokens) {
                const token = this.generateCandidatesFromTokens(
                    this.lexer,
                    candidateToken,
                );
                if (token) {
                    completeItemsFromTokens.push(token);
                }
            }

            for (const candidateRule of candidates.rules) {
                // 匹配到table就不匹配了, 因为table里含有ID, 匹配到table一定能匹配到id
                // if (hasTableCandidatePosition) {
                //     break;
                // }
                const {
                    isColumnCandidatePosition,
                    isTableCandidatePosition,
                    completeItems,
                } = await this.generateCandidatesFromRules(
                    candidateRule[1],
                    rule,
                );

                if (isColumnCandidatePosition) {
                    hasColumnCandidatePosition = true;
                }
                if (isTableCandidatePosition) {
                    hasTableCandidatePosition = true;
                }

                completeItemsFromRules.push(...completeItems);
            }
        }
        return {
            hasColumnCandidatePosition,
            hasTableCandidatePosition,
            completeItemsFromRules,
            completeItemsFromTokens,
        };
    }

    /** 推荐rules */
    async generateCandidatesFromRules(
        ruleData: ICandidateRule,
        rule: number[],
    ) {
        const completeItems: AutocompleteOption[] = [];
        let isTableCandidatePosition = false,
            isColumnCandidatePosition = false;

        switch (rule) {
            case this.preferredRulesDb:
                await this.genHiveDatabaseSuggestions(completeItems);
                break;
            case this.preferredRulesTable:
                isTableCandidatePosition = (
                    await this.genHiveTableSuggestions(ruleData, completeItems)
                ).isTableCandidatePosition;
                break;
            case this.preferredRulesColumn:
                isColumnCandidatePosition = (
                    await this.genHiveColumnSuggestions(ruleData, completeItems)
                ).isColumnCandidatePosition;
                break;
        }

        return {
            completeItems,
            isColumnCandidatePosition,
            isTableCandidatePosition,
        };
    }

    /** 生成库名推荐 */
    async genHiveDatabaseSuggestions(completeItems: AutocompleteOption[]) {
        const dbNames = await this.getDataBaseByPrefix(this.tokenString);

        for (const dbName of dbNames) {
            completeItems.push(
                this.genAutocompleteOption(
                    dbName.name,
                    AutocompleteOptionType.DATABASE,
                    dbName.info,
                ),
            );
        }
    }

    /** 生成表名推荐 */
    async genHiveTableSuggestions(
        ruleData: ICandidateRule,
        completeItems: AutocompleteOption[],
    ) {
        let isTableCandidatePosition = false;
        const ruleList = ruleData.ruleList.map((item) => {
            return this.parser.ruleNames[item];
        });

        const subQueryIndex = ruleList.lastIndexOf('tableSource');

        if (subQueryIndex !== -1) {
            isTableCandidatePosition = true;

            const tableSourceStatement = ruleList
                .slice(1, subQueryIndex + 1)
                .reduce<any>((pre, cur: any) => {
                    if (pre == null) {
                        return null;
                    }
                    if (Array.isArray(pre)) {
                        const cursor_pre =
                            pre.find((pre_item) => {
                                const start = pre_item.start.tokenIndex;
                                const stop = pre_item.stop.tokenIndex;
                                // 只有一行
                                return (
                                    this.tokenIndex > start &&
                                    this.tokenIndex < stop
                                );
                            }) ?? pre[0];
                        return cursor_pre[cur]();
                    } else {
                        return pre[cur]();
                    }
                }, this.parser) as TableSourceContext | null;

            const tableName: string | undefined = tableSourceStatement
                ?.tableName()
                ?.getText();

            const splitTableName = tableName?.split('.') ?? [''];

            this.resetParser();

            let tableNames: {
                name: string;
                info: Record<string, string>;
            }[] = [];
            let dbNames: {
                name: string;
                info: Record<string, string>;
            }[] = [];

            if (splitTableName.length > 1) {
                [tableNames = []] = await Promise.all([
                    this.getTableNamesByDataBase(
                        splitTableName[1] === this.tokenString
                            ? this.tokenString
                            : '',
                        splitTableName[0],
                    ),
                ]);
            } else {
                if (this.tokenString === '.') {
                    tableNames = await this.getTableNamesByDataBase(
                        '',
                        splitTableName[0],
                    );
                } else {
                    [tableNames = [], dbNames = []] = await Promise.all([
                        this.getTableNamesByDataBase(
                            this.tokenString,
                            this.used_db ?? '',
                        ),
                        this.getDataBaseByPrefix(this.tokenString),
                    ]);
                }
            }

            const {with_table_lut} = this.listener;

            // 写了use db 或者with 的话优先提示表名，否则优先提示库名
            const results =
                this.used_db || Object.values(with_table_lut).length
                    ? {
                          tableNames,
                          dbNames,
                      }
                    : {
                          dbNames,
                          tableNames,
                      };

            // 如果使用了with，将with的table提示在最前面
            Object.values(with_table_lut).forEach((item) => {
                results.tableNames.unshift({
                    name: item.alias,
                    info: {},
                });
            });

            for (const [key, value] of Object.entries(results)) {
                value.forEach((item) => {
                    completeItems.push(
                        this.genAutocompleteOption(
                            item.name,
                            key === 'tableNames'
                                ? AutocompleteOptionType.TABLE
                                : AutocompleteOptionType.DATABASE,
                            item.info,
                        ),
                    );
                });
            }
        }
        return {isTableCandidatePosition};
    }

    /** 生成字段名推荐 */
    async genHiveColumnSuggestions(
        ruleData: ICandidateRule,
        completeItems: AutocompleteOption[],
    ) {
        let isColumnCandidatePosition = false;

        const ruleList = ruleData.ruleList.map((item) => {
            return this.parser.ruleNames[item];
        });

        let subQueryIndex = ruleList.lastIndexOf('atomSelectStatement');
        if (subQueryIndex === -1) {
            subQueryIndex = ruleList.lastIndexOf('selectStatement');
        }

        const atomSelectStatement: AtomSelectStatementContext = ruleList
            .slice(1, subQueryIndex + 1)
            .reduce<any>((pre, cur: any) => {
                if (Array.isArray(pre)) {
                    const cursor_pre =
                        pre.find((pre_item) => {
                            const start = pre_item.start.tokenIndex;
                            const stop = pre_item.stop.tokenIndex;
                            // 只有一行
                            return (
                                this.tokenIndex > start &&
                                this.tokenIndex < stop
                            );
                        }) ?? pre[0];
                    return cursor_pre[cur]();
                } else {
                    return pre?.[cur]?.();
                }
            }, this.parser);

        if (Array.isArray(atomSelectStatement)) {
            atomSelectStatement.forEach((item) => {
                item.accept(this.visitor);
            });
        } else {
            atomSelectStatement?.accept(this.visitor);
        }

        this.resetParser();

        const {table_sources, table_as_lut, sub_queries, tables} = this.visitor;
        const table_as_keys = Object.keys(table_as_lut);

        const columns: {
            name: string;
            info: Record<string, string>;
        }[] = [];
        // 在字段别名中查找
        if (table_as_keys.length > 0) {
            if (this.tokenString === '.') {
                const tb_alias = this.allTokens[this.tokenIndex - 1]?.text;
                const tb_name = table_as_keys.find((key) => {
                    return key === tb_alias || key.endsWith(tb_alias);
                });

                if (tb_name != null) {
                    // 先找table别名绑定的字段
                    columns.push(
                        ...((await this.genColumnByTableAlas(
                            tb_name,
                            completeItems,
                        )) ?? []),
                    );

                    const [table, db] = this.splitTableName(
                        table_as_lut[tb_name][0].name,
                    );
                    columns.push(
                        ...(await this.getColumnsByTableName(table, db)),
                    );
                    isColumnCandidatePosition = true;
                }
            } else {
                await Promise.all(
                    tables.map(async (table_source) => {
                        // 判断当前光标是否在当前表名范围内
                        if (!this.isInScoped(table_source)) {
                            return;
                        }

                        const table_name = table_source.name;
                        const [table, db] = this.splitTableName(table_name);

                        // 先找table别名绑定的字段
                        columns.push(
                            ...((await this.genColumnByTableAlas(
                                table,
                                completeItems,
                            )) ?? []),
                        );
                        const _columns = await this.getColumnsByTableName(
                            table,
                            db,
                        );
                        columns.push(..._columns);

                        isColumnCandidatePosition = true;
                    }),
                );
            }
        }

        columns.forEach((col) => {
            completeItems.push(
                this.genAutocompleteOption(
                    col.name,
                    AutocompleteOptionType.COLUMN,
                    col.info,
                ),
            );
        });
        // 在with别名中查找

        // 能提示字段名的地方, 提示别名, 别名在前
        table_as_keys.reverse().forEach((key) => {
            const tbs = table_as_lut[key];
            tbs.forEach((tb) => {
                const real_table_name = tb.name;
                if (
                    real_table_name !== key &&
                    !key.includes('.') &&
                    this.isInScoped(tb)
                ) {
                    completeItems.push(
                        this.genAutocompleteOption(
                            key,
                            AutocompleteOptionType.TABLE,
                            // col.info,
                        ),
                    );
                }
            });
        });

        return {
            isColumnCandidatePosition,
            completeItems,
        };
    }

    async genColumnByTableAlas(
        tb_alias: string,
        completeItems: AutocompleteOption[],
    ) {
        // 判断当前table，是否来自于with语法
        const {with_table_lut} = this.listener;
        const {table_as_lut} = this.visitor;

        const with_column = with_table_lut[tb_alias]?.columns;
        if (with_column) {
            return with_column.map((col) => ({
                name: col,
                info: {},
            }));
        }

        const tb_list = table_as_lut[tb_alias];
        if (tb_list) {
            // 处理单个table,获取tb的字段名
            for (let i = 0; i < tb_list.length; i++) {
                await this.completeColumns({
                    tb: tb_list[i],
                    tokenIndex: this.tokenIndex,
                    completeItems: completeItems,
                });
            }
            return;
        }
    }

    // promise 获取字段名
    async getColumnsByTableName(table: string, db: string) {
        return await this.getColumnsByTable(
            table,
            isInvalidTokenString(this.tokenString) ? '' : this.tokenString,
            db,
        );
    }

    /**
     * 当输入“点”时需要提示字段名(表别名.字段名)
     */
    async handleTokenDot(tokenIndex: number) {
        const completeItems: AutocompleteOption[] = [];

        if (this.allTokens[tokenIndex - 1]?.text) {
            const tb_alias = this.allTokens[tokenIndex - 1]?.text;

            const columns: {
                name: string;
                info: Record<string, string>;
            }[] = [];

            const regularBody = this.parser.regularBody();
            regularBody.accept(this.visitor);
            this.resetParser();
            const {table_as_lut} = this.visitor;

            const tb_list = table_as_lut[tb_alias];

            // 处理单个table,获取tb的字段名
            for (let i = 0; i < tb_list.length; i++) {
                await this.completeColumns({
                    tb: tb_list[i],
                    tokenIndex,
                    completeItems,
                });
            }
        }
        return completeItems;
    }

    async completeColumns({
        tb,
        tokenIndex,
        completeItems,
    }: {
        tb: TableDetail;
        tokenIndex: number;
        completeItems: AutocompleteOption[];
    }) {
        const {sub_queries} = this.visitor;

        const tokenString = this.allTokens[tokenIndex]?.text;
        const tb_alias = this.allTokens[tokenIndex - 1]?.text;

        // 如果是子查询的话，看看sub_query_item中是否有记录字段名
        if (tb?.is_sub_query_source) {
            const cur_query = sub_queries.find(
                (query) => query.as_text === tb_alias,
            );
            if (cur_query?.column_names.length > 0) {
                for (let i = 0; i < cur_query.column_names.length; i++) {
                    const column = cur_query.column_names[i];
                    // 如果是取全部字段的话，根据table名称，取所有字段
                    if (column.includes('*')) {
                        // 如果column为 "tb1.*"的形式，需要判断当前tb是否为tb1
                        this.isCurrentTb(tb, column) &&
                            (await this.completeColumnByTable(
                                tb,
                                tokenString,
                                completeItems,
                            ));
                    } else {
                        completeItems.push(
                            this.genAutocompleteOption(
                                column,
                                AutocompleteOptionType.COLUMN,
                            ),
                        );
                    }
                }

                return;
            }
        }
        const tb_name = tb?.name;

        if (tb_name != null) {
            await this.completeColumnByTable(tb, tokenString, completeItems);
        }
    }

    isCurrentTb(tb: TableDetail, column: string) {
        if (column === '*') {
            return true;
        }

        const tb_of_column = column.split('.')?.[0];

        return tb.name === tb_of_column || tb.alias === tb_of_column;
    }

    /** 支持split */
    genHiveSplitParser(input) {
        const split_lexer = new HiveSplitLexer(input);
        const split_token_stream = new CommonTokenStream(split_lexer);

        const split_parser = new HiveSplitParser(split_token_stream);
        split_token_stream.fill();
        split_parser.removeErrorListeners();
        split_parser.errorHandler = new ParserErrorStrategy();
        return {split_lexer, split_token_stream, split_parser};
    }

    /** 获取当前查询 */
    splitCurrentSubQuery(code: string, cursor: Cursor) {
        const input = CharStreams.fromString(code + ';');
        // console.log('code', code);
        const {split_token_stream, split_parser} =
            this.genHiveSplitParser(input);
        const {tokenIndex, tokenString} = this.findTokenByCursor(
            split_token_stream,
            cursor,
        );
        // console.log(tokenIndex, tokenString);
        /** 没有拆分成功，按照全量解析 */
        const all_tokens = split_token_stream.getTokens();

        if (tokenIndex !== undefined) {
            /** 获取当前查询 + 处理use */
            const visitor = new HiveSplitVisitor({tokenIndex});
            const _parseSplitTree = split_parser.program();
            _parseSplitTree.accept(visitor);
            this.use_grammar_range = visitor.use_grammar_range;

            if (visitor.query_range) {
                // console.log(1111111, visitor.query_range.ctx.getText());
                return {
                    tokenString,
                    tokenIndex: tokenIndex - (visitor.query_range.start ?? 0),
                    split_input: visitor.query_range.ctx.getText(),
                    token: all_tokens.slice(
                        visitor.query_range.ctx.start.tokenIndex,
                        visitor.query_range.ctx.stop.tokenIndex + 1,
                    ),
                    tokenIndexOffset:
                        all_tokens[visitor.query_range.ctx.start.tokenIndex]
                            .start ?? 0,
                };
            }
        }

        return {
            tokenIndex: all_tokens.length - 1,
            tokenString: all_tokens[all_tokens.length - 1].text,
            split_input: code,
            token: all_tokens,
            tokenIndexOffset: 0,
        };
    }

    /**
     * 多行sql的时候，返回当前行sql，并且返回当前行的tokenIndex
     * @param code - 代码
     * @param cursor - 光标位置
     */
    splitCurrentStatement(code: string, cursor: Cursor) {
        const t1 = performance.now();
        const inputStream = CharStreams.fromString(code);
        const lexer = new HiveLexer(inputStream);
        const tokenStream = new CommonTokenStream(lexer);
        const parser = new HiveParser(tokenStream);

        tokenStream.fill();
        parser.removeErrorListeners();
        parser.errorHandler = new ParserErrorStrategy();
        const t2 = performance.now();
        // console.log('time parse', t2 - t1);

        const allTokens = tokenStream.getTokens();
        const tokenIndex = this.findCursorToken(allTokens, cursor).tokenIndex;

        if (tokenIndex === undefined) {
            return {
                currStatement: code,
                tokenIndex: allTokens.length - 1,
            };
        }

        const t3 = performance.now();
        const visitor = new HiveSQLVisitor(tokenIndex);
        const _parseTree = parser.program();
        _parseTree.accept(visitor);
        const t4 = performance.now();
        // console.log('time visitor', t4 - t3);

        const grammar = visitor.use_grammar_range;
        this.used_db = undefined;

        let pos = 0;
        while (pos < grammar.length) {
            if (grammar[pos].start <= tokenIndex) {
                if (
                    (grammar[pos + 1] &&
                        tokenIndex <= grammar[pos + 1].start) ||
                    grammar[pos + 1] === undefined
                ) {
                    this.used_db = grammar[pos].database;
                }
            }
            pos++;
        }

        const statementsContext = visitor._statementsContext;
        const statementCount = statementsContext.length;

        if (statementCount > 1) {
            let startStatement: ParserRuleContext | null = null;
            let stopStatement: ParserRuleContext | null = null;

            for (let index = 0; index < statementCount; index++) {
                const ctx = statementsContext[index];
                const nextCtx =
                    index === statementCount - 1
                        ? null
                        : statementsContext[index + 1];

                // 如果当前语句的开始和结束都在光标之前，说明光标在当前语句之前
                if (
                    ctx.start &&
                    ctx.stop &&
                    ctx.start.tokenIndex <= tokenIndex &&
                    ctx.stop.tokenIndex >= tokenIndex
                ) {
                    startStatement = ctx;
                    stopStatement = ctx;
                    break;
                } else if (
                    nextCtx &&
                    nextCtx.start &&
                    nextCtx.start.tokenIndex > tokenIndex
                ) {
                    // 如果下一个语句的开始在光标之后，说明光标在当前语句之前
                    startStatement = ctx;
                    stopStatement = ctx;
                    break;
                } else if (
                    !nextCtx &&
                    ctx.stop &&
                    !stopStatement &&
                    ctx.stop.tokenIndex < tokenIndex
                ) {
                    // 如果当前语句是最后一个语句，且结束在光标之前，说明光标在当前语句之后
                    startStatement = ctx;
                    break;
                }
            }

            const startIndex = startStatement?.start?.start ?? 0;
            const tokenIndexOffset = startStatement?.start?.tokenIndex ?? 0;
            const stopIndex =
                (stopStatement?.stop?.stop ?? code.length - 1) + 1;

            const codeSlice = code.slice(startIndex, stopIndex);

            return {
                currStatement: codeSlice + ' ',
                tokenIndex: tokenIndex - tokenIndexOffset,
            };
        }

        return {
            currStatement: code,
            tokenIndex,
            allTokens,
        };
    }

    /** 有库名.表名的时候, 把库表名拆分开 */
    splitTableName(table_name: string) {
        const split_tb_name = table_name.split('.');
        if (split_tb_name.length === 0) {
            return [''];
        }
        let table = split_tb_name[0];

        if (split_tb_name.length === 2) {
            const db = split_tb_name[0];
            table = split_tb_name[1];
            return [table, db];
        }

        if (this.used_db != null) {
            return [table, this.used_db];
        } else {
            return [table];
        }
    }

    /**
     * 判断当前的数据是否在范围内
     * 仅判读子查询的范围
     * */
    isInScoped(table_source: TableDetail) {
        return (
            !table_source.is_sub_query_source ||
            table_source.is_sub_query_alias ||
            (this.tokenIndex >= table_source.start &&
                this.tokenIndex <= table_source.end)
        );
    }

    /**
     * 根据table的信息，获取字段名。进行补全
     * @param tb
     * @param tokenString
     * @param completeItems
     */
    async completeColumnByTable(
        tb: TableDetail,
        tokenString: string,
        completeItems: AutocompleteOption[],
    ) {
        const [table, db] = this.splitTableName(tb.name);
        const columns = await this.getColumnsByTable(
            table,
            isInvalidTokenString(tokenString) ? '' : tokenString,
            db,
        );

        columns.forEach((column) => {
            completeItems.push(
                this.genAutocompleteOption(
                    column.name,
                    AutocompleteOptionType.COLUMN,
                    column.info,
                ),
            );
        });
    }

    /**
     * 重置parser
     */
    resetParser() {
        this.parser.reset();
    }
}
