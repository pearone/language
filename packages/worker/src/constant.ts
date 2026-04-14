import {GetSuggestionsParams, SuggestionType} from './interface';

/**
 * -
 *
 * @param getSuggestions  -
 */
export function getConf(getSuggestions: GetSuggestionsParams) {
    return {
        preferredKeywords: {
            SELECT: 'SELECT',
            FROM: 'FROM',
            WHERE: 'WHERE',
            'GROUP BY': 'GROUP BY',
            'ORDER BY': 'ORDER BY',
            LIMIT: 'LIMIT',
            JOIN: 'JOIN',
            'LEFT JOIN': 'LEFT JOIN',
            ON: 'ON',
            'INNER JOIN': 'INNER JOIN',
        },
        /**
         * 通过库获取表名
         *
         * @param prefix - 输入的部分
         * @param db - 数据库名
         */
        async getTableNamesByDataBase(prefix: string, db?: string) {
            console.log('获取表名');

            const res = await getSuggestions(prefix, SuggestionType.TABLE, [
                {
                    db: db?.toLowerCase(),
                },
            ]);

            if (!res.data) {
                return [];
            }

            return (
                res.data?.map((item) => ({
                    name: item.name,
                    info: item.details,
                })) ?? []
            );
        },
        /**
         * 获取库名
         *
         * @param prefix - 输入的部分
         */
        async getDataBaseByPrefix(prefix: string) {
            console.log('获取库名');

            const res = await getSuggestions(
                prefix,
                SuggestionType.DATABASE,
                [],
            );

            return (
                res.data?.map((item) => ({
                    name: item.name,
                    info: item.details,
                })) ?? []
            );
        },
        /**
         * 根据table获取字段名
         *
         * @param table - 表名
         * @param prefix - 已经输入的部分表名
         * @param db - 库名
         */
        async getColumnsByTable(table: string, prefix: string, db?: string) {
            console.log('获取字段名', db, table, prefix);

            const res = await getSuggestions(prefix, SuggestionType.FIELD, [
                {
                    table,
                    db: db?.toLowerCase(),
                },
            ]);

            return (
                res.data?.map((item) => {
                    const details = item.details;
                    return {
                        name: item.name,
                        info: {
                            ...details,
                            comment:
                                details.field_comment?.length === 0
                                    ? details.field_desc
                                    : details.field_comment,
                        },
                    };
                }) ?? []
            );
        },
    };
}
