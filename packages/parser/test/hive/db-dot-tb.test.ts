import {describe, expect, it} from 'vitest';
import {
    columns,
    completer,
    getColumnNames,
    getLabels,
} from './utils/common-case';

// 参考自 https://cwiki.apache.org/confluence/display/Hive/LanguageManual+GroupBy
// 由copilot辅助生成

describe('SQL Completer', () => {
    describe('db.tb相关补全', () => {
        it('count中提示字段名', async () => {
            const sql = 'select count() from t1';
            const cursor = {
                lineNumber: 1,
                column: 'select count('.length + 1,
            };
            const labels = await getLabels(sql, cursor);
            expect(labels).toEqual(
                expect.arrayContaining(getColumnNames('T1')),
            );
        });
    });
});
