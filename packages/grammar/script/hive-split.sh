#!/bin/sh

# hivesql-split https://github.com/mike-lischke/grammars-v4
# HIVE 2.3.8 的 ANTLR4 语法。基于版本 3.1.2 的 Hive 语法。

# Build
antlr4ng -Dlanguage=TypeScript -o ./build/hive-split/ -visitor  -listener -Xexact-output-dir  ./src/hive-split/HiveSplitLexer.g4
antlr4ng -Dlanguage=TypeScript -o ./build/hive-split/ -visitor  -listener -Xexact-output-dir  ./src/hive-split/HiveSplitParser.g4



# antlr4ng -atn -Dlanguage=TypeScript -o build/hive/dot/lexer/ -Xexact-output-dir  ./build/hive/HiveLexer.g4
# antlr4ng -atn -Dlanguage=TypeScript -o build/hive/dot/parser/ -Xexact-output-dir  ./build/hive/HiveParser.g4
