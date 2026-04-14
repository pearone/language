import {CodeCompletionCore, ICandidateRule} from 'antlr4-c3';
import {
    CharStreams,
    CommonTokenStream,
    ParserRuleContext,
    ParseTreeWalker,
} from 'antlr4ng';
import {MySqlPredictLexer, MySqlPredictParser} from '../../grammar/mysql';

import {EntityInfo, EntityContextType} from '../types/interface';
import {
    AtomTableItemContext,
    SelectColumnElementContext,
    SelectElementsContext,
    UseStatementContext,
} from '../../grammar/mysql/predict/MySqlPredictParser';
import {BaseCompleter} from '../base/completer';
import {default_prefer_keywords, inRange, inRangeEqual} from '../base/constant';
import {SQLCompleterConfig} from '../types/config';
import {
    AutocompleteOption,
    AutocompleteOptionType,
    ColumnType,
    CompletionsItems,
    Cursor,
    CursorSQL,
    CursorToken,
    LanguageType,
    MetaInfo,
    TableType,
    UseGrammarType,
} from '../types/interface';
import {genMysqlPredictParser} from './constant';
import {QueryRange, QueryType} from './interface';
import {MYSQL_KEYWORDS} from './keywords';
import {CLIENT_RENEG_LIMIT} from 'tls';
import {MySQLListener} from './watcher/listener';
import {MySQLMetaInfoVisitor} from './watcher/meta-visitor';
import {MySQLSplitVisitor} from './watcher/split-visitor';

export class MySQLCompleter extends BaseCompleter {
    type = LanguageType.MySQL;
    listener: MySQLListener;

    lexer: MySqlPredictLexer;
    parser: MySqlPredictParser;
    token_stream: CommonTokenStream;

    use_grammar_range: UseGrammarType<UseStatementContext>;

    preferredSnippet: number[] = [];
    preferredRulesColumn = [
        MySqlPredictParser.RULE_viewName,
        MySqlPredictParser.RULE_viewNameCreate,
        MySqlPredictParser.RULE_functionName,
        MySqlPredictParser.RULE_functionNameCreate,
        MySqlPredictParser.RULE_columnName,
        MySqlPredictParser.RULE_columnNameCreate,
    ];
    preferredRulesTable: number[] = [
        MySqlPredictParser.RULE_tableName,
        MySqlPredictParser.RULE_tableNameCreate,
    ];
    preferredRulesDatabase = [
        MySqlPredictParser.RULE_databaseName,
        MySqlPredictParser.RULE_databaseNameCreate,
    ];

    ignoreTokens: number[] = [
        MySqlPredictLexer.WHITE_SPACE,
        MySqlPredictLexer.LINE_COMMENT,
    ];

    /** constructor */
    constructor(config: SQLCompleterConfig) {
        const _default = {
            preferredKeywords: default_prefer_keywords,
        };
        super(config, _default);
    }

