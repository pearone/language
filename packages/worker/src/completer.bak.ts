import {wrap} from 'comlink';
import {proxy} from 'comlink';
import {GetSuggestionsParams, LanguageId} from './interface';
import {CompletionsItems, Cursor} from '@dpdfe/language-parser';

const completer = async (
    type: LanguageId,
    getSuggestions: GetSuggestionsParams,
) => {
    const getWorkerUrl = (type: LanguageId) => {
        const worker_url: Record<LanguageId, string> = {
            [LanguageId.hive]:
                'https://microfe.58.com/html-entry/XINGHUO_hive-worker.js',
            [LanguageId.spark]:
                'https://microfe.58.com/html-entry/XINGHUO_hive-worker.js',
            [LanguageId.mysql]:
                'https://microfe.58.com/html-entry/XINGHUO_mysql-worker.js',
            [LanguageId.starrocks]:
                'https://microfe.58.com/html-entry/XINGHUO_mysql-worker.js',
            [LanguageId.clickhouse]:
                'https://microfe.58.com/html-entry/XINGHUO_mysql-worker.js',
        };
        return worker_url[type];
    };

    // 创建 Blob 对象
    const blob = new Blob([`importScripts("${getWorkerUrl(type)}");`], {
        type: 'application/javascript',
    });

    // 创建 Blob URL
    const blobUrl = URL.createObjectURL(blob);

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
    }>(new Worker(new URL(blobUrl, import.meta.url)));

    await completer.init(proxy(getSuggestions));

    return completer;
};

export default completer;
