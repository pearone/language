/// <reference types="vitest" />
import {defineConfig} from 'vitest/config';
import * as path from 'path';

export default defineConfig({
    resolve: {
        alias: {
            '@': path.resolve(__dirname, 'src'),
        },
    },
    build: {
        target: 'esnext',
        // 必须压缩，不压缩探查发布后会报错
        // minify: false,
        sourcemap: false,
        cssCodeSplit: false,
        emptyOutDir: false,
        outDir: path.resolve(__dirname, 'dist'),
        lib: {
            entry: path.resolve(__dirname, 'src/index.ts'),
            name: 'index',
            fileName: (format) => `index.${format}.js`,
        },
    },
    test: {
        // ...
    },
});
