#!/bin/sh

# predict
antlr4ng -Dlanguage=TypeScript -o ./build/split -visitor  -listener -Xexact-output-dir  ./src/split/SplitLexer.g4
antlr4ng -Dlanguage=TypeScript -o ./build/split -visitor  -listener -Xexact-output-dir  ./src/split/SplitParser.g4

