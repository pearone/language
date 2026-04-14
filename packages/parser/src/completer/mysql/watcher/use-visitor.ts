import {UseStatementContext} from '../../../grammar/mysql/predict/MySqlPredictParser';
import {MySqlPredictParserVisitor} from '../../../grammar/mysql/index';
import {UseGrammarType} from '../../../completer/types/interface';

export class MySQLUseVisitor extends MySqlPredictParserVisitor<void> {
    /** use生效范围 */
    use_grammar_range: UseGrammarType<UseStatementContext>;

    constructor(use_grammar_range) {
        super();
        this.use_grammar_range = use_grammar_range;
    }

    /** use */
    visitUseStatement: (ctx: UseStatementContext) => void = (ctx) => {
        const database = ctx.databaseName()?.getText();
        this.use_grammar_range = {
            start: ctx.start.tokenIndex,
            database,
            ctx,
        };
    };
}
