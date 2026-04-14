import {describe, expect, it} from 'vitest';
import {LanguageType, HiveSQLCompleter} from '../../src/index';
import {getLabels, columns, getColumnNames} from './utils/common-case';

// 参考自 https://cwiki.apache.org/confluence/display/Hive/LanguageManual+SortBy
// 由copilot辅助生成

describe('union 相关补全', () => {
    it('union all后提示字段名', async () => {
        const sql = 'SELECT column1, column2 FROM T1 UNION ALL SELECT FROM T2';
        const cursor = {
            lineNumber: 1,
            column:
                'SELECT column1, column2 FROM T1 UNION ALL SELECT '.length + 1,
        };
        const labels = await getLabels(sql, cursor);
        expect(labels).toEqual(expect.arrayContaining(getColumnNames('T2')));
    });

    it('union all后提示字段名', async () => {
        const sql =
            'SELECT column1, column2 FROM T1 UNION ALL SELECT column1, column2 FROM T2 UNION DISTINCT SELECT ';
        const cursor = {
            lineNumber: 1,
            column: sql.length + 1,
        };
        const labels = await getLabels(sql, cursor);
        expect(labels).toEqual(expect.arrayContaining(getColumnNames('T2')));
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
            expect.arrayContaining([
                ...getColumnNames('T1'),
                ...getColumnNames('T2'),
            ]),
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
        expect(labels).toEqual(expect.arrayContaining(getColumnNames('T2')));
    });
});
