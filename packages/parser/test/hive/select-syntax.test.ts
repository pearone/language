import {describe, it} from 'vitest';
import {LanguageType, HiveSQLCompleter} from '../../src/index';
import {
    tables,
    columns,
    completer,
    getLabels,
    getColumnNames,
    table_names,
} from './utils/common-case';

// 参考自 https://cwiki.apache.org/confluence/display/Hive/LanguageManual+Select
// 由copilot辅助生成

describe('Select Syntax关键字补全', () => {
    it('补全SELECT', async ({expect}) => {
        const sql = 'S';

        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });

        expect(result).includes('SELECT');
    });

    // it('补全SELECT FROM', async ({expect}) => {
    //     const sql = 'S';
    //     const result = await getLabels(sql, {
    //         lineNumber: 1,
    //         column: sql.length + 1,
    //     });

    //     expect(result).includes('SELECT FROM');
    // });

    it('补全SELECT *', async ({expect}) => {
        const sql = 'SELECT ';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });

        expect(result).includes('*');
    });

    it('补全DISTINCT', async ({expect}) => {
        const sql = 'SELECT DI';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });
        expect(result).includes('DISTINCT');
    });

    it('补全JOIN', async ({expect}) => {
        const sql = 'SELECT * FROM t1 J';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });
        expect(result).includes('JOIN');
    });

    it('补全HAVING', async ({expect}) => {
        const sql = 'SELECT col1 FROM t1 GROUP BY col1 H';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });
        expect(result).includes('HAVING');
    });

    it('补全LIMIT', async ({expect}) => {
        const sql = 'SELECT * FROM customers L';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });
        // console.log(result, 'result');

        expect(result).includes('LIMIT');
    });

    it('补全PARTITIONED BY', async ({expect}) => {
        const sql = 'SELECT * FROM page_views PARTI';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });
        expect(result).includes('PARTITIONED');
    });

    it('补全REGEX Column Specification', async ({expect}) => {
        const sql = 'SELECT `(ds|hr)?+.+` F';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });
        expect(result).includes('FROM');
    });

    it('补全LIMIT with offset', async ({expect}) => {
        const sql = 'SELECT * FROM customers ORDER BY create_date L';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });
        expect(result).includes('LIMIT');
    });

    it('补全WHERE', async ({expect}) => {
        const sql = 'SELECT * FROM t1 W';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });
        expect(result).includes('WHERE');
    });
    it('补全ORDER BY', async ({expect}) => {
        const sql = 'SELECT * FROM customers O';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });
        expect(result).includes('ORDER BY');
    });
    it('补全GROUP BY', async ({expect}) => {
        const sql = 'SELECT col1 FROM t1 G';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });
        expect(result).includes('GROUP BY');
    });
    it('补全AND', async ({expect}) => {
        const sql =
            'SELECT * FROM page_views JOIN dim_users ON (page_views.user_id = dim_users.id A';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });
        expect(result).includes('AND');
    });
    it('补全BETWEEN', async ({expect}) => {
        const sql = 'SELECT * FROM t1 WHERE col1 B';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });
        expect(result).includes('BETWEEN');
    });
    it('补全LIKE', async ({expect}) => {
        const sql = 'SELECT * FROM t1 WHERE col1 L';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });
        expect(result).includes('LIKE');
    });
    it('补全IN', async ({expect}) => {
        const sql = 'SELECT * FROM t1 WHERE col1 I';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });
        expect(result).includes('IN');
    });
    it('补全IS NULL', async ({expect}) => {
        const sql = 'SELECT * FROM t1 WHERE col1 IS N';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });
        expect(result).includes('NULL');
    });
    it('补全IS NOT NULL', async ({expect}) => {
        const sql = 'SELECT * FROM t1 WHERE col1 IS NOT N';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });
        expect(result).includes('NULL');
    });
    it('补全AS', async ({expect}) => {
        const sql = 'SELECT col1 A';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });
        expect(result).includes('AS');
    });
    it('补全OR', async ({expect}) => {
        const sql = 'SELECT * FROM t1 WHERE col1 = 1 O';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });
        expect(result).includes('OR');
    });

    it('补全INNER JOIN', async ({expect}) => {
        const sql = 'SELECT * FROM t1 I';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });
        expect(result).includes('INNER');
    });
    it('补全LEFT JOIN', async ({expect}) => {
        const sql = 'SELECT * FROM t1 L';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });
        expect(result).includes('LEFT');
    });
    it('补全RIGHT JOIN', async ({expect}) => {
        const sql = 'SELECT * FROM t1 R';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });
        expect(result).includes('RIGHT');
    });
    it('补全FULL JOIN', async ({expect}) => {
        const sql = 'SELECT * FROM t1 F';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });
        expect(result).includes('FULL');
    });
});

describe('Select Syntax表名字段名提示', () => {
    it('SELECT后提示表名', async ({expect}) => {
        const sql = 'SELECT * FROM ';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });
        expect(result).toEqual(expect.arrayContaining(table_names));
    });

    it('WHERE后提示字段名', async ({expect}) => {
        const sql = 'SELECT * FROM t1 WHERE ';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });
        expect(result).toEqual(expect.arrayContaining(getColumnNames('T1')));
    });

    it('SELECT | FROM 提示字段名', async ({expect}) => {
        const sql = 'SELECT  FROM t1';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: 'SELECT '.length + 1,
        });
        expect(result).toEqual(expect.arrayContaining(getColumnNames('T1')));
    });

    it('JOIN后提示表名', async ({expect}) => {
        const sql = 'SELECT * FROM t1 JOIN ';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });
        expect(result).toEqual(expect.arrayContaining(table_names));
    });
    it('WHERE 表名.提示字段名', async ({expect}) => {
        const sql = 'SELECT * FROM t1 WHERE t1.';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });
        expect(result).toEqual(expect.arrayContaining(getColumnNames('T1')));
    });
    it('WHERE 表名别名.提示字段名', async ({expect}) => {
        const sql = 'SELECT * FROM t1 AS alias WHERE alias.';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });
        expect(result).toEqual(expect.arrayContaining(getColumnNames('T1')));
    });
    it('JOIN后提示字段名', async ({expect}) => {
        const sql = 'SELECT * FROM t1 JOIN t2 ON t1.';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });
        expect(result).toEqual(expect.arrayContaining(getColumnNames('T1')));
    });

    it('SELECT多个字段', async ({expect}) => {
        const sql = 'SELECT col1,  FROM t1';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: 'SELECT col1, '.length + 1,
        });
        expect(result).toEqual(expect.arrayContaining(getColumnNames('T1')));
    });

    // it('SELECT DISTINCT后提示字段名', async ({expect}) => {
    //     const sql = 'SELECT DISTINCT  FROM t1';
    //     const result = await getLabels(sql, {
    //         lineNumber: 1,
    //         column: 'SELECT DISTINCT '.length + 1,
    //     });
    //     console.log(result);
    //     expect(result).toEqual(expect.arrayContaining(getColumnNames('T1')));
    // });

    it('ORDER BY后提示字段名', async ({expect}) => {
        const sql = 'SELECT * FROM t1 ORDER BY ';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });
        expect(result).toEqual(expect.arrayContaining(getColumnNames('T1')));
    });

    it('GROUP BY后提示字段名', async ({expect}) => {
        const sql = 'SELECT * FROM t1 GROUP BY ';
        const result = await getLabels(sql, {
            lineNumber: 1,
            column: sql.length + 1,
        });
        expect(result).toEqual(expect.arrayContaining(getColumnNames('T1')));
    });
});
