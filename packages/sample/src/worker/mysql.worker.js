import {initialize} from 'monaco-editor-core/esm/vs/editor/editor.worker';
import {MySQLWorker} from './workers';

self.onmessage = () => {
    initialize((ctx, createData) => {
        console.log('mysql initialize');
        return new MySQLWorker(ctx, createData);
    });
};
