import type {
    AtomExpressionContext,
    AtomSelectStatementContext,
    ColumnNameContext,
    DataBaseNameContext,
    PrecedenceEqualExpressionContext,
    ProgramContext,
    QueryStatementExpressionBodyContext,
    SelectItemContext,
    SelectStatementContext,
    StatementContext,
    SubQueryExpressionContext,
    SubQuerySourceContext,
    SwitchDatabaseStatementContext,
    TableSourceContext,
} from '../../grammar/hive/HiveParser';
import {HiveParserVisitor} from '../../grammar/hive/index';
import {inTokenRange} from '../base/constant';
import type {QueryRange} from '../mysql/interface';
import type {ColumnType, DatabaseType, TableType} from '../types/interface';
import {genRealColumn} from './util';

let is_sub_query_source = false;
let sub_query_item = {
    start: 0,
    end: 0,
    as_text: '',
    column_names: [],
};

export interface TableDetail {
    name: string;
    is_sub_query_source: boolean;
    is_sub_query_alias?: boolean;
    start: number;
    end: number;

    // 表的别名
    alias: string;
}

export interface SubQueryDetail {
    start: number;
    end: number;
    context: string;
    key: string;
}
type Alias = string;

export class HiveSQLVisitor extends HiveParserVisitor<any> {
    used_db: string | undefined;
    /** 光标token */
    tokenIndex = 0;

    _statementsContext: StatementContext[] = [];

    // 存储别名表和原始表的对应关系
    table_as_lut: Record<Alias, TableDetail[]> = {};

    // 暂时不想用了，替换为tables，后面可以考虑删除
    table_sources: TableDetail[] = [];

    get tables() {
        return Object.values(this.table_as_lut).flat();
    }

    /** table + alias */
    table_alias_mapping: {
        [key: string]: TableType;
    } = {};

    /** column + alias */
    column_alias_mapping: {
        [key: string]: ColumnType;
    } = {};

    /** 光标query */
    token_query: QueryRange | null = null;

    /** query queue */
    query_queue: QueryRange[] = [];

    /** 外层查询 */
    outer_query_range: QueryRange;
    /** 光标column */
    token_column: ColumnType<SelectItemContext | ColumnNameContext> | null =
        null;

    /** 光标table */
    token_table: TableType<TableSourceContext> | null = null;

    /** 光标db */
    token_db: DatabaseType<DataBaseNameContext> | null = null;

    /** 光标sub_query */
    token_sub_query: SubQueryDetail[] = [];

    /** 在上层已经处理 跳过columnName */
    skip_column_name = false;

    /** use生效范围 */
    use_grammar_range: UseGrammarRangeItem[] = [];

    sub_queries: SubQueryItem[] = [];

    /** 返回当前上下文 */
    get current_query() {
        return this.query_queue[this.query_queue.length - 1];
    }

    constructor(tokenIndex, used_db?: string) {
        super();
        this.tokenIndex = tokenIndex;
        this.table_sources = [];
        this.table_as_lut = {};
        this.use_grammar_range = [];
        this.used_db = used_db;
    }

