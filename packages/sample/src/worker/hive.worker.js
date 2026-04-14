import {initialize} from 'monaco-editor-core/esm/vs/editor/editor.worker';
import {HiveSQLWorker} from './workers';

self.onmessage = () => {
    initialize((ctx, createData) => {
        console.log('hive initialize');

        return new HiveSQLWorker(ctx, createData);
    });
};
