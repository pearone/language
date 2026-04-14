import {describe, expect, it} from 'vitest';
import {LanguageType, HiveSQLCompleter} from '../../src/index';
import {
    getTableNamesByDataBase,
    getColumnsByTable,
    getDataBaseByPrefix,
    completer,
    getNames,
    getValues,
} from './utils/xinghe-case';

// https://docs.qq.com/sheet/DTnFqR0tzVFJRUWVK

describe('星河SQL补全问题收集', () => {
    // 方便copilot生成，不要删
    // SELECT * FROM (     SELECT dw_m_log_pv_format.<光标> FROM gjdb.dw_m_log_pv_format     INNER JOIN wbdb.dm_wmda_log_ev   t2     on t1.user_type = t2.path ) tmp where
    // 光标处应当提示出表dw_m_log_pv_format的所有字段
    it('#2: 光标处应当提示出表dw_m_log_pv_format 的所有字段', async () => {
        const sql = `SELECT * FROM ( SELECT dw_m_log_pv_format. FROM gjdb.dw_m_log_pv_format INNER JOIN wbdb.dm_wmda_log_ev t2 on t1.user_type = t2.path) tmp where`;
        const cursor = {
            lineNumber: 1,
            column: 'SELECT * FROM ( SELECT dw_m_log_pv_format.'.length + 1,
        };
        const completeItems = await completer.completionsFor(sql, cursor);
        const columns = await getColumnsByTable(
            'dw_m_log_pv_format',
            '',
            'gjdb',
        );

        expect(getValues(completeItems)).toEqual(
            expect.arrayContaining(getNames(columns)),
        );
    });

    it('#3: 光标处应当提示出tmp_tb1这个别名来', async () => {
        const sql = `SELECT * FROM ( SELECT * FROM gjdb.dw_m_log_pv_format INNER JOIN wbdb.dm_wmda_log_ev t2 on t1.user_type = t2.path ) tmp_tb1 where `;
        const cursor = {
            lineNumber: 1,
            column: sql.length + 1,
        };
        const completeItems = await completer.completionsFor(sql, cursor);
        expect(getValues(completeItems)).toEqual(
            expect.arrayContaining(['tmp_tb1']),
        );
    });

    it('#5.1: 光标处应当出现db列表、tb列表', async () => {
        const sql = `SELECT * FROM `;
        const cursor = {
            lineNumber: 1,
            column: sql.length + 1,
        };
        const completeItems = await completer.completionsFor(sql, cursor);
        const databases = await getDataBaseByPrefix('');
        const tables = await getTableNamesByDataBase('', '');

        expect(getValues(completeItems)).toEqual(
            expect.arrayContaining(getNames(databases.concat(tables))),
        );
    });

    it('#5.2: 光标处应当出现db列表、tb列表', async () => {
        const sql = `SELECT * FROM g`;
        const cursor = {
            lineNumber: 1,
            column: sql.length + 1,
        };
        const completeItems = await completer.completionsFor(sql, cursor);
        const databases = await getDataBaseByPrefix('g');
        const tables = await getTableNamesByDataBase('g', '');

        expect(getValues(completeItems)).toEqual(
            expect.arrayContaining(getNames(databases.concat(tables))),
        );
    });

    it('#6.1: use 后需要提示出所有的db列表', async () => {
        const sql = `use `;
        const cursor = {
            lineNumber: 1,
            column: sql.length + 1,
        };
        const completeItems = await completer.completionsFor(sql, cursor);
        const tables = await getDataBaseByPrefix('');

        expect(getValues(completeItems)).toEqual(
            expect.arrayContaining(getNames(tables)),
        );
    });

    it('#6.2: use xxx;后新一条sql语句需要提示select(验证拆分语句正确)', async () => {
        const sql = `use db1; s`;
        const cursor = {
            lineNumber: 1,
            column: sql.length + 1,
        };
        const completeItems = await completer.completionsFor(sql, cursor);
        // const tables = await getTableNamesByDataBase('', 'gjdb');

        expect(getValues(completeItems)).toEqual(
            expect.arrayContaining(['SELECT']),
        );
    });

    it('#7: 光标处应当提示出表gjdb下的所有表', async () => {
        const sql = `SELECT * FROM gjdb.`;
        const cursor = {
            lineNumber: 1,
            column: sql.length + 1,
        };
        const completeItems = await completer.completionsFor(sql, cursor);
        const tables = await getTableNamesByDataBase('', 'gjdb');

        expect(getValues(completeItems)).toEqual(
            expect.arrayContaining(getNames(tables)),
        );
    });

    it('#9: 排序按照后端的顺序排序', async () => {
        const sql = `SELECT * FROM gjdb.`;
        const cursor = {
            lineNumber: 1,
            column: sql.length + 1,
        };
        const completeItems = await completer.completionsFor(sql, cursor);
        const tables = await getTableNamesByDataBase('', 'gjdb');

        expect(
            getValues(completeItems).slice(0, tables.length).join(''),
        ).toEqual(getNames(tables).join(''));
    });

    it('#11: SELECT * FROM <光标>  LIMIT 10', async () => {
        const sql = `SELECT * FROM  LIMIT 10`;
        const cursor = {
            lineNumber: 1,
            column: 'SELECT * FROM '.length + 1,
        };
        const completeItems = await completer.completionsFor(sql, cursor);
        const tables = await getTableNamesByDataBase('', '');
        const dbs = await getDataBaseByPrefix('');

        expect(getValues(completeItems)).toEqual(
            expect.arrayContaining(getNames(tables.concat(dbs))),
        );
    });

    it('#13: 别名.后提示字段名', async () => {
        const sql = `SELECT t1. FROM gjdb.dw_m_log_pv_format t1`;
        const cursor = {
            lineNumber: 1,
            column: 'SELECT t1.'.length + 1,
        };
        const completeItems = await completer.completionsFor(sql, cursor);
        const tables = await getColumnsByTable(
            'dw_m_log_pv_format',
            '',
            'gjdb',
        );

        expect(getValues(completeItems)).toEqual(
            expect.arrayContaining(getNames(tables)),
        );
    });

    it('#17: 聚合函数query错误', async () => {
        const sql = `SELECT sum() FROM gjdb.da_im_msg_format`;
        const cursor = {
            lineNumber: 1,
            column: 'SELECT sum('.length + 1,
        };
        const completeItems = await completer.completionsFor(sql, cursor);
        const tables = await getColumnsByTable('da_im_msg_format', '', 'gjdb');

        expect(getValues(completeItems)).toEqual(
            expect.arrayContaining(getNames(tables)),
        );
    });

    it('#22: 应当只显示t2表下面的字段', async () => {
        const sql = `SELECT * FROM (SELECT t1.cate_id_tail, t2.
                FROM gjdb.dw_m_log_pv_format t1
                INNER JOIN wbdb.agent_univercity t2
                on t1.user_type = t2.path
            ) tmp
            where `;
        const cursor = {
            lineNumber: 1,
            column: 'SELECT * FROM (SELECT t1.cate_id_tail, t2.'.length + 1,
        };
        const completeItems = await completer.completionsFor(sql, cursor);
        const tables = await getColumnsByTable('agent_univercity', '', 'wbdb');

        expect(getValues(completeItems)).toEqual(
            expect.arrayContaining(getNames(tables)),
        );
    });

    it('#25: query不对', async () => {
        const sql = `SELECT * FROM  wbdb. LIMIT 10`;
        const cursor = {
            lineNumber: 1,
            column: 'SELECT * FROM  wbdb.'.length + 1,
        };
        const completeItems = await completer.completionsFor(sql, cursor);
        const tables = await getTableNamesByDataBase('', 'wbdb');

        expect(getValues(completeItems)).toEqual(
            expect.arrayContaining(getNames(tables)),
        );
    });

    it('#33.1: use db时, 后文中需要加上db', async () => {
        const sql = `USE gjdb;SELECT * FROM `;
        const cursor = {
            lineNumber: 1,
            column: sql.length + 1,
        };
        const completeItems = await completer.completionsFor(sql, cursor);
        const tables = await getTableNamesByDataBase('', 'gjdb');

        expect(getValues(completeItems)).toEqual(
            expect.arrayContaining(getNames(tables)),
        );
    });

    it('#33.2: use db时, 后文中需要加上db', async () => {
        const sql = `USE gjdb; SELECT * FROM tb1 where `;
        const cursor = {
            lineNumber: 1,
            column: sql.length + 1,
        };
        const completeItems = await completer.completionsFor(sql, cursor);
        const columns = await getColumnsByTable('tb1', '', 'gjdb');

        expect(getValues(completeItems)).toEqual(
            expect.arrayContaining(getNames(columns)),
        );
    });

    it('#33.3: 有多条use db时, 取离光标最近的那个db', async () => {
        const sql = `USE wbdb; USE gjdb; SELECT * FROM tb1 where `;
        const cursor = {
            lineNumber: 1,
            column: sql.length + 1,
        };
        const completeItems = await completer.completionsFor(sql, cursor);
        const columns = await getColumnsByTable('tb1', '', 'gjdb');

        expect(getValues(completeItems)).toEqual(
            expect.arrayContaining(getNames(columns)),
        );
    });
});
