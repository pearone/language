import path from 'path';
import {defineConfig} from 'vite';

const config = defineConfig({
    define: {
        'process.env': {},
    },
    build: {
        lib: {
            entry: path.resolve(__dirname, '../mysql.worker.ts'),
            name: 'mysql',
            fileName: (format) => `workers/mysql-worker.js`,
            formats: ['iife'],
        },
        outDir: 'dist',
        emptyOutDir: false,
    },
});

export default config;
