import { Lexer, Parser } from "antlr4ng";
import ParserErrorListener, {
    ErrorHandler,
    ParserErrorCollector,
    ParserErrorStrategy,
} from "./error";

export default abstract class BasicParser {
    public abstract createLexer(input: string): Lexer;

    public abstract createParserFromLexer(lexer: Lexer): Parser;

    public validate(input: string) {
        const errorHandler = new ParserErrorCollector();

        const lexer = this.createLexer(input);
        lexer.removeErrorListeners();
        // lexer.addErrorListener(errorHandler);

        const parser = this.createParserFromLexer(lexer);

        parser.removeErrorListeners();
        parser.addErrorListener(errorHandler);

        (parser as any).statements();

        return errorHandler.getErrors();
    }
}
