import * as antlr from 'antlr4ng';
export interface Cursor {
    lineNumber: number;
    column: number;
}

export interface ParserError {
    startLineNumber: number;
    endLineNumber: number;
    startColumn: number;
    endColumn: number;
    message: string;
}

export enum LanguageType {
    Hive = 'Hive',
    MySQL = 'MySQL',
}

/** 自动补全类型 */
export enum AutocompleteOptionType {
    KEYWORD = 'KEYWORD',
    ALIAS = 'ALIAS',
    COLUMN = 'COLUMN',
    TABLE = 'TABLE',
    DATABASE = 'DATABASE',
}

/** 自动补全选项 */
export interface AutocompleteOption {
    value: string;
    label: string;
    optionType: AutocompleteOptionType;
    info?: Record<string, string>;
}

export interface CompletionsItems {
    label: string;
    kind: AutocompleteOptionType;
    insertText: string;
    sortText: string; // 设置排序文本
    info?: Record<string, string>; // 额外的信息
}

export interface CursorSQL {
    sql: string;
    rule: string[];
}

export interface CursorToken {
    text: string;
    start: number;
    stop: number;
    line: number;
    column: number;
    tokenIndex: number;
    type: number;
}

export interface MetaInfo {
    db?: string;
    tb?: string;
    alias?: string;
}

export interface EntityInfo {
    type: EntityContextType;
    text?: string;
    db_name?: string;
    table_name?: string;
    column_name?: string;
    alias?: string;
    candidate_tables?: {db_name: string; table_name: string}[];
}

export interface VisitRulePosition<T = antlr.ParserRuleContext> {
    start: number;
    end: number;
    ctx: T;
}

export interface DatabaseType<T = antlr.ParserRuleContext>
    extends VisitRulePosition<T> {
    // 兼容hive vistor中的name
    db_name: string;
}

export interface TableType<T = antlr.ParserRuleContext>
    extends VisitRulePosition<T> {
    // 兼容hive vistor中的name
    name?: string;
    alias: string;
    table_name: string;
    db_name?: string;
    is_sub_query_table?: boolean;
}

export interface ColumnType<T = antlr.ParserRuleContext> extends VisitRulePosition<T> {
    text: string;
    alias?: string;
    column_name?: string;
    table_name?: string;
    db_name?: string;
    is_date_variable?: boolean;
}

export interface UseGrammarType<T = antlr.ParserRuleContext> {
    start: number;
    database: string;
    ctx: T;
}
/**
 * 实体上下文类型
 */
export enum EntityContextType {
    /** database name path, such as catalog.db */
    DATABASE = 'database',
    /** database name path that will be created  */
    // DATABASE_CREATE = 'databaseCreate',
    /** table name path, such as catalog.db.tb */
    TABLE = 'table',
    /** table name path that will be created */
    // TABLE_CREATE = 'tableCreate',
    /** function name */
    // FUNCTION = 'function',
    /** function name that will be created */
    // FUNCTION_CREATE = 'functionCreate',
    /** column name */
    COLUMN = 'column',
    /** column name that will be created */
    // COLUMN_CREATE = 'columnCreate',
    ALIAS = 'alias',
    KEY_WORD = 'keyWord',
    DATE_VARIABLE = 'dateVariable',
}