    /** 获取当前查询 */
    splitCurrentSubQuery(code: string, cursor: Cursor) {
        const input = CharStreams.fromString(code + ';');
        // console.log('mysql splitcurrentsubquery', code, cursor);
        const {split_token_stream, split_parser} = this.genSplitParser(input);
        const {tokenIndex, tokenString} = this.findTokenByCursor(
            split_token_stream,
            cursor,
        );

        /** 没有拆分成功，按照全量解析 */
        const all_tokens = split_token_stream.getTokens();

        if (tokenIndex !== undefined) {
            /** 获取当前查询 + 处理use */
            const visitor = new MySQLSplitVisitor({tokenIndex});
            const _parseSplitTree = split_parser.program();
            _parseSplitTree.accept(visitor);
            this.use_grammar_range = visitor.use_grammar_range;

            if (visitor.query_range) {
                return {
                    tokenString,
                    tokenIndex: tokenIndex - (visitor.query_range.start ?? 0),
                    split_input: visitor.query_range.ctx.getText(),
                    token: all_tokens.slice(
                        visitor.query_range.ctx.start.tokenIndex,
                        visitor.query_range.ctx.stop.tokenIndex + 1,
                    ),
                    // 如果是子查询，记录子查询首token的偏移量，用于后续偏移量相关的计算
                    tokenIndexOffset: all_tokens[visitor.query_range.ctx.start.tokenIndex].start ?? 0,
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

    /** 获取当前cursor所在的sql */
    async genCursorSQL(
        code: string,
        cursor: Cursor,
        replace = '',
    ): Promise<CursorSQL> {
        const {tokenIndex, split_input, token} = this.splitCurrentSubQuery(
            code,
            cursor,
        );

        if (tokenIndex === undefined) {
            return Promise.resolve({sql: undefined} as CursorSQL);
        }

        let sql = '',
            i = 0;
        /**
         * 方案：https://docs.58corp.com/#/space/1818901946740834304
         * 需要记录光标位于那两个关键字的范围内
         */
        let rule_start_keyword = [],
            rule_end_keyword = [];

        while (i < token.length - 1) {
            const text = token[i].text;
            const upper_text = text.toUpperCase();
            sql += text;

            if (i < tokenIndex) {
                if (MYSQL_KEYWORDS.includes(upper_text)) {
                    rule_start_keyword.push(upper_text);
                }
            } else if (i > tokenIndex) {
                if (MYSQL_KEYWORDS.includes(upper_text)) {
                    rule_end_keyword.push(upper_text);
                }
            }
            if (i == tokenIndex) {
                sql += replace;
            }
            i++;
        }

        return Promise.resolve({
            sql,
            rule: [...rule_start_keyword, '{{FILL_HERE}}', ...rule_end_keyword],
        });
    }

    /**
     * 获取当前cursor的token
     */
    async genCursorToken(code: string, cursor: Cursor): Promise<CursorToken> {
        const input = CharStreams.fromString(code + ';');
        const {split_token_stream} = this.genSplitParser(input);
        const allTokens = split_token_stream.getTokens();
        let selected_token = this.findCursorToken(allTokens, cursor);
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
    async genMetaInfo(code: string, cursor: Cursor): Promise<MetaInfo[]> {
        const {tokenIndex, split_input} = this.splitCurrentSubQuery(
            code,
            cursor,
        );

        if (tokenIndex === undefined) {
            return Promise.resolve([] as MetaInfo[]);
        }

        const meta = genMysqlPredictParser(
            CharStreams.fromString(split_input + ';'),
        );

        const visitor = new MySQLMetaInfoVisitor(this.use_grammar_range);
        const _parseUseTree = meta.predict_parser.program();
        _parseUseTree.accept(visitor);

        const meta_info: MetaInfo[] = [...visitor.meta_info];

        return meta_info;
    }

    /**
     * 获取sql meta信息
     * @param code
     * @param cursor
     */
    async genEntityByCursor(code: string, cursor: Cursor): Promise<EntityInfo> {
        const {tokenIndex, split_input, token} = this.splitCurrentSubQuery(
            code,
            cursor,
        );
        // console.log(
        //     'after split',
        //     token.map((item) => item.text),
        //     split_input,
        //     CharStreams.fromString(split_input),
        // );
        const predict = genMysqlPredictParser(
            CharStreams.fromString(split_input),
        );
        const lexer = predict.predict_lexer;
        const token_stream = predict.predict_token_stream;
        const parser = predict.predict_parser;

        // const visitor = new MySQLMetaInfoVisitor(this.use_grammar_range);
        // const _parseUseTree = predict.predict_parser.program();
        // _parseUseTree.accept(visitor);
        // const meta_info: MetaInfo[] = [...visitor.meta_info];
        // console.log(meta_info);

        const all_tokens = token_stream.getTokens();
        const cursor_token = all_tokens[tokenIndex];
        // if (lexer.vocabulary.getSymbolicName(cursor_token.type) === 'ID') {
        // console.log('cursor_token', cursor_token, tokenIndex);
        const listener = new MySQLListener({
            tokenIndex,
            token_stream: token_stream,
            use_grammar_range: this.use_grammar_range,
        });

        const _parseTree = parser.program();
        const walker = new ParseTreeWalker();
        walker.walk(listener, _parseTree);

        // console.log(
        //     'token_column',
        //     tokenIndex,
        //     all_tokens.map((item) => item.text),
        //     all_tokens[tokenIndex],
        //     cursor_token,
        //     lexer.vocabulary.getSymbolicName(cursor_token.type),
        //     listener.token_column,
        //     listener.token_table,
        //     listener.outer_query_range,
        // );

        const res_map: {[key: string]: EntityInfo} = {};

        if (listener.token_column) {
            // 存在token_column，说明cursor落在column中
            let {start, end, db_name, table_name, column_name, alias, text} =
                listener.token_column;
            const entity_info = {db_name, table_name, column_name, text};
            // 判断是否为自定义变量
            if (listener.token_column.is_date_variable) {
                // 增加 ${ 两个字符的偏移
                res_map[start + 2] = {
                    type: EntityContextType.DATE_VARIABLE,
                    ...entity_info,
                };
            }
            if (
                listener.token_column.ctx instanceof SelectColumnElementContext
            ) {
                // 如果在SelectColumnElementContext中，拿到column的位置
                const column = listener.token_column.ctx.columnName();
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

            if (listener.token_column.alias) {
                res_map[
                    (
                        listener.token_column.ctx as SelectColumnElementContext
                    )._alias.start.tokenIndex
                ] = {type: EntityContextType.COLUMN, ...entity_info};
            }
        }

        if (listener.token_table && !listener.token_table.is_sub_query_table) {
            // console.log('token_table', listener.token_table);
            let {start, end, db_name, table_name, alias} = listener.token_table;
            const entity_info = {db_name, table_name, alias};
            if (listener.token_table.ctx instanceof AtomTableItemContext) {
                // 如果在SelectColumnElementContext中，拿到column的位置
                const table = listener.token_table.ctx.tableName();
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

            if (listener.token_table.alias) {
                res_map[listener.token_table.ctx._alias.start.tokenIndex] = {
                    type: EntityContextType.TABLE,
                    ...entity_info,
                };
            }
        }

        if (listener.token_db) {
            res_map[listener.token_db.ctx.start.tokenIndex] = {
                type: EntityContextType.DATABASE,
                ...listener.token_db,
            };
        }

        // console.log('return', res_map[tokenIndex]);
        const res = res_map[tokenIndex];
        // 处理别名 实体为alias的不用处理
        if (res && res.type !== EntityContextType.ALIAS) {
            if (
                res.column_name &&
                listener.column_alias_mapping[res.column_name]
            ) {
                // console.log(
                //     'column_alias_mapping',
                //     listener.column_alias_mapping,
                //     listener.column_alias_mapping[res.column_name],
                // );
                const column_info =
                    listener.column_alias_mapping[res.column_name];
                res.column_name = column_info.column_name;
                res.table_name = column_info.table_name;
                res.db_name = column_info.db_name;
            }
            if (
                res.table_name &&
                listener.table_alias_mapping[res.table_name]
            ) {
                const table_info = listener.table_alias_mapping[res.table_name];
                res.table_name = table_info.table_name;
                res.db_name = table_info.db_name;
            }
        }

        // 如果column找不到tb db，需要找到当前语句中可能的tb db
        if (res && res.type === EntityContextType.COLUMN && !res.db_name) {
            const tables = listener.token_query?.tables || [];
            res.candidate_tables = tables.map((table) => {
                return {
                    table_name: table.table_name,
                    db_name: table.db_name,
                };
            });
        }
        // console.log('query', listener.outer_query_range, listener.token_query);
        return (
            res || {
                type: EntityContextType.KEY_WORD,
                text: cursor_token.text,
            }
        );
        // console.log(all_tokens, cursor);
        // const token = this.findCursorToken(all_tokens, cursor);
        // console.log(token);
    }
    /**
     * 获取sql meta信息
     * @param code
     * @param cursor
     */
    async genSubQueryByCursor(
        code: string,
        cursor: Cursor,
    ): Promise<
        {
            start_offset: number;
            end_offset: number;
        }[]
    > {
        const {tokenIndex, split_input, token, tokenIndexOffset} =
            this.splitCurrentSubQuery(code, cursor);

        const predict = genMysqlPredictParser(
            CharStreams.fromString(split_input),
        );
        const token_stream = predict.predict_token_stream;
        const parser = predict.predict_parser;

        const all_tokens = token_stream.getTokens();
        console.log('all_tokens', all_tokens);

        const listener = new MySQLListener({
            tokenIndex,
            token_stream: token_stream,
            use_grammar_range: this.use_grammar_range,
        });

        const _parseTree = parser.program();
        const walker = new ParseTreeWalker();
        walker.walk(listener, _parseTree);
        console.log('listener.token_sub_query', listener.token_sub_query, tokenIndex);

        return listener.token_sub_query
            .map((query) => {
                return {
                    start_offset:
                        all_tokens[query.start].start + tokenIndexOffset,
                    end_offset:
                        (all_tokens[query.end].text === ';'
                            ? all_tokens[query.end].stop - 1
                            : all_tokens[query.end].stop) + tokenIndexOffset,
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
     * @param code
     * @param position
     * @returns
     */
    async completionsFor(
        code: string,
        cursor: Cursor,
    ): Promise<CompletionsItems[]> {
        this.is_completion = true;
        const {tokenIndex, tokenString, split_input, token} =
            this.splitCurrentSubQuery(code, cursor);

        if (
            tokenIndex === undefined ||
            [
                MySqlPredictParser.COMMENT_INPUT,
                MySqlPredictParser.LINE_COMMENT,
            ].includes(token[tokenIndex].type)
        ) {
            return Promise.resolve([] as CompletionsItems[]);
        }

        const predict = genMysqlPredictParser(
            CharStreams.fromString(split_input + ';'),
        );

        this.lexer = predict.predict_lexer;
        this.parser = predict.predict_parser;
        this.token_stream = predict.predict_token_stream;

        const core = new CodeCompletionCore(this.parser);
        // core.showDebugOutput = true;
        // core.showRuleStack = true;

        const completionsItems: CompletionsItems[] = [];

        let has_match = false;
        const itemsStringFromTokens: string[] = [],
            itemsFromRules: AutocompleteOption[] = [];

        /** rule preferredRuleOptions */
        for (const rule of [
            [
                ...this.preferredRulesDatabase,
                ...this.preferredRulesTable,
                ...this.preferredRulesColumn,
            ],
        ]) {
            core.ignoredTokens = new Set(this.ignoreTokens);
            core.preferredRules = new Set(rule);

            const candidates = core.collectCandidates(tokenIndex);

            /** token */
            for (const candidateToken of candidates.tokens) {
                const token = this.generateCandidatesFromTokens(
                    this.lexer,
                    candidateToken,
                );
                if (token) {
                    itemsStringFromTokens.push(token);
                }
                this.expandTokenGroup(token, itemsStringFromTokens);
            }

            for (const candidateRule of candidates.rules) {
                /** 命中规则就结束 */
                if (!has_match) {
                    const {completeItems} =
                        await this.generateCandidatesFromRules(
                            tokenIndex,
                            this.parser,
                            candidateRule,
                            tokenString,
                        );

                    has_match = has_match || completeItems.length > 0;

                    itemsFromRules.push(...completeItems);
                }
            }
        }

        // console.log('itemsFromRules', itemsFromRules, itemsStringFromTokens);
        completionsItems.push(...this.getMonacoCompletionItems(itemsFromRules));
        completionsItems.push(...this.newKeywordItems(itemsStringFromTokens));

        return Promise.resolve(completionsItems);
    }

    /** 推荐rules */
    async generateCandidatesFromRules(
        tokenIndex: number,
        parser: MySqlPredictParser,
        [ruleId, ruleData]: [number, ICandidateRule],
        tokenString: string,
    ) {
        const ruleList = ruleData.ruleList.map((item) => {
            return parser.ruleNames[item];
        });

        let completeItems: AutocompleteOption[] = [];

        const is_database = this.isDatabaseNeeded(ruleId, ruleList);
        const is_table = this.isTableNameNeeded(ruleId);
        const is_column = this.isColumnNeeded(ruleId);

        this.parser.reset();
        this.listener = new MySQLListener({
            tokenIndex,
            token_stream: this.token_stream,
        });

        const _parseTree = this.parser.program();
        const walker = new ParseTreeWalker();
        walker.walk(this.listener, _parseTree);

        if (is_database) {
            /** 匹配 DB */
            completeItems = await this.genMySQLDatabaseSuggestions(tokenString);
        } else if (is_table) {
            /** 匹配 TB + DB.TB  */
            completeItems = await this.genMySQLTableSuggestion(
                tokenString,
                tokenIndex,
            );
        } else if (is_column) {
            /** 匹配 COLUMN + TB.COLUMN + DB.TB.COLUMN + ALIAS.COLUMN */
            completeItems = await this.genMySQLColumnSuggestions(
                tokenString,
                tokenIndex,
            );
        }

        return {
            completeItems,
        };
    }

    /** 推荐数据库名 */
    async genMySQLDatabaseSuggestions(tokenString: string) {
        return await this.genDatabaseSuggestions(tokenString);
    }

    /** 推荐表名 **/
    async genMySQLTableSuggestion(tokenString: string, tokenIndex: number) {
        /** 处理db. => DB. */
        if (tokenString.trim() === '.') {
            const allTokens = this.token_stream.getTokens();
            const db = allTokens[tokenIndex - 1].text;
            return await this.genTableSuggestions('', db);
        }

        const use_db = this.use_grammar_range?.database;
        const match_table = this.listener.token_table;

        /** use_db + TABLE、DB.XXX   */
        if (match_table?.db_name) {
            return await this.genTableSuggestions(
                match_table.table_name,
                match_table.db_name,
            );
        } else {
            /** 使用全局db、兼容无db */
            const tb = await this.genTableSuggestions(tokenString, use_db);
            const db = await this.genDatabaseSuggestions(tokenString);
            const with_tb = await this.genWithTableSuggestions();
            return [...with_tb, ...db, ...tb];
        }
    }

    genWithTableSuggestions() {
        const {with_table_lut} = this.listener;
        const completeItems: AutocompleteOption[] = [];
        Object.keys(with_table_lut).map((tb_name) => {
            completeItems.push(
                this.genAutocompleteOption(
                    tb_name,
                    AutocompleteOptionType.TABLE,
                ),
            );
        });

        return completeItems;
    }

    genAliasByTokenIndex(tokenString: string, tokenIndex: number) {
        let aliasOrTb = '',
            prefix = '';
        /** 处理. => TABLE.  ALIAS.*/
        if (tokenString.trim() === '.') {
            const allTokens = this.token_stream.getTokens();
            aliasOrTb = allTokens[tokenIndex - 1].text ?? '';
        } else {
            /** 处理 tb.xxx => TABLE.XXX ALIAS.XXX */
            [aliasOrTb, prefix] = tokenString.split('.');
        }
        return {aliasOrTb, prefix};
    }

    /** 生成字段名推荐 */
    async genMySQLColumnSuggestions(tokenString: string, tokenIndex: number) {
        // console.log('genMySQLColumnSuggestions', tokenString, tokenIndex);
        const use_db = this.use_grammar_range?.database;
        const {aliasOrTb, prefix} = this.genAliasByTokenIndex(
            tokenString,
            tokenIndex,
        );

        const collect = this.promiseOption();

        if (tokenString.includes('.')) {
            const {table_alias_mapping} = this.listener;

            /** 处理 ALIAS column */
            const table_info = table_alias_mapping[aliasOrTb];
            // console.log('table_info', table_info);
            if (table_info) {
                /** 处理 Sub Query ALIAS */
                if (table_info.is_sub_query_table) {
                    collect.push(
                        this.findSubQueryTableItemCompleteItems(table_info, {
                            prefix,
                            use_db,
                        }),
                    );
                    /** TABLE ALIAS */
                } else {
                    collect.push(
                        this.genColumnSuggestions(
                            table_info.table_name,
                            prefix,
                            table_info.db_name ?? use_db,
                        ),
                    );
                }

                this.pushWithTableColumns(table_info, collect);

                /** 处理 TABLE column */
            } else {
                collect.push(
                    this.genColumnSuggestions(aliasOrTb, prefix, use_db),
                );
            }

            /** 处理 xxx => COLUMN TABLE.XXX ALIAS.XXX */
        } else {
            const {queries, tables} = this.listener.token_query;

            tables.map(async (table) => {
                /** ALIAS.XXX */
                if (table.alias) {
                    collect.next.push(
                        this.genAutocompleteOption(
                            table.alias,
                            AutocompleteOptionType.ALIAS,
                        ),
                    );
                }

                this.pushWithTableColumns(table, collect);
                /** 非子查询 */
                if (!table.is_sub_query_table) {
                    /** TABLE.XXX */
                    collect.next.push(
                        this.genAutocompleteOption(
                            table.table_name,
                            AutocompleteOptionType.TABLE,
                        ),
                    );

                    /** COLUMN */
                    collect.push(
                        this.genColumnSuggestions(
                            table.table_name,
                            tokenString,
                            table.db_name ?? use_db,
                        ),
                    );
                }
            });

            /**
             * 获取子查询里支持的column
             * 子查询的别名
             * 1. 如果子查询中有COLUMN, 则需要展示COLUMN
             * 2. 如果子查询中有*, 则需要展示TABLE的全量
             * 3. 如果子查询中还有子查询，需要计算子查询的COLUMN和当前查询的交集
             */
            queries.map((query) => {
                if (
                    [QueryType.Default, QueryType.FromClause].includes(
                        query.type,
                    )
                ) {
                    query.elements.map((element) => {
                        this.columnTextToSuggestions(collect, element, query, {
                            prefix,
                            use_db,
                        });
                    });
                }
            });
        }

        return collect.walk();
    }

    /**
     * 补全with语句中的column
     * @param table
     * @param collect
     */
    pushWithTableColumns(
        table: TableType<ParserRuleContext>,
        collect: {
            push: (promise: Promise<AutocompleteOption[]>) => void;
            next: AutocompleteOption[];
        },
    ) {
        const {with_table_lut} = this.listener;
        with_table_lut[table.alias ?? table.table_name]?.columns.map(
            (column) => {
                collect.next.push(
                    this.genAutocompleteOption(
                        column,
                        AutocompleteOptionType.COLUMN,
                        {},
                    ),
                );
            },
        );
    }

    async findSubQueryTableColumnCompleteItems(
        query_range,
        {prefix, use_db}: {prefix?: string; use_db?: string},
    ) {
        const collect = this.promiseOption();

        const tables = query_range.tables;

        tables.map((table) => {
            /** COLUMN */
            if (!table.is_sub_query_table) {
                collect.push(
                    this.genColumnSuggestions(
                        table.table_name,
                        prefix,
                        table.db_name ?? use_db,
                    ),
                );
            }
            // TODO: 子查询交集
        });

        return collect.walk();
    }

    /**
     * 获取子查询里支持的column
     * 子查询的别名
     * 1. 如果子查询中有COLUMN, 则需要展示COLUMN
     * 2. 如果子查询中有*, 则需要展示TABLE的全量
     * 3. 如果子查询中还有子查询，需要计算子查询的COLUMN和当前查询的交集
     */
    async findSubQueryTableItemCompleteItems(
        table: TableType<ParserRuleContext>,
        {prefix, use_db}: {prefix?: string; use_db?: string},
    ): Promise<AutocompleteOption[]> {
        /** 找到位于这个table的子句 */
        const query_range = this.findQueryRangeByRange(table);

        const element = query_range.elements.find((element) => {
            return inRange(query_range, element);
        });

        /** 子查询有column */
        if (element) {
            const collect = this.promiseOption();
            this.columnTextToSuggestions(collect, element, query_range, {
                prefix,
                use_db,
            });
            return collect.walk();
        } else {
            return this.findSubQueryTableColumnCompleteItems(query_range, {
                prefix,
                use_db,
            });
        }
    }

    /** 补全column text */
    columnTextToSuggestions(
        collect: {
            push: (promise: Promise<AutocompleteOption[]>) => void;
            next: AutocompleteOption[];
        },
        element: ColumnType<SelectElementsContext>,
        query: QueryRange<ParserRuleContext>,
        {prefix, use_db}: {prefix?: string; use_db?: string},
    ) {
        const text = element.text;
        /** * 、TB.* */
        if (text === '*' || text.trim() == '') {
            query.tables.map((table) => {
                /** COLUMN */
                if (!table.is_sub_query_table) {
                    collect.push(
                        this.genColumnSuggestions(
                            table.table_name,
                            prefix,
                            table.db_name ?? use_db,
                        ),
                    );
                }
                // TODO: 子查询交集
            });
        } else if (/^(.*)\.\*$/.test(text)) {
            const [tb] = text.split('.*');
            const cur_table = query.tables.find((table) => {
                return table.table_name === tb || table.alias === tb;
            });
            cur_table &&
                collect.push(
                    this.genColumnSuggestions(
                        cur_table.table_name,
                        prefix,
                        cur_table.db_name ?? use_db,
                    ),
                );
        } else {
            /** COLUMN */
            text.split(',').map((item) => {
                const column = item.trim();
                /** Function CALL、Column、As、TB.COLUMN */
                /** TODO: visitor Column */

                const split_key = ['.', 'AS', 'as'];
                let has_split = false;
                for (let key of split_key) {
                    if (column.includes(key) && !has_split) {
                        has_split = true;
                        const [tb, col] = column.split(key);
                        collect.push(
                            new Promise((resolve) => {
                                resolve([
                                    this.genAutocompleteOption(
                                        col.trim(),
                                        AutocompleteOptionType.COLUMN,
                                    ),
                                ]);
                            }),
                        );
                    }
                }

                /** 只包含英文字母下划线 */
                if (!has_split) {
                    const pattern = /^[a-zA-Z0-9_]+$/;

                    if (pattern.test(text)) {
                        collect.push(
                            new Promise((resolve) => {
                                resolve([
                                    this.genAutocompleteOption(
                                        column,
                                        AutocompleteOptionType.COLUMN,
                                    ),
                                ]);
                            }),
                        );
                    }
                }
            });
        }
    }

    /** 根据范围包含的最大子句 */
    findQueryRangeByRange(range: {start: number; end: number}) {
        const {sub_query_range, outer_query_range} = this.listener;
        const in_query_range = [...sub_query_range, outer_query_range].filter(
            (item) => {
                return inRangeEqual(range, item);
            },
        );

        /** 取到区间最大的子查询规则 */
        return in_query_range.sort((a, b) => {
            const a_range = a.end - a.start;
            const b_range = b.end - b.start;
            return b_range - a_range;
        })?.[0];
    }
}
