import {TableSourceContext} from '../../grammar/hive/HiveParser';
import {HiveParserVisitor} from '../../grammar/hive/index';
import {MetaInfo} from '../types/interface';

export class HiveSQLMetaInfoVisitor extends HiveParserVisitor<any> {
    /**
     * 有没有写 use db;
     */
    used_db: undefined | string = undefined;

    /** 所有需要识别的meta信息 */
    meta_info: MetaInfo[] = [];

    constructor(used_db?: string) {
        super();
        this.used_db = used_db;
    }

    visitTableSource?: (ctx: TableSourceContext) => any = (ctx) => {
        const split = ctx.tableName()?.getText().split('.');
        const [db, tb] = split.length > 1 ? split : [undefined, split[0]];

        const data = {
            alias: ctx._alias?.getText(),
            tb,
            db: db || this.used_db,
        };

        this.meta_info.push(data);

        for (const child of ctx.children) {
            child.accept(this);
        }
    };
}