    visitProgram: (ctx: ProgramContext) => any = (ctx: ProgramContext) => {
        console.log('visitProgram', ctx);

        const data = {
            start: ctx.start.tokenIndex,
            end: ctx.stop.tokenIndex,
            key: 'enterProgram',
            tables: [],
            queries: [],
            elements: [],
            columns: [],
            as_text: '',
            ctx,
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

        for (const child of ctx.children) {
            child.accept(this);
        }
    };

    visitDataBaseName: (ctx: DataBaseNameContext) => any = (
        ctx: DataBaseNameContext,
    ) => {
        const data = {
            text: ctx.getText(),
            db_name: ctx.getText(),
            start: ctx.start.tokenIndex,
            end: ctx.stop.tokenIndex,
            ctx,
        };

        if (inTokenRange(data, this.tokenIndex)) {
            this.token_db = data;
        }
    };

    visitTableSource: (ctx: TableSourceContext) => any = (
        ctx: TableSourceContext,
    ) => {
        const alias = ctx._alias?.getText();
        const name = ctx.tableName()?.getText();
        const split = ctx.tableName()?.getText().split('.');
        const [db, tb] = split.length > 1 ? split : [undefined, split[0]];

        const data = {
            name: name,
            is_sub_query_source,
            start: ctx.start.tokenIndex,
            end: ctx.stop.tokenIndex,
            alias: alias,
            table_name: tb,
            db_name: db || this.used_db,
            ctx,
        };

        this.table_as_lut[alias ?? name] =
            this.table_as_lut[alias ?? name] ?? [];

        this.table_as_lut[alias ?? name].push(data);

        if (alias) {
            this.table_alias_mapping[alias] = data;
        }

        this.table_sources.push(data);
        // console.log(
        //     'table_sources',
        //     this.current_query,
        //     this.query_queue,
        //     data,
        // );
        // 在补全逻辑中可能会从中间规则开始便利，因此current_query可能为空，暂时兼容报错
        this.current_query?.tables.push(data);

        if (inTokenRange(data, this.tokenIndex)) {
            this.token_table = data;
        }

        for (const child of ctx.children) {
            child.accept(this);
        }
    };

    /**
     * 用于拆分多条sql
     */
    visitStatement: (ctx: StatementContext) => any = (
        ctx: StatementContext,
    ) => {
        this._statementsContext.push(ctx);
        for (const child of ctx.children) {
            child.accept(this);
        }
    };

    visitSelectItem?: (ctx: SelectItemContext) => any = (
        ctx: SelectItemContext,
    ) => {
        const column_name = ctx.getText();
        const alias = ctx._alias?.getText();
        // let cur_ctx = ctx;
        // while (cur_ctx) {
        //     console.log('cur_ctx', cur_ctx.getText(), cur_ctx.ruleIndex);
        //     cur_ctx = cur_ctx.parent;
        // }
        // // todo:
        // 如果是子查询的话，可以把真实的column名存储在sub_query_item中，后面可以做提示字段名使用
        if (is_sub_query_source) {
            // ctx.tableAllColumns()
            const col = genRealColumn(alias ?? column_name);
            sub_query_item.column_names.push(col);
        }

        if (ctx.columnName()) {
            const split = ctx.columnName()?.getText().split('.');
            const [db, tb, column] =
                split.length > 2
                    ? split
                    : split.length > 1
                    ? [undefined, split[0], split[1]]
                    : [undefined, undefined, split[0]];

            const data = {
                text: ctx.columnName().getText(),
                start: ctx.start.tokenIndex,
                end: ctx.stop.tokenIndex,
                alias: alias,
                db_name: db,
                table_name: tb,
                column_name: column,
                ctx,
            };
            // console.log('SelectItemContext', data);

            if (alias) {
                this.column_alias_mapping[alias] = data;
            }

            this.current_query?.columns.push(data);

            if (inTokenRange(data, this.tokenIndex)) {
                this.token_column = data;
            }
        }
        ctx.columnName() && (this.skip_column_name = true);
        for (const child of ctx.children) {
            child.accept(this);
        }
        ctx.columnName() && (this.skip_column_name = false);
    };

    visitColumnName: (ctx: ColumnNameContext) => any = (
        ctx: ColumnNameContext,
    ) => {
        const is_custom_variable = !!ctx.dateVariable();

        if (!this.skip_column_name) {
            const split = ctx.getText().split('.');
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
                db_name: db,
                table_name: tb,
                column_name: column,
                is_custom_variable,
                ctx,
            };
            // console.log('visitColumnName', data);

            if (inTokenRange(data, this.tokenIndex)) {
                this.token_column = data;
            }
        } else {
            // 如果跳过说明在前面的selectColumnElement规则中已经处理了，不需要下面的解析但要在这里处理自定义变量的逻辑
            this.current_query?.columns.length > 0 &&
                (this.current_query.columns[
                    this.current_query.columns.length - 1
                ].is_date_variable = is_custom_variable);
        }

        for (const child of ctx.children || []) {
            child.accept(this);
        }
    };

    visitAtomExpression?: (ctx: AtomExpressionContext) => any = (
        ctx: AtomExpressionContext,
    ) => {
        for (const child of ctx.children) {
            child.accept(this);
        }
    };

