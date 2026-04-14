import {describe, expect, it} from 'vitest';
import {LanguageType, HiveSQLCompleter} from '../../src/index';
import {getLabels, columns, getColumnNames} from './utils/common-case';

// 参考自 https://cwiki.apache.org/confluence/display/Hive/LanguageManual+SortBy
// 由copilot辅助生成

describe('order by 相关补全', () => {
    it('order by后提示字段名', async () => {
        const sql = 'select expression1, expression2 from t1 order by ';
        const cursor = {
            lineNumber: 1,
            column: sql.length + 1,
        };
        const labels = await getLabels(sql, cursor);
        expect(labels).toEqual(expect.arrayContaining(getColumnNames('T1')));
    });

    it('order by 字段名后关键词提示', async () => {
        const sql =
            'select expression1, expression2 from t1 order by expression1 ';
        const cursor = {
            lineNumber: 1,
            column: sql.length + 1,
        };
        const labels = await getLabels(sql, cursor);
        expect(labels).toEqual(expect.arrayContaining(['ASC', 'DESC']));
    });

    it('cluster by后提示字段名', async () => {
        const sql = 'select expression1, expression2 from T1 cluster by ';
        const cursor = {
            lineNumber: 1,
            column: sql.length + 1,
        };
        const labels = await getLabels(sql, cursor);
        expect(labels).toEqual(expect.arrayContaining(getColumnNames('T1')));
    });

    it('distribute by后提示字段名', async () => {
        const sql = 'select expression1, expression2 from T1 distribute by ';
        const cursor = {
            lineNumber: 1,
            column: sql.length + 1,
        };
        const labels = await getLabels(sql, cursor);
        expect(labels).toEqual(expect.arrayContaining(getColumnNames('T1')));
    });

    it('sort by后提示字段名', async () => {
        const sql = 'select expression1, expression2 from T1 sort by ';
        const cursor = {
            lineNumber: 1,
            column: sql.length + 1,
        };
        const labels = await getLabels(sql, cursor);
        expect(labels).toEqual(expect.arrayContaining(getColumnNames('T1')));
    });
});
