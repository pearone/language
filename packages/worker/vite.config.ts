import * as path from 'path';
import {defineConfig} from 'vite';

export default defineConfig({
    resolve: {
        alias: {
            '@': path.resolve(__dirname, 'src'),
        },
    },

    preview: {
        port: 33333,
    },
    build: {
        target: 'esnext',
        sourcemap: false,
        cssCodeSplit: false,
        emptyOutDir: false,
        outDir: path.resolve(__dirname, 'dist'),
        lib: {
            entry: path.resolve(__dirname, 'src/index.ts'),
            name: 'index',
            fileName: (format) => `index.${format}.js`,
        },
        rollupOptions: {
            output: {name: 'index', exports: 'named'},
        },
    },
});
