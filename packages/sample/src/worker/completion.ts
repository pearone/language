import * as monaco from 'monaco-editor-core';

import {AutocompleteOptionType} from '@dpdfe/language-parser';
import {BaseSQLWorker} from './workers';

export async function provideInlineCompletions<T>(
    model: monaco.editor.ITextModel,
    worker: (...uris: monaco.Uri[]) => Promise<T>,
    position: monaco.Position,
): Promise<{suggestions: monaco.languages.InlineCompletion[]}> {
    const code = model.getValue();

    const workerProxy = await worker(model.uri);
    const items = await (workerProxy as BaseSQLWorker).genMetaInfo(
        code,
        position,
    );
    const token = await (workerProxy as BaseSQLWorker).genCursorToken(
        code,
        position,
    );

    const sql = await (workerProxy as BaseSQLWorker).genCursorSQL(
        code,
        position,
        '[cursor]',
    );
    // console.log('genMetaInfo', items, token, sql);

    return {suggestions: []};
}

export async function provideCompletionItems<T>(
    model: monaco.editor.ITextModel,
    worker: (...uris: monaco.Uri[]) => Promise<T>,
    position: monaco.Position,
): Promise<{suggestions: monaco.languages.CompletionItem[]}> {
    const code = model.getValue();

    const workerProxy = await worker(model.uri);

    const items = await (workerProxy as BaseSQLWorker).completionsFor(
        code,
        position,
    );

    const word = model.getWordUntilPosition(position);
    const range: monaco.IRange = {
        startLineNumber: position.lineNumber,
        endLineNumber: position.lineNumber,
        startColumn: word.startColumn,
        endColumn: word.endColumn,
    };

    const typeLut = {
        [AutocompleteOptionType.KEYWORD]:
            monaco.languages.CompletionItemKind.Text,
        [AutocompleteOptionType.TABLE]:
            monaco.languages.CompletionItemKind.Variable,
        [AutocompleteOptionType.COLUMN]:
            monaco.languages.CompletionItemKind.Variable,
    };
    return {
        suggestions: items.map((item) => {
            return {
                label: item.label,
                kind: typeLut[item.kind],
                insertText: item.insertText,
                sortText: item.sortText,
                range: range,
            };
        }),
    };
}

export async function provideHoverItems<T>(
    model: monaco.editor.ITextModel,
    worker: (...uris: monaco.Uri[]) => Promise<T>,
    position: monaco.Position,
) {
    // console.log('provideHoverItems');
    const code = model.getValue();

    const workerProxy = await worker(model.uri);

    const items = await (workerProxy as BaseSQLWorker).genEntityByCursor(
        code,
        position,
    );
    console.log(items);
    return items;
}

export async function genSubQueryByCursor<T>(
    model: monaco.editor.ITextModel,
    worker: (...uris: monaco.Uri[]) => Promise<T>,
    position: monaco.Position,
) {
    console.log('genSubQueryItems');
    const code = model.getValue();

    const workerProxy = await worker(model.uri);

    const items = await (workerProxy as BaseSQLWorker).genSubQueryByCursor(
        code,
        position,
    );
    console.log(items);
    return items;
}
