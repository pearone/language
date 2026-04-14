import type {CommonTokenStream, Token} from 'antlr4ng';
import {inTokenRange} from '../../../completer/base/constant';
import type {
    ColumnType,
    DatabaseType,
    TableType,
    UseGrammarType,
} from '../../../completer/types/interface';
import type {
    AtomTableItemContext,
    ColumnNameContext,
    CommonTableExpressionsContext,
    DatabaseNameContext,
    ExpressionAtomContext,
    FromClauseContext,
    InterSectQueryContext,
    PredicateContext,
    ProgramContext,
    QuerySpecificationContext,
    SelectColumnElementContext,
    SelectElementsContext,
    SelectStatementContext,
    SetOperationsContext,
    SubQueryTableItemContext,
    UseStatementContext,
} from '../../../grammar/mysql/predict/MySqlPredictParser';
import {MySqlPredictParserListener} from '../../../grammar/mysql/predict/MySqlPredictParserListener';
import {type QueryRange, QueryType} from '../interface';

export class MySQLListener extends MySqlPredictParserListener {
    tokens: Token[];

    /** 光标token */
    tokenIndex = 0;

    /** 光标实体 */
    cursor_entity: ColumnType | TableType | null = null;

    use_grammar_range: UseGrammarType<UseStatementContext>;
    /** 光标column */
    token_column: ColumnType<
        SelectColumnElementContext | ColumnNameContext
    > | null = null;

    /** 光标table */
    token_table: TableType<
        AtomTableItemContext | SubQueryTableItemContext
    > | null = null;

    /** 光标db */
    token_db: DatabaseType<DatabaseNameContext> | null = null;

    /** 光标query */
    token_query: QueryRange | null = null;

    /** 光标sub_query
     * enterProgram 记录最外层查询
     * enterQuerySpecification 记录最细粒度子查询，包括union all前后的子查询
     * enterSubQueryTableItem 记录完整子句，例如整个union all，和QuerySpecification可能重复，因此需要过滤
     *
     */
    token_sub_query: {
        start: number;
        end: number;
        context: string;
        key: string;
    }[] = [];

    /** query queue */
    query_queue: QueryRange[] = [];

    /** 外层查询 */
    outer_query_range: QueryRange;

    /** 子查询位置 */
    sub_query_range: QueryRange<QuerySpecificationContext>[] = [];

    /** 表名信息 */
    tables: TableType[] = [];

    /** 字段信息 */
    select_elements: ColumnType<SelectElementsContext>[] = [];

    /** alias */
    alias_mapping: {
        [key: string]: TableType;
    } = {};

    /** table + alias */
    table_alias_mapping: {
        [key: string]: TableType;
    } = {};

    /** column + alias */
    column_alias_mapping: {
        [key: string]: ColumnType;
    } = {};

    /** 在上层已经处理 跳过columnName */
    skip_column_name = false;

    /** 当前的语法状态 */
    current_type: QueryType = QueryType.Default;

    /** with table */
    with_table_lut: Record<
        string,
        {
            alias: string;
            columns: string[];
        }
    > = {};

    is_with_statement = false;

    cur_with_table_name: string | undefined = undefined;

    /** 返回当前上下文 */
    get current_query() {
        return this.query_queue[this.query_queue.length - 1];
    }

    constructor({
        tokenIndex,
        token_stream,
        use_grammar_range,
    }: {
        tokenIndex: number;
        token_stream: CommonTokenStream;
        use_grammar_range?: UseGrammarType<UseStatementContext>;
    }) {
        super();
        this.use_grammar_range = use_grammar_range;
        this.tokenIndex = tokenIndex;
        this.tokens = token_stream.getTokens();
        this.token_table = null;
        this.token_query = null;
        this.query_queue = [];
        this.outer_query_range = null;
        this.sub_query_range = [];

        this.tables = [];
        this.select_elements = [];
        this.alias_mapping = {};
        this.table_alias_mapping = {};
    }

