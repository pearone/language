#!/bin/sh

# hivesql https://github.com/mike-lischke/grammars-v4
# HIVE 2.3.8 的 ANTLR4 语法。基于版本 3.1.2 的 Hive 语法。

# parser
antlr4ng -Dlanguage=TypeScript -o ./build/mysql/parser -visitor  -listener -Xexact-output-dir  ./src/mysql/parser/MySqlLexer.g4
antlr4ng -Dlanguage=TypeScript -o ./build/mysql/parser -visitor  -listener -Xexact-output-dir  ./src/mysql/parser/MySqlParser.g4

# predict
antlr4ng -Dlanguage=TypeScript -o ./build/mysql/predict -visitor  -listener -Xexact-output-dir  ./src/mysql/predict/MySqlPredictLexer.g4
antlr4ng -Dlanguage=TypeScript -o ./build/mysql/predict -visitor  -listener -Xexact-output-dir  ./src/mysql/predict/MySqlPredictParser.g4

