parser grammar HiveSplitParser;

options {
	tokenVocab = HiveSplitLexer;
}

program: statement* EOF;
statement: (.)*? SEMICOLON;