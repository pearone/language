import {describe, expect, it} from 'vitest';
import {LanguageType, HiveSQLCompleter} from '../../src/index';
import {
    table_names,
    columns,
    getLabels,
    getColumnNames,
} from './utils/common-case';

// 参考自 https://cwiki.apache.org/confluence/display/Hive/LanguageManual+Joins
// 由copilot辅助生成

describe('join 相关补全', () => {
    it('join后提示表名', async () => {
        const sql = 'select * from T1 join ';
        const cursor = {
            lineNumber: 1,
            column: sql.length + 1,
        };
        const labels = await getLabels(sql, cursor);
        expect(labels).toEqual(expect.arrayContaining(table_names));
    });

    it('ON后提示字段名', async () => {
        const sql = 'select * from T1 join T2 on ';
        const cursor = {
            lineNumber: 1,
            column: sql.length + 1,
        };
        const labels = await getLabels(sql, cursor);
        expect(labels).toEqual(
            expect.arrayContaining([
                ...getColumnNames('T1'),
                ...getColumnNames('T2'),
            ]),
        );
    });

    // 8. 显示使用括号的复杂查询：

    //     ```sql
    //     SELECT a.val, b.val, c.val
    //     FROM (a JOIN b ON a.key = b.key) JOIN c ON b.key = c.key;
    //     ```
    it('括号内join后提示表名', async () => {
        const sql = 'select * from (T1 join T2 on T1.C1 = T2.C1) join ';
        const cursor = {
            lineNumber: 1,
            column: sql.length + 1,
        };
        const labels = await getLabels(sql, cursor);
        expect(labels).toEqual(expect.arrayContaining(table_names));
    });
    it('括号内ON后提示字段名', async () => {
        const sql = 'select * from (T1 join T2 on ) join T3 on T1.C1 = T3.C1';
        const cursor = {
            lineNumber: 1,
            column: 'select * from (T1 join T2 on '.length + 1,
        };
        const labels = await getLabels(sql, cursor);
        expect(labels).toEqual(
            expect.arrayContaining([
                ...getColumnNames('T1'),
                ...getColumnNames('T2'),
            ]),
        );
    });

    it('多表join后提示表名', async () => {
        const sql = 'select * from T1 join T2 on T1.C1 = T2.C1 join ';
        const cursor = {
            lineNumber: 1,
            column: sql.length + 1,
        };
        const labels = await getLabels(sql, cursor);
        expect(labels).toEqual(expect.arrayContaining(table_names));
    });

    it('多表ON后提示字段名', async () => {
        const sql = 'select * from T1 join T2 on T1.C1 = T2.C1 join T3 on ';
        const cursor = {
            lineNumber: 1,
            column: sql.length + 1,
        };
        const labels = await getLabels(sql, cursor);
        expect(labels).toEqual(
            expect.arrayContaining([
                ...getColumnNames('T1'),
                ...getColumnNames('T2'),
                ...getColumnNames('T3'),
            ]),
        );
    });
});
