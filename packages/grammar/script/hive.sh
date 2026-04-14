#!/bin/sh

# hivesql https://github.com/mike-lischke/grammars-v4
# HIVE 2.3.8 的 ANTLR4 语法。基于版本 3.1.2 的 Hive 语法。

# Build
antlr4ng -Dlanguage=TypeScript -o ./build/hive/ -visitor  -listener -Xexact-output-dir  ./src/hive/HiveLexer.g4
antlr4ng -Dlanguage=TypeScript -o ./build/hive/ -visitor  -listener -Xexact-output-dir  ./src/hive/HiveParser.g4



# antlr4ng -atn -Dlanguage=TypeScript -o build/hive/dot/lexer/ -Xexact-output-dir  ./build/hive/HiveLexer.g4
# antlr4ng -atn -Dlanguage=TypeScript -o build/hive/dot/parser/ -Xexact-output-dir  ./build/hive/HiveParser.g4
