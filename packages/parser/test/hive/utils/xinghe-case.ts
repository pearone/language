import {LanguageType, HiveSQLCompleter} from '../../../src/index';
import {
    getTableNamesByDataBase,
    getColumnsByTable,
    getDataBaseByPrefix,
} from '../../../../sample/src/worker/utils';

export const completer = new HiveSQLCompleter({
    getTableNamesByDataBase,
    getColumnsByTable,
    getDataBaseByPrefix,
});

export const getNames = (params: {name: string; info: {}}[]) => {
    return params.map((item) => item.name);
};
export const getValues = (params: {label: string}[]) => {
    return params.map((item) => item.label);
};

export {getTableNamesByDataBase, getColumnsByTable, getDataBaseByPrefix};
