import {CommonTokenStream, PredictionMode} from 'antlr4ng';
import {ParserErrorStrategy} from '../base/error';
import {HiveLexer} from '../../grammar/hive/HiveLexer';
import {HiveParser} from '../..//grammar/hive';

/** 这里使用袋鼠云的语法解析文件，处理时可以保证获取到selectElement路径
 * 使用这个语法的visitor逻辑
 */
export function genHiveParser(input) {
    const lexer = new HiveLexer(input);
    const token_stream = new CommonTokenStream(lexer);

    const parser = new HiveParser(token_stream);
    parser.interpreter.predictionMode = PredictionMode.SLL;
    parser.buildParseTrees = true;
    token_stream.fill();
    parser.removeErrorListeners();
    parser.errorHandler = new ParserErrorStrategy();
    return {lexer, token_stream, parser};
}
