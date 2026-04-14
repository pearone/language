import path from 'path';
import {defineConfig} from 'vite';

const config = defineConfig({
    define: {
        'process.env': {},
    },
    build: {
        lib: {
            entry: path.resolve(__dirname, '../hive.worker.ts'),
            name: 'hive',
            fileName: (format) => `workers/hive-worker.js`,
            formats: ['iife'],
        },
        outDir: 'dist',
        emptyOutDir: false,
    },
});

export default config;
