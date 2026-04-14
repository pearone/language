import {
    AtomTableItemContext,
    UseStatementContext,
} from '../../../grammar/mysql/predict/MySqlPredictParser';
import {MySqlPredictParserVisitor} from '../../../grammar/mysql';
import {MetaInfo, UseGrammarType} from '../../../completer/types/interface';

export class MySQLMetaInfoVisitor extends MySqlPredictParserVisitor<void> {
    /** use生效范围 */
    use_grammar_range: UseGrammarType<UseStatementContext>;

    constructor(use_grammar_range: UseGrammarType<UseStatementContext>) {
        super();
        this.use_grammar_range = use_grammar_range;
    }

    /** 所有需要识别的meta信息 */
    meta_info: MetaInfo[] = [];

    /** table */
    visitAtomTableItem: (ctx: AtomTableItemContext) => void = (ctx) => {
        const split = ctx.tableName()?.getText().split('.');
        const [db, tb] = split.length > 1 ? split : [undefined, split[0]];

        const data = {
            alias: ctx._alias?.getText(),
            tb,
            db: db || this.use_grammar_range?.database,
        };

        this.meta_info.push(data);

        for (const child of ctx.children) {
            child.accept(this);
        }
    };
}
