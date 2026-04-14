import {describe, expect, it} from 'vitest';
import {columns, getLabels, tables} from './utils/common-case';

// 参考自 https://cwiki.apache.org/confluence/display/Hive/LanguageManual+SubQueries
// 由copilot辅助生成

describe('sub queries 相关补全', () => {
    it('FROM子句中提示表名', async () => {
        const sql = 'select col from (select from ) as t2';
        const cursor = {
            lineNumber: 1,
            column: 'select col from (select from '.length + 1,
        };
        const labels = await getLabels(sql, cursor);
        expect(labels).toEqual(expect.arrayContaining(tables));
    });

    it('FROM子句中提示字段名', async () => {
        const sql = 'select col from (select from T1) as t2';
        const cursor = {
            lineNumber: 1,
            column: 'select col from (select'.length + 1,
        };
        const labels = await getLabels(sql, cursor);
        expect(labels).toEqual(expect.arrayContaining(columns['T1']));
    });

    it('FROM子句中提示字段名', async () => {
        const sql = 'select  from (select col1 from T1) as t2';
        const cursor = {
            lineNumber: 1,
            column: 'select '.length + 1,
        };
        const labels = await getLabels(sql, cursor);
        expect(labels).toEqual(expect.arrayContaining(columns['T1']));
    });

    it('FROM子句中提示字段名', async () => {
        const sql =
            'select t3.col from (select col_2_t1 from T1 union all select from T2) as t3';
        const cursor = {
            lineNumber: 1,
            column:
                'select t3.col from (select col_2_t1 from T1 union all select '
                    .length + 1,
        };
        const labels = await getLabels(sql, cursor);
        expect(labels).toEqual(expect.arrayContaining([...columns['T2']]));
    });

    it('WHERE子句中提示表名', async () => {
        const sql = 'select * from A where A.a in (select foo from ';
        const cursor = {
            lineNumber: 1,
            column: sql.length + 1,
        };
        const labels = await getLabels(sql, cursor);
        expect(labels).toEqual(expect.arrayContaining(tables));
    });

    // it('WHERE子句中提示字段名', async () => {
    //     const sql =
    //         'select * from T1 where T1.a in (select foo from T2 where T1.X = T2.';
    //     const cursor = {
    //         lineNumber: 1,
    //         column: sql.length + 1,
    //     };
    //     const labels = await getLabels(sql, cursor);
    //     expect(labels).toEqual(expect.arrayContaining(columns['T2']));
    // });
});