    visitSubQuerySource: (ctx: SubQuerySourceContext) => any = (
        ctx: SubQuerySourceContext,
    ) => {
        // console.log('visitSubQuerySource', ctx.getText());
        const as_text = ctx.id_()?.getText();
        is_sub_query_source = true;

        const data = {
            start: ctx.start.tokenIndex,
            end: ctx.stop.tokenIndex,
            ctx,
            key: 'visitSubQuerySource',
            tables: [],
            columns: [],
            queries: [],
            elements: [],
        };
        // console.log('visitSubQuerySource', data);
        if (this.current_query) {
            this.current_query.queries.push(data);
        }

        this.query_queue.push(data);

        // if (inTokenRange(data, this.tokenIndex)) {
        //     console.log('visitSubQuerySource', data, ctx.getText());
        //     this.token_query = data;
        //     this.token_sub_query.push({
        //         start: ctx.queryStatementExpression().start.tokenIndex,
        //         end: ctx.queryStatementExpression().stop.tokenIndex,
        //         context: ctx.queryStatementExpression().getText(),
        //     });
        // }

        for (const child of ctx.children) {
            child.accept(this);
        }

        this.query_queue.pop();

        const start = ctx.queryStatementExpression().start.tokenIndex;
        const end = ctx.queryStatementExpression().stop.tokenIndex;

        // todo 设置sub_query,后续可以合并到query_queue 中
        sub_query_item.start = start;
        sub_query_item.end = end;
        sub_query_item.as_text = as_text;
        this.sub_queries.push(sub_query_item);
        is_sub_query_source = false;

        sub_query_item = {
            start: 0,
            end: 0,
            as_text: '',
            column_names: [],
        };

        this.table_sources.forEach((table_source) => {
            const int_pos = table_source.start;
            if (start <= int_pos && end >= int_pos) {
                const table_name = table_source.name;
                this.table_as_lut[as_text ?? table_name] =
                    this.table_as_lut[as_text ?? table_name] ?? [];

                // 将table别名关联的表都存在table_as_lut中，后面可以根据别名查找原始表
                this.table_as_lut[as_text ?? table_name].push({
                    name: table_name,
                    is_sub_query_source: true,
                    is_sub_query_alias: true,
                    start: ctx.start.tokenIndex,
                    end: ctx.stop.tokenIndex,
                    alias: table_source.alias,
                });
            }
        });
    };

    visitSelectStatement: (ctx: SelectStatementContext) => any = (
        ctx: SelectStatementContext,
    ) => {
        // 统一在visitSelectStatement中处理可运行子句，因为SelectStatement和atomSelectStatement存在嵌套
        const setOpSelectStatement = ctx.setOpSelectStatement();
        if (setOpSelectStatement) {
            const data = {
                start: ctx.atomSelectStatement().start.tokenIndex,
                end: ctx.atomSelectStatement().stop.tokenIndex,
                key: 'visitAtomSelectStatement',
                tables: [],
                queries: [],
                elements: [],
                columns: [],
                as_text: '',
                ctx,
            };
            if (inTokenRange(data, this.tokenIndex)) {
                this.token_sub_query.push({
                    start: ctx.atomSelectStatement().start.tokenIndex,
                    end: ctx.atomSelectStatement().stop.tokenIndex,
                    context: ctx.atomSelectStatement().getText(),
                    key: 'visitAtomSelectStatement',
                });
            }
            setOpSelectStatement.atomSelectStatement().forEach((item) => {
                const data = {
                    start: item.start.tokenIndex,
                    end: item.stop.tokenIndex,
                    key: 'visitAtomSelectStatement',
                    tables: [],
                    queries: [],
                    elements: [],
                    columns: [],
                    as_text: '',
                    ctx: item,
                };
                if (inTokenRange(data, this.tokenIndex)) {
                    this.token_sub_query.push({
                        start: item.start.tokenIndex,
                        end: item.stop.tokenIndex,
                        context: item.getText(),
                        key: 'visitAtomSelectStatement',
                    });
                }
            });
        }

        for (const child of ctx.children) {
            child.accept(this);
        }
    };
    visitAtomSelectStatement: (ctx: AtomSelectStatementContext) => any = (
        ctx: AtomSelectStatementContext,
    ) => {
        const data = {
            start: ctx.start.tokenIndex,
            end: ctx.stop.tokenIndex,
            key: 'visitAtomSelectStatement',
            tables: [],
            queries: [],
            elements: [],
            columns: [],
            as_text: '',
            ctx,
        };

        // if (inTokenRange(data, this.tokenIndex)) {
        //     this.token_sub_query.push({
        //         start: ctx.start.tokenIndex,
        //         end: ctx.stop.tokenIndex,
        //         context: ctx.getText(),
        //         key: 'visitAtomSelectStatement',
        //     });
        // }
        for (const child of ctx.children) {
            child.accept(this);
        }
    };
    // 功能同visitSubQuerySource，处理子句的情况
    // visitSubQueryExpression: (ctx: SubQueryExpressionContext) => any = (
    //     ctx: SubQueryExpressionContext,
    // ) => {
    //     is_sub_query_source = true;

