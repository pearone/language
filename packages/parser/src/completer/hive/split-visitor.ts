import {CharStreams} from 'antlr4ng';
import {StatementContext} from '../../grammar/hive-split/HiveSplitParser';
import {HiveSplitParserVisitor} from '../../grammar/hive-split/HiveSplitParserVisitor';
import {inTokenRange, randomString} from '../base/constant';
import {QueryRange} from '../mysql/interface';
import {HiveUseVisitor} from './use-visitor';
import {SwitchDatabaseStatementContext} from 'src/grammar/hive/HiveParser';
import { UseGrammarType } from '../types/interface';
import { genHiveParser } from './constant';

export class HiveSplitVisitor extends HiveSplitParserVisitor<void> {
    tokenIndex: number = 0;

    /** 当前tokenIndex命中的区间 */
    query_range: QueryRange<StatementContext>;

    use_grammar_range: UseGrammarType<SwitchDatabaseStatementContext>;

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
                const {parser: use_parser} = genHiveParser(
                    CharStreams.fromString(use_input + ';'),
                );

                const visitor = new HiveUseVisitor(this.use_grammar_range);

                const _parseUseTree = use_parser.program();
                _parseUseTree.accept(visitor);

                this.use_grammar_range = visitor.use_grammar_range;
                console.log('HiveSplitVisitor', this.use_grammar_range);
            }
        }

        if (inTokenRange(data, this.tokenIndex)) {
            this.query_range = data;
        }
    };
}
