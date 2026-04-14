import {HiveParserVisitor} from '../../grammar/hive/HiveParserVisitor';
import {UseGrammarType} from '../types/interface';
import {SwitchDatabaseStatementContext} from '../../grammar/hive/HiveParser';

export class HiveUseVisitor extends HiveParserVisitor<void> {
    /** use生效范围 */
    use_grammar_range: UseGrammarType<SwitchDatabaseStatementContext>;

    constructor(use_grammar_range) {
        super();
        this.use_grammar_range = use_grammar_range;
    }

    /** use */
    visitSwitchDatabaseStatement: (
        ctx: SwitchDatabaseStatementContext,
    ) => void = (ctx) => {
        const database = ctx.dataBaseName()?.getText();
        this.use_grammar_range = {
            start: ctx.start.tokenIndex,
            database,
            ctx,
        };
    };
}
