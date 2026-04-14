import {describe, expect, it} from 'vitest';
import {LanguageType, MySQLCompleter} from '../../src/index';

// 参考自 https://cwiki.apache.org/confluence/display/Hive/LanguageManual+SortBy
// 由copilot辅助生成

export const tables = [
    {name: 'T1', info: {}},
    {name: 'T2', info: {}},
    {name: 'T3', info: {}},
];
export const columns = {
    T1: [{name: 'T1_C1'}, {name: 'T1_C2'}, {name: 'T1_C3'}],
    T2: [{name: 'T2_C1'}, {name: 'T2_C2'}, {name: 'T2_C3'}],
    T3: [{name: 'T3_C1'}, {name: 'T3_C2'}, {name: 'T3_C3'}],
};

export const completer = new MySQLCompleter({
    getTableNamesByDataBase(db: string) {
        return Promise.resolve(tables);
    },

    getDataBaseByPrefix(db_name: string) {
        return Promise.resolve([]);
    },

    getColumnsByTable(table_name: string) {
        return Promise.resolve(columns[table_name] ?? []);
    },
});

describe('union 相关补全', () => {
    it('union all后提示字段名', async () => {
        const sql = 'SELECT column1, column2 FROM T1 UNION ALL SELECT FROM T2';
        const cursor = {
            lineNumber: 1,
            column:
                'SELECT column1, column2 FROM T1 UNION ALL SELECT '.length + 1,
        };
        const labels = await getLabels(sql, cursor);
        expect(labels).toEqual(expect.arrayContaining(columns['T2']));
    });
    it('order by和limit后提示字段名', async () => {
        const sql =
            '(SELECT column1 FROM T1 ORDER BY column1 LIMIT 10) UNION (SELECT column1 FROM T2 ORDER BY column1 LIMIT 10) ORDER BY column1 LIMIT 20';
        const cursor = {
            lineNumber: 1,
            column:
                '(SELECT column1 FROM T1 ORDER BY column1 LIMIT 10) UNION (SELECT column1 FROM T2 ORDER BY column1 LIMIT 10) ORDER BY '
                    .length + 1,
        };
        const labels = await getLabels(sql, cursor);
        expect(labels).toEqual(
            expect.arrayContaining([...columns['T1'], ...columns['T2']]),
        );
    });
    it('CAST关键字对列类型转换', async () => {
        const sql =
            "SELECT name, id, cast('2001-01-01' as date) as d FROM T1 UNION ALL SELECT name, id, cast( as date) as d FROM T2";
        const cursor = {
            lineNumber: 1,
            column:
                "SELECT name, id, cast('2001-01-01' as date) as d FROM T1 UNION ALL SELECT name, id, cast( "
                    .length + 1,
        };
        const labels = await getLabels(sql, cursor);
        expect(labels).toEqual(expect.arrayContaining([...columns['T2']]));
    });
});

async function getLabels(
    sql: string,
    cursor: {lineNumber: number; column: number},
) {
    const completions_items = await completer.completionsFor(sql, cursor);
    completions_items.sort((a, b) => a.sortText.localeCompare(b.sortText));
    const completion_labels = completions_items.map((item) => item.label);
    // console.log(completion_labels, 'completion_labels');
    return completion_labels;
}
