import * as monaco from 'monaco-editor';

import {useEffect, useRef, useState} from 'react';
import {Language} from './config';
import {registerLanguage} from './worker/register';

self.MonacoEnvironment = {
    getWorker: function (workerId: string, label: Language) {
        console.log(workerId, label, 'label');
        if (label == 'mysql') {
            return new Worker(
                new URL('./worker/mysql.worker.js', import.meta.url),
                {
                    type: 'module',
                },
            );
        } else {
            return new Worker(
                new URL('./worker/hive.worker.js', import.meta.url),
                {
                    type: 'module',
                },
            );
        }
    },
};

function App() {
    const editor_ref = useRef<HTMLDivElement>(null);
    const langDisposeHandler = useRef<ReturnType<
        typeof registerLanguage
    > | null>();

    const [curr_language, setCurrLanguage] = useState<Language>(
        (localStorage.getItem('language') ?? Language.HiveSql) as Language,
    );

    const modelDisposeHandler = () => {
        monaco.editor.getModels().forEach((model) => model.dispose());
    };

    useEffect(() => {
        let editor: monaco.editor.IStandaloneCodeEditor | null = null;
        if (editor_ref.current) {
            const sql =
                'SELECT dw_m_log_pv_format. FROM gjdb.dw_m_log_pv_format INNER JOIN wbdb.dm_wmda_log_ev t2 on t1.user_type = t2.path';
            editor = monaco.editor.create(editor_ref.current, {
                value: localStorage.getItem('sql') ?? sql,
                language: curr_language,
                theme: 'vs-dark',
                minimap: {enabled: false},
            });

            // 输入时把内容保存到localStorage
            editor.onDidChangeModelContent(() => {
                localStorage.setItem('sql', editor?.getValue() ?? '');
            });

            editor.onDidChangeCursorPosition((e) => {
                const model = editor?.getModel();
                const offset = model?.getOffsetAt(e.position);
                console.log(e, e.position, offset);
            });

            langDisposeHandler.current = registerLanguage({
                languageId: curr_language,
            });
        }
        return () => {
            editor?.dispose();
            langDisposeHandler.current?.();
            modelDisposeHandler();
        };
    }, [curr_language]);

    return (
        <>
            <div style={{marginLeft: 30}}>
                <select
                    value={curr_language}
                    onChange={(e) => {
                        localStorage.setItem('language', e.target.value);
                        setCurrLanguage(e.target.value as Language);

                        // window.location.reload();
                    }}
                >
                    {Object.entries(Language).map(([key, value]) => (
                        <option key={key} value={value}>
                            {key}
                        </option>
                    ))}
                </select>
            </div>

            <div
                id="monaco_editor"
                style={{flex: 1, margin: 30, marginTop: 10, height: 400}}
                ref={editor_ref}
            ></div>
        </>
    );
}

export default App;
