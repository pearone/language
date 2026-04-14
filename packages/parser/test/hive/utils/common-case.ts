import {HiveSQLCompleter} from '../../../src/index';

export const db_list = [
    {name: 'db1', info: {}},
    {name: 'db2', info: {}},
    {name: 'db3', info: {}},
];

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

export const table_names = tables.map((table) => table.name);

export async function getLabels(
    sql: string,
    cursor: {lineNumber: number; column: number},
) {
    const completions_items = await completer.completionsFor(sql, cursor);
    completions_items.sort((a, b) => a.sortText.localeCompare(b.sortText));
    const completion_labels = completions_items.map((item) => item.label);

    // console.log(completion_labels, 'completion_labels');
    return completion_labels;
}

export function getColumnNames(table_name: 'T1' | 'T2' | 'T3') {
    const column_names = [...columns[table_name].map((item) => item.name)];
    return column_names;
}

export const getTableNamesByDataBase = async (prefix: string, db: string) => {
    return Promise.resolve(tables);
};

export const getColumnsByTable = async (table_name: string, db?: string) => {
    return Promise.resolve(columns[table_name.toUpperCase()] ?? []);
};

export const getDataBaseByPrefix = async (db_name: string) => {
    const res = db_list.map((db) => ({
        ...db,
        name: db_name ? db_name + '_' + db.name : db.name,
    }));
    return Promise.resolve(res);
};

// 普通的
export const completer = new HiveSQLCompleter({
    getTableNamesByDataBase,
    getColumnsByTable,
    getDataBaseByPrefix,
});