    //     const data = {
    //         start: ctx.start.tokenIndex,
    //         end: ctx.stop.tokenIndex,
    //         ctx,
    //         key: 'visitSubQueryExpression',
    //         tables: [],
    //         columns: [],
    //         queries: [],
    //         elements: [],
    //     };
    //     // console.log('visitSubQueryExpression', data, ctx.getText());
    //     if (this.current_query) {
    //         this.current_query.queries.push(data);
    //     }

    //     this.query_queue.push(data);

    //     if (inTokenRange(data, this.tokenIndex)) {
    //         this.token_query = data;
    //     }

    //     for (const child of ctx.children) {
    //         child.accept(this);
    //     }
    //     // console.log('exist visitQueryStatementExpression');
    //     this.query_queue.pop();

    //     const start = ctx.start.tokenIndex;
    //     const end = ctx.stop.tokenIndex;

    //     is_sub_query_source = false;

    //     this.table_sources.forEach((table_source) => {
    //         let int_pos = table_source.start;
    //         if (start <= int_pos && end >= int_pos) {
    //             const table_name = table_source.name;
    //             this.table_as_lut[table_name] =
    //                 this.table_as_lut[table_name] ?? [];

    //             // 将table别名关联的表都存在table_as_lut中，后面可以根据别名查找原始表
    //             this.table_as_lut[table_name].push({
    //                 name: table_name,
    //                 is_sub_query_source: true,
    //                 is_sub_query_alias: true,
    //                 start: ctx.start.tokenIndex,
    //                 end: ctx.stop.tokenIndex,
    //                 alias: table_source.alias,
    //             });
    //         }
    //     });
    // };

    visitSubQueryExpression: (ctx: SubQueryExpressionContext) => any = (
        ctx: SubQueryExpressionContext,
    ) => {
        console.log('visitSubQueryExpression', ctx.getText());
        const data = {
            start: ctx.selectStatement().start.tokenIndex,
            end: ctx.selectStatement().stop.tokenIndex,
            key: 'visitSubQueryExpression',
            tables: [],
            queries: [],
            elements: [],
            columns: [],
            as_text: '',
            ctx,
        };
        if (inTokenRange(data, this.tokenIndex)) {
            this.token_sub_query.push({
                start: ctx.selectStatement().start.tokenIndex,
                end: ctx.selectStatement().stop.tokenIndex,
                context: ctx.selectStatement().getText(),
                key: 'visitSubQueryExpression',
            });
        }

        for (const child of ctx.children) {
            child.accept(this);
        }
    };
    visitSwitchDatabaseStatement: (ctx: SwitchDatabaseStatementContext) => any =
        (ctx: SwitchDatabaseStatementContext) => {
            const database = ctx._dbName?.getText();

            this.use_grammar_range.push({
                start: ctx.start.tokenIndex,
                database,
                ctx,
            });

            for (const child of ctx.children) {
                child.accept(this);
            }
        };

    visitQueryStatementExpressionBody: (
        ctx: QueryStatementExpressionBodyContext,
    ) => any = (ctx: QueryStatementExpressionBodyContext) => {
        console.log('visitQueryStatementExpressionBody', ctx.getText());

        const data = {
            start: ctx.start.tokenIndex,
            end: ctx.stop.tokenIndex,
            ctx,
            key: 'visitQueryStatementExpressionBody',
            tables: [],
            columns: [],
            queries: [],
            elements: [],
        };

        if (inTokenRange(data, this.tokenIndex)) {
            this.token_query = data;
            this.token_sub_query.push({
                start: ctx.start.tokenIndex,
                end: ctx.stop.tokenIndex,
                context: ctx.getText(),
                key: 'visitQueryStatementExpressionBody',
            });
        }

        this.query_queue.push(data);

        for (const child of ctx.children) {
            child.accept(this);
        }

        this.query_queue.pop();
    };
}

export interface SubQueryItem {
    start: number;
    end: number;
    as_text: string;
    // tables: TableType[];
    column_names: string[];
}

export interface UseGrammarRangeItem {
    start: number;
    database: string;
    ctx: SwitchDatabaseStatementContext;
}