    /** 支持全局语句 */
    enterProgram: (ctx: ProgramContext) => void = (ctx) => {
        const data = {
            start: ctx.start.tokenIndex,
            end: ctx.stop?.tokenIndex,
            ctx,
            key: 'enterProgram',
            tables: [],
            queries: [],
            elements: [],
            columns: [],
            type: QueryType.Default,
        };
        this.outer_query_range = data;
        this.query_queue.push(data);

        if (inTokenRange(data, this.tokenIndex)) {
            this.token_query = data;
            this.token_sub_query.push({
                start: ctx.start.tokenIndex,
                end: ctx.stop.tokenIndex - 1,
                context: ctx.getText(),
                key: 'enterProgram',
            });
        }
    };
    enterSetOperations: (ctx: SetOperationsContext) => void = (ctx) => {
        console.log('enterSetOperations', ctx.getText());
    };
    /** 支持子句 */
    enterQuerySpecification: (ctx: QuerySpecificationContext) => void = (
        ctx,
    ) => {
        let end = ctx.stop.tokenIndex;
        // console.log('tokens', this.tokens);

        /* 
        兼容结尾时空格或换行的语句，保证其结尾位置和program中一致 
        既能在后续空格识别到该子句，也能在与program重复时过滤掉
        */
        while (
            this.tokens[end + 1].text == ' ' ||
            this.tokens[end + 1].text == '\n'
        ) {
            console.log(
                'enterSetOperations',
                this.tokens[end],
                this.tokens[end + 1],
            );
            end++;
        }

        const data = {
            start: ctx.start.tokenIndex,
            end,
            ctx,
            key: 'enterQuerySpecification',
            tables: [],
            columns: [],
            queries: [],
            elements: [],
            type: this.current_type,
        };
        // console.log('enterQuerySpecification', data, ctx.getText());

        if (
            (this.outer_query_range &&
                this.outer_query_range.start !== ctx.start.tokenIndex) ||
            this.outer_query_range == null
        ) {
            this.sub_query_range.push(data);
        }

        if (this.current_query) {
            this.current_query.queries.push(data);
        }

        this.query_queue.push(data);

        if (inTokenRange(data, this.tokenIndex)) {
            this.token_query = data;

            console.log('enterQuerySpecification', data, ctx.getText());
            this.token_sub_query.push({
                start: ctx.start.tokenIndex,
                end: end,
                context: ctx.getText(),
                key: 'enterQuerySpecification',
            });
        }
    };

    /** 退出当前上下文 */
    exitQuerySpecification: (ctx: QuerySpecificationContext) => void = (
        ctx,
    ) => {
        this.query_queue.pop();
    };

    // TODO: 支持 select  from (T1 join T2 on  ) join T3 on T1.C1 = T3.C1
    /** 退出当前上下文 */
    // exitTableSourcesItem: (ctx: TableSourcesItemContext) => void = (ctx) => {
    //     this.query_queue.pop();
    // };

    /** from */
    enterFromClause: (ctx: FromClauseContext) => void = (ctx) => {
        this.current_type = QueryType.FromClause;
    };

    exitFromClause?: (ctx: FromClauseContext) => void = (ctx) => {
        this.current_type = QueryType.Default;
    };

    /** element */
    enterSelectElements: (ctx: SelectElementsContext) => void = (ctx) => {
        console.log('enterSelectElements', ctx.getText());
        const data = {
            start: ctx.start.tokenIndex,
            end: ctx.stop.tokenIndex,
            text: ctx.getText(),
            ctx,
        };
        if (this.current_query) {
            this.current_query.elements.push(data);
        }
        this.current_type = QueryType.Element;
    };

    exitSelectElements: (ctx: SelectElementsContext) => void = (ctx) => {
        this.current_type = QueryType.Default;
    };

    /** table */
    enterAtomTableItem: (ctx: AtomTableItemContext) => void = (ctx) => {
        const split = ctx.tableName()?.getText().split('.');
        const [db, tb] = split.length > 1 ? split : [undefined, split[0]];

        const data = {
            start: ctx.start.tokenIndex,
            end: ctx.stop.tokenIndex,
            alias: ctx._alias?.getText(),
            table_name: tb,
            db_name: db || this.use_grammar_range?.database,
            is_sub_query_table: false,
            ctx,
        };

        this.tables.push(data);

        if (data.alias) {
            this.alias_mapping[data.alias] = data;
            this.table_alias_mapping[data.alias] = data;
        }
        this.table_alias_mapping[data.table_name] = data;

        if (inTokenRange(data, this.tokenIndex)) {
            this.token_table = data;
        }

        if (this.current_query) {
            this.current_query.tables.push(data);
        }
    };

