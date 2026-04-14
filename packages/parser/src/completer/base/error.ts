import {
    Token,
    DefaultErrorStrategy,
    DiagnosticErrorListener,
    Parser,
    RecognitionException,
    ParserRuleContext,
    IntervalSet,
    InputMismatchException,
} from 'antlr4ng';
import {ParserError} from '../types/interface';

export class ParserErrorCollector extends DiagnosticErrorListener {
    private _errors: ParserError[];

    constructor() {
        super();
        this._errors = [];
    }

    override syntaxError<T extends Token>(
        recognizer: any,
        offendingSymbol: any,
        line: number,
        charPositionInLine: number,
        msg: string,
        e: any,
    ) {
        // const parser = recognizer._ctx.parser,
        //     tokens = parser.getTokenStream().tokens;

        // console.log(parser, tokens);

        const startColumn = charPositionInLine + 1;
        const textLength =
            offendingSymbol && offendingSymbol.text !== null
                ? offendingSymbol.text?.length ?? 0
                : 0;

        const data = recognizer.atn.getExpectedTokens(recognizer.state);

        data.intervals.map((interval: any) => {
            console.log(interval);
        });

        console.log('recognizer', recognizer);

        this._errors.push({
            startLineNumber: line,
            endLineNumber: line,
            startColumn: startColumn,
            endColumn: startColumn + textLength,
            message: msg,
        });
    }

    getErrors(): ParserError[] {
        return this._errors;
    }
}

export default class ParserErrorListener extends DiagnosticErrorListener {
    private _errorHandler;

    constructor(errorListener: ErrorHandler) {
        super();
        this._errorHandler = errorListener;
    }

    override syntaxError<T extends Token>(
        recognizer: any,
        offendingSymbol: any,
        line: number,
        charPositionInLine: number,
        msg: string,
        e: any,
    ) {
        const startColumn = charPositionInLine + 1;
        const textLength =
            offendingSymbol && offendingSymbol.text !== null
                ? offendingSymbol.text?.length ?? 0
                : 0;

        if (this._errorHandler) {
            this._errorHandler(
                {
                    startLineNumber: line,
                    endLineNumber: line,
                    startColumn: startColumn,
                    endColumn: startColumn + textLength,
                    message: msg,
                },
                {
                    e,
                    line,
                    msg,
                    recognizer,
                    offendingSymbol,
                    charPositionInLine,
                },
            );
        }
    }
}

// 错误规则：出错不阻止listener
export class ParserErrorStrategy extends DefaultErrorStrategy {
    public override recover(recognizer: Parser, e: RecognitionException): void {
        // console.log('recover', e);
        // Mark the context as an anomaly
        for (
            let context: ParserRuleContext | null = recognizer.context;
            context;
            context = context.parent
        ) {
            // @ts-ignore
            context.exception = e;
        }

        // Error recovery
        if (
            this.lastErrorIndex === recognizer.inputStream.index &&
            this.lastErrorStates &&
            this.lastErrorStates.contains(recognizer.state)
        ) {
            recognizer.consume();
        }
        this.lastErrorIndex = recognizer.inputStream.index;
        if (!this.lastErrorStates) {
            this.lastErrorStates = new IntervalSet();
        }
        this.lastErrorStates.addOne(recognizer.state);
        let followSet: IntervalSet = this.getErrorRecoverySet(recognizer);
        this.consumeUntil(recognizer, followSet);
    }

    public override recoverInline(recognizer: Parser): Token {
        let e: RecognitionException;
        if (this.nextTokensContext === undefined) {
            e = new InputMismatchException(recognizer);
        } else {
            e = new InputMismatchException(recognizer);
        }

        // Mark the context as an anomaly
        for (
            let context: ParserRuleContext | null = recognizer.context;
            context;
            context = context.parent
        ) {
            // @ts-ignore
            context.exception = e;
        }

        // Error recovery
        let matchedSymbol = this.singleTokenDeletion(recognizer);
        if (matchedSymbol) {
            recognizer.consume();
            return matchedSymbol;
        }

        if (this.singleTokenInsertion(recognizer)) {
            return this.getMissingSymbol(recognizer);
        }

        throw e;
    }
}

export interface SyntaxError {
    recognizer: any;
    offendingSymbol: Token;
    line: number;
    charPositionInLine: number;
    msg: string;
    e: any;
}

export type ErrorHandler = (err: ParserError, errOption: SyntaxError) => void;
