import {describe, expect, it} from 'vitest';
import {getColumnNames, getLabels} from './utils/common-case';

// 参考自 https://cwiki.apache.org/confluence/display/Hive/LanguageManual+GroupBy
// 由copilot辅助生成

describe('SQL Completer', () => {
    describe('group by相关补全', () => {
        it('count中提示字段名', async () => {
            const sql = 'select count() from T1';
            const cursor = {
                lineNumber: 1,
                column: 'select count('.length + 1,
            };
            const labels = await getLabels(sql, cursor);
            expect(labels).toEqual(
                expect.arrayContaining(getColumnNames('T1')),
            );
        });

        it('count distinct 后提示字段名', async () => {
            const sql = 'select count(distinct ) from T1';
            const cursor = {
                lineNumber: 1,
                column: 'select count(distinct '.length + 1,
            };
            const labels = await getLabels(sql, cursor);
            expect(labels).toEqual(
                expect.arrayContaining(getColumnNames('T1')),
            );
        });

        it('group by 后提示字段名', async () => {
            const sql = 'select count(id) from T1 group by ';
            const cursor = {
                lineNumber: 1,
                column: sql.length + 1,
            };
            const labels = await getLabels(sql, cursor);
            expect(labels).toEqual(
                expect.arrayContaining(getColumnNames('T1')),
            );
        });

        it('group by后提示字段名', async () => {
            const sql = 'select * from T1 group by ';
            const cursor = {lineNumber: 1, column: sql.length + 1};
            const labels = await getLabels(sql, cursor);
            expect(labels).toEqual(
                expect.arrayContaining(getColumnNames('T1')),
            );
        });

        it('group by 表名.提示字段名', async () => {
            const sql = 'select count(id) from T1 group by T1.';
            const cursor = {
                lineNumber: 1,
                column: sql.length + 1,
            };
            const labels = await getLabels(sql, cursor);
            expect(labels).toEqual(
                expect.arrayContaining(getColumnNames('T1')),
            );
        });

        it('where 提示字段名', async () => {
            const sql = 'select count(name) as distinct_names from T1 where ';
            const cursor = {
                lineNumber: 1,
                column: sql.length + 1,
            };
            const labels = await getLabels(sql, cursor);
            expect(labels).toEqual(
                expect.arrayContaining(getColumnNames('T1')),
            );
        });
    });
});
