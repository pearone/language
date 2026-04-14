/** 这个monaco 需要使用接入方的实例，在实例对象上增加属性方法 */
import * as monaco from 'monaco-editor';
import {
    type Language,
    LanguageConfigs,
    LanguageWorkerMapping,
} from '../config/index';
import {
    genSubQueryByCursor,
    provideCompletionItems,
    provideHoverItems,
    provideInlineCompletions,
} from './completion';
import {HOVER_TOTLE_LUT} from './constant';
import {WorkerManager} from './manager';

/** 初始化数据 */
export interface LanguageServiceDefaults {
    languageId: Language;
}

/** 注册monaco编辑器 */
function registerLanguage({languageId}: LanguageServiceDefaults) {
    const _disposables: Set<monaco.IDisposable> = new Set<monaco.IDisposable>();

    /** 语言配置 */
    const {conf, language} = LanguageConfigs[languageId];

    monaco.languages.register({id: languageId});

    const workerType = LanguageWorkerMapping[languageId];

    const client = new WorkerManager<typeof workerType>({
        languageId,
    });

    const worker = (...uris: monaco.Uri[]) => {
        return client.getLanguageServiceWorker(...uris);
    };

    // 语法高亮
    _disposables.add(
        monaco.languages.setMonarchTokensProvider(languageId, language),
    );

    // 操作符号
    _disposables.add(
        monaco.languages.setLanguageConfiguration(languageId, conf),
    );

    _disposables.add(
        monaco.languages.registerInlineCompletionsProvider(languageId, {
            /**
             * provideInlineCompletions
             *
             * @param model -
             * @param position -
             */
            provideInlineCompletions: async (model, position) => {
                const {suggestions} = await provideInlineCompletions(
                    model,
                    worker,
                    position,
                );
                return {items: suggestions};
            },
            /**
             * freeInlineCompletions
             */
            freeInlineCompletions: () => {
                console.log('freeInlineCompletions');
            },
        }),
    );

    // 自动补全
    _disposables.add(
        monaco.languages.registerCompletionItemProvider(languageId, {
            triggerCharacters: ['.', ' ', '', '(', '{', '_'],
            provideCompletionItems: (model, position) => {
                return provideCompletionItems(model, worker, position);
            },
        }),
    );

    // hover提示
    _disposables.add(
        monaco.languages.registerHoverProvider(languageId, {
            /**
             * provideHover
             *
             * @param model -
             * @param position -
             * @param token -
             */
            provideHover: (model, position, token) =>
                new Promise((resolve, reject) => {
                    const content: string = model.getValue();
                    provideHoverItems(model, worker, position).then((res) => {
                        // console.log('provideHover', res);
                        resolve({
                            contents: [
                                {value: `**${HOVER_TOTLE_LUT[res.type]}**`},
                                {
                                    value: ``,
                                },
                            ],
                        });
                    });
                }),
        }),
    );

    monaco.editor.getEditors().forEach((editor) => {
        editor.onDidChangeCursorPosition((e) => {
            const model = editor?.getModel();
            const offset = model?.getOffsetAt(e.position);
            genSubQueryByCursor(model!, worker, e.position).then((res) => {
                console.log('genSubQueryByCursor', res);
                const text = res.map((item) => {
                    return model
                        ?.getValue()
                        .slice(item.start_offset, item.end_offset + 1);
                });
                console.log('text', text);
            });
        });
    });
    // 格式化
    // _disposables.add(
    //     monaco.languages.registerDocumentFormattingEditProvider(
    //         languageId,
    //         new FormattingProvider(worker)
    //     )
    // );

    // 错误提示
    // const onModelAdd = (model: monaco.editor.IModel): void => {
    //     async function validate(resource: monaco.Uri) {
    //         const workerProxy = await worker(resource);
    //         const errorMarkers = await (workerProxy as any).doValidation();

    //         const model = monaco.editor.getModel(resource);
    //         if (model) {
    //             monaco.editor.setModelMarkers(
    //                 model,
    //                 languageId,
    //                 errorMarkers.map((error: ParserError) => {
    //                     return {
    //                         ...error,
    //                         severity: monaco.MarkerSeverity.Error,
    //                     };
    //                 })
    //             );
    //         }
    //     }

    //     let handle: any;
    //     model.onDidChangeContent(() => {
    //         clearTimeout(handle);
    //         handle = setTimeout(() => validate(model.uri), 500);
    //     });

    //     validate(model.uri);
    // };

    // _disposables.add(monaco.editor.onDidCreateModel(onModelAdd));
    // monaco.editor.getModels().forEach(onModelAdd);

    const dispose = () => {
        _disposables.forEach((d) => d && d.dispose());
        _disposables.clear();
    };
    return dispose;
}

export {registerLanguage};
