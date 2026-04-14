import {
    CompletionsItems,
    Cursor,
    CursorSQL,
    CursorToken,
    MetaInfo,
} from '@dpdfe/language-parser';
import {proxy, wrap} from 'comlink';
import {Environment, GetSuggestionsParams, LanguageId} from './interface';

const completer = async (
    type: LanguageId,
    getSuggestions: GetSuggestionsParams,
    environment = Environment.production,
) => {
    /** worker url */
    const getWorkerUrl = (type: LanguageId) => {
        switch (type) {
            case LanguageId.hive:
            case LanguageId.spark:
                switch (environment) {
                    case Environment.production:
                        return 'https://microfe.58.com/html-entry/XINGHUO_online_hive-worker.js';
                    case Environment.gray:
                        return 'https://microfe.58.com/html-entry/XINGHUO_gray_hive-worker.js';
                    case Environment.test:
                        return 'https://microfe.58.com/html-entry/XINGHUO_test_hive-worker.js';
                    default:
                        return 'http://localhost:33333/workers/hive-worker.js';
                }
            case LanguageId.mysql:
            case LanguageId.starrocks:
            case LanguageId.clickhouse:
            default:
                switch (environment) {
                    case Environment.production:
                        return 'https://microfe.58.com/html-entry/XINGHUO_online_mysql-worker.js';
                    case Environment.gray:
                        return 'https://microfe.58.com/html-entry/XINGHUO_gray_mysql-worker.js';
                    case Environment.test:
                        return 'https://microfe.58.com/html-entry/XINGHUO_test_mysql-worker.js';
                    default:
                        return 'http://localhost:33333/workers/mysql-worker.js';
                }
        }
    };

    const js = `importScripts(${JSON.stringify(
        new URL(getWorkerUrl(type), import.meta.url),
    )})`;
    const blob = new Blob([js], {type: 'application/javascript'});

    /** create worker */
    const workerTool = (options?: {name: string}) => {
        const objURL = URL.createObjectURL(blob);
        const worker = new Worker(objURL, {
            name: options?.name,
        });
        worker.addEventListener('error', (e) => {
            URL.revokeObjectURL(objURL);
        });
        return worker;
    };

    const completer = wrap<{
        /**
         * -
         */
        init(getSuggestions: GetSuggestionsParams): Promise<void>;
        /**
         * -
         */
        completionsFor: (
            code: string,
            cursor: Cursor,
        ) => Promise<CompletionsItems[]>;

        /**
         *
         */
        genMetaInfo(sql: string, cursor: Cursor): Promise<MetaInfo[]>;

        /**
         *
         */
        genCursorToken(sql: string, cursor: Cursor): Promise<CursorToken>;

        /**
         *
         */
        genCursorSQL(
            sql: string,
            cursor: Cursor,
            replace: string,
        ): Promise<CursorSQL>;
    }>(workerTool());

    await completer.init(proxy(getSuggestions));

    return completer;
};

export default completer;
