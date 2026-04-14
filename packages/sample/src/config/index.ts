import {HiveSQLWorker, MySQLWorker} from '../worker/workers';
import {hive_conf, hive_language} from './language/hive';

export enum Language {
    HiveSql = 'hivesql',
    MySQL = 'mysql',
}

/** 配置 */
export const LanguageConfigs = {
    [Language.HiveSql]: {
        name: Language.HiveSql,
        conf: hive_conf,
        language: hive_language,
    },
    [Language.MySQL]: {
        name: Language.MySQL,
        conf: hive_conf,
        language: hive_language,
    },
};

/** worker映射 */
export const LanguageWorkerMapping = {
    [Language.HiveSql]: HiveSQLWorker,
    [Language.MySQL]: MySQLWorker,
};
