import { defineConfig } from 'tsup'

export default defineConfig({
    entry: ['src/main.ts'],
    outDir: 'dist',
    splitting: false,
    sourcemap: true,
    clean: true,
    minify: true,
    format: ['cjs', 'esm'],
    target: 'node20',
    banner: {
        js: '#!/usr/bin/env node',
    },
})