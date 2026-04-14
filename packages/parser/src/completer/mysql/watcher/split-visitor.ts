import {StatementContext} from '../../../grammar/split/SplitParser';
import {SplitParserVisitor} from '../../../grammar/split';
import {genMysqlPredictParser} from '../constant';
import {QueryRange} from '../interface';
import {CharStreams} from 'antlr4ng';
import {MySQLUseVisitor} from './use-visitor';
import {randomString, inTokenRange} from '../../../completer/base/constant';
import {UseGrammarType} from '../../../completer/types/interface';
import {UseStatementContext} from '../../../grammar/mysql/predict/MySqlPredictParser';

export class MySQLSplitVisitor extends SplitParserVisitor<void> {
    tokenIndex: number = 0;

    /** tokenIndex之前的语句中有use作用域 */
    use_grammar_range: UseGrammarType<UseStatementContext>;

    /** 当前tokenIndex命中的区间 */
    query_range: QueryRange<StatementContext>;

    constructor({tokenIndex}: {tokenIndex: number}) {
        super();
        this.tokenIndex = tokenIndex;
    }
    
    /** ; */
    visitStatement: (ctx: StatementContext) => void = (ctx) => {
        const data = {
            start: ctx.start.tokenIndex,
            end: ctx.stop.tokenIndex,
            ctx,
            key: randomString(10),
            tables: [],
            queries: [],
            elements: [],
            columns: [],
        };
        if (ctx.stop.tokenIndex < this.tokenIndex) {
            const use_input = ctx.getText();
            if (/\buse\b/i.test(use_input)) {
                const {predict_parser: use_parser} = genMysqlPredictParser(
                    CharStreams.fromString(use_input + ';'),
                );

                const visitor = new MySQLUseVisitor(this.use_grammar_range);

                const _parseUseTree = use_parser.program();
                _parseUseTree.accept(visitor);

                this.use_grammar_range = visitor.use_grammar_range;
            }
        }

        if (inTokenRange(data, this.tokenIndex)) {
            this.query_range = data;
        }
    };
}
