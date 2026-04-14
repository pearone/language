import {CommonTokenStream, PredictionMode} from 'antlr4ng';
import {MySqlPredictParser} from '../../grammar/mysql/predict/MySqlPredictParser';
import {MySqlPredictLexer} from '../../grammar/mysql/predict/MySqlPredictLexer';
import {ParserErrorStrategy} from '../base/error';

/** 这里使用袋鼠云的语法解析文件，处理时可以保证获取到selectElement路径
 * 使用这个语法的visitor逻辑
 */
export function genMysqlPredictParser(input) {
    const predict_lexer = new MySqlPredictLexer(input);
    const predict_token_stream = new CommonTokenStream(predict_lexer);

    const predict_parser = new MySqlPredictParser(predict_token_stream);
    predict_parser.interpreter.predictionMode = PredictionMode.SLL;
    predict_parser.buildParseTrees = true;
    predict_token_stream.fill();
    predict_parser.removeErrorListeners();
    predict_parser.errorHandler = new ParserErrorStrategy();
    return {predict_lexer, predict_token_stream, predict_parser};
}
