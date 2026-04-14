import type {
    CteStatementContext,
    SelectItemContext,
} from 'src/grammar/hive/HiveParser';
import {HiveParserListener} from '../../../grammar/hive/HiveParserListener';
import {genRealColumn} from '../util';

export class HiveSQLListener extends HiveParserListener {
    /** with table */
    with_table_lut: {
        [key: string]: {
            alias: string;
            columns: string[];
        };
    } = {};

    is_cte_statement = false;

    cur_with_table_name: string | undefined = undefined;

    constructor() {
        super();
    }

    enterCteStatement?: (ctx: CteStatementContext) => void = (ctx) => {
        this.is_cte_statement = true;
        const table_name = ctx.id_().getText();
        this.cur_with_table_name = table_name;
        this.with_table_lut[table_name] = {
            alias: table_name,
            columns: [],
        };
    };

    exitCteStatement?: (ctx: CteStatementContext) => void = (ctx) => {
        this.is_cte_statement = false;
    };

    /**
     * 记录with table对应的column，用于补全column
     * @param ctx
     */
    enterSelectItem?: (ctx: SelectItemContext) => void = (ctx) => {
        if (this.is_cte_statement) {
            const column_name = ctx.getText();
            const alias = ctx._alias?.getText();
            const column = genRealColumn(alias ?? column_name);
            this.with_table_lut[this.cur_with_table_name].columns.push(column);
        }
    };
}
