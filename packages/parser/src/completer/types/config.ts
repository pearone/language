import {LanguageType} from './interface';

/** 配置 */
export interface SQLCompleterConfig {
    preferredKeywords?: Record<string, string>;
    getTableNamesByDataBase(
        prefix: string,
        db?: string,
    ): Promise<{name: string; info: Record<string, string>}[]>; // 获取表名
    getColumnsByTable(
        table_name: string,
        prefix: string,
        db?: string,
    ): Promise<{name: string; info: Record<string, string>}[]>; // 获取字段名
    getDataBaseByPrefix(
        prefix: string,
    ): Promise<{name: string; info: Record<string, string>}[]>; // 获取库名
}

/** 默认值 */
export interface DefaultSQLCompleterConfig {
    preferredKeywords: Record<string, string>;
}