    /** table */
    enterSubQueryTableItem: (ctx: SubQueryTableItemContext) => void = (ctx) => {
        console.log('enterSubQueryTableItem', ctx.getText());
        const data = {
            start: ctx.tableSubQueryTableSource().start.tokenIndex,
            end: ctx.tableSubQueryTableSource().stop.tokenIndex,
            alias: ctx._alias?.getText(),
            table_name: ctx.tableSubQueryTableSource()?.getText(),
            is_sub_query_table: true,
            ctx,
        };

        this.tables.push(data);

        if (data.alias) {
            this.alias_mapping[data.alias] = data;
            this.table_alias_mapping[data.alias] = data;
        }

        // if (inTokenRange(data, this.tokenIndex)) {
        //     this.token_table = data;

        //     const sub_query_without_bracket =
        //         ctx.tableSubQueryTableSource()._parenthesisSubquery ||
        //         ctx.tableSubQueryTableSource();

        //     console.log(
        //         'enterSubQueryTableItem',
        //         sub_query_without_bracket.getText(),
        //         ctx.tableSubQueryTableSource()._parenthesisSubquery,
        //     );
        //     this.token_sub_query.push({
        //         start: sub_query_without_bracket.start.tokenIndex,
        //         end: sub_query_without_bracket.stop.tokenIndex,
        //         context: sub_query_without_bracket.getText(),
        //         key: 'enterSubQueryTableItem',
        //     });
        // }

        this.current_query.tables.push(data);
    };

    enterSelectColumnElement?: (ctx: SelectColumnElementContext) => void = (
        ctx,
    ) => {
        if (ctx.columnName()) {
            const split = ctx.columnName()?.getText().split('.');
            const [db, tb, column] =
                split.length > 2
                    ? split
                    : split.length > 1
                    ? [undefined, split[0], split[1]]
                    : [undefined, undefined, split[0]];

            const data = {
                text: ctx.getText(),
                start: ctx.start.tokenIndex,
                end: ctx.stop.tokenIndex,
                alias: ctx._alias?.getText(),
                db_name: db,
                table_name: tb,
                column_name: column,
                ctx,
            };

            if (data.alias) {
                // this.alias_mapping[data.alias] = data;
                this.column_alias_mapping[data.alias] = data;
            }

            if (inTokenRange(data, this.tokenIndex)) {
                this.token_column = data;
            }

            this.current_query.columns.push(data);

            this.skip_column_name = true;

            if (this.is_with_statement) {
                this.with_table_lut[this.cur_with_table_name].columns.push(
                    data.alias ?? data.column_name,
                );
            }
        }
    };
    exitSelectColumnElement?: (ctx: SelectColumnElementContext) => void = (
        ctx,
    ) => {
        this.skip_column_name = false;
    };
    exitColumnName: (ctx: ColumnNameContext) => void = (ctx) => {
        const is_date_variable = !!ctx.dateVariable();
        // 如果跳过说明在前面的selectColumnElement规则中已经处理了，不需要下面的解析但要在这里处理自定义变量的逻辑
        if (this.skip_column_name) {
            this.current_query.columns[
                this.current_query.columns.length - 1
            ].is_date_variable = is_date_variable;
            return;
        }

        const split = ctx.getText().split('.');
        const [db, tb, column] =
            split.length > 2
                ? split
                : split.length > 1
                ? [undefined, split[0], split[1]]
                : [undefined, undefined, split[0]];
        const data = {
            text: ctx.getText(),
            start: ctx.uid()?.start.tokenIndex,
            end:
                ctx.dottedId()[ctx.dottedId().length - 1]?.stop.tokenIndex ||
                ctx.uid()?.stop.tokenIndex,
            db_name: db,
            table_name: tb,
            column_name: column,
            is_date_variable: is_date_variable,
            ctx,
        };

        // if (data.alias) {
        //     // this.alias_mapping[data.alias] = data;
        //     this.column_alias_mapping[data.alias] = data;
        // }

        if (inTokenRange(data, this.tokenIndex)) {
            this.token_column = data;
        }

        this.current_query.columns.push(data);
    };

    exitDatabaseName: (ctx: DatabaseNameContext) => void = (ctx) => {
        const data = {
            text: ctx.getText(),
            start: ctx.start.tokenIndex,
            end: ctx.stop.tokenIndex,
            db_name: ctx.getText(),
            ctx,
        };

        if (inTokenRange(data, this.tokenIndex)) {
            this.token_db = data;
        }
    };
    /** 获取cteName */
    enterCommonTableExpressions?: (ctx: CommonTableExpressionsContext) => void =
        (ctx) => {
            const tb_name = ctx._cteName.getText();
            this.is_with_statement = true;
            this.cur_with_table_name = tb_name;
            this.with_table_lut[tb_name] = {
                alias: tb_name,
                columns: [],
            };
        };

    exitCommonTableExpressions?: (ctx: CommonTableExpressionsContext) => void =
        (ctx) => {
            this.is_with_statement = false;
        };
}
