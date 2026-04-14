import {describe, expect, it} from 'vitest';
import {LanguageType, HiveSQLCompleter} from '../../src/index';
import {
    getLabels,
    table_names,
    columns,
    getColumnNames,
} from './utils/common-case';

// 参考自 https://cwiki.apache.org/confluence/display/Hive/LanguageManual+SubQueries
// 由copilot辅助生成

describe('多条sql时的提示', () => {
    it('FROM子句中提示表名', async () => {
        const sql = `select col from (select from ) as t2; select * from T1;`;
        const cursor = {
            lineNumber: 1,
            column: 'select col from (select from '.length + 1,
        };
        const labels = await getLabels(sql, cursor);
        expect(labels).toEqual(expect.arrayContaining(table_names));
    });

    it('FROM子句中提示字段名', async () => {
        const sql = `select col from (select  from T1) as t2;
        select * from T1;`;
        const cursor = {
            lineNumber: 1,
            column: 'select col from (select '.length + 1,
        };
        const labels = await getLabels(sql, cursor);
        expect(labels).toEqual(expect.arrayContaining(getColumnNames('T1')));
    });

    it('FROM子句中提示字段名', async () => {
        const sql = `select  from (select col1 from T1) as t2; select * from T1;`;
        const cursor = {
            lineNumber: 1,
            column: 'select '.length + 1,
        };
        const labels = await getLabels(sql, cursor);
        expect(labels).toEqual(expect.arrayContaining(getColumnNames('T1')));
    });

    it('FROM子句中提示表名', async () => {
        const sql = `select t3.col from (select col_2_t1 from T1 union all select from T2) as t3; select * from T1;`;
        const cursor = {
            lineNumber: 1,
            column:
                'select t3.col from (select col_2_t1 from T1 union all select from T2) as t3; select * from '
                    .length + 1,
        };
        const labels = await getLabels(sql, cursor);
        expect(labels).toEqual(expect.arrayContaining(table_names));
    });

    it('FROM子句中提示字段名', async () => {
        const sql = `select t3.col from (select col_2_t1 from T1 union all select from T2) as t3; select * from T1;`;
        const cursor = {
            lineNumber: 1,
            column:
                'select t3.col from (select col_2_t1 from T1 union all select from T2) as t3; select '
                    .length + 1,
        };
        const labels = await getLabels(sql, cursor);
        expect(labels).toEqual(
            expect.arrayContaining([...getColumnNames('T1')]),
        );
    });
});
