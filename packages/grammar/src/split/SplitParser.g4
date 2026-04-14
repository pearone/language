parser grammar SplitParser;

options {
	tokenVocab = SplitLexer;
}

program: statement* EOF;
statement: (.)*? SEMI;