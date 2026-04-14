import * as monaco from "monaco-editor-core";
import Uri = monaco.Uri;
import { LanguageServiceDefaults } from "./register";

export class WorkerManager<T extends object> {
    /** 配置 */
    private _defaults: LanguageServiceDefaults;
    /** worker */
    private _worker?: monaco.editor.MonacoWebWorker<T> | null;
    /** client */
    private _client?: Promise<T>;

    constructor(_defaults: LanguageServiceDefaults) {
        this._defaults = _defaults;
        this._worker = null;
    }

    private getClientProxy(): Promise<T> {
        if (!this._client) {
            this._worker = monaco.editor.createWebWorker<T>({
                moduleId: this._defaults.languageId,
                label: this._defaults.languageId,
                createData: {
                    ...this._defaults,
                },
            });

            this._client = <Promise<T>>this._worker.getProxy();
        }
        return this._client;
    }

    async getLanguageServiceWorker(...resources: Uri[]) {
        const client = await this.getClientProxy();
        await this._worker?.withSyncedResources(resources);
        return client;
    }
}
