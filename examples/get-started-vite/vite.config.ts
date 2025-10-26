// SPDX-License-Identifier: MIT
// Copyright contributors to the kepler.gl project

import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react';
import wasm from 'vite-plugin-wasm';
import {resolve} from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [wasm(), react()],
  server: {
    port: 8081,
    open: true
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html')
      }
    },
    target: 'esnext',
    commonjsOptions: {
      include: [/node_modules/],
      transformMixedEsModules: true
    }
  },
  define: {
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'production'),
    'process.env.MapboxAccessToken': JSON.stringify(process.env.MapboxAccessToken || ''),
    'process.env.DropboxClientId': JSON.stringify(process.env.DropboxClientId || ''),
    'process.env.MapboxExportToken': JSON.stringify(process.env.MapboxExportToken || ''),
    'process.env.CartoClientId': JSON.stringify(process.env.CartoClientId || ''),
    'process.env.FoursquareClientId': JSON.stringify(process.env.FoursquareClientId || ''),
    'process.env.FoursquareDomain': JSON.stringify(process.env.FoursquareDomain || ''),
    'process.env.FoursquareAPIURL': JSON.stringify(process.env.FoursquareAPIURL || ''),
    'process.env.FoursquareUserMapsURL': JSON.stringify(process.env.FoursquareUserMapsURL || ''),
    'process.env.OpenAIToken': JSON.stringify(process.env.OpenAIToken || ''),
    'process.env.NODE_DEBUG': JSON.stringify(false)
  },
  resolve: {
    dedupe: ['styled-components'],
    alias: {
      '@': resolve(__dirname, './src')
    }
  },
  optimizeDeps: {
    exclude: ['parquet-wasm', '@loaders.gl/parquet', 'apache-arrow'],
    include: [
      'buffer',
      'react',
      'react-dom',
      'react-redux',
      'redux',
      'styled-components',
      '@mohiitsinghparihar/kepler-components',
      '@mohiitsinghparihar/kepler-reducers',
      '@mohiitsinghparihar/kepler-actions',
      '@mohiitsinghparihar/kepler-constants',
      '@mohiitsinghparihar/kepler-utils',
      '@mohiitsinghparihar/kepler-schemas',
      '@mohiitsinghparihar/kepler-table',
      '@mohiitsinghparihar/kepler-layers',
      '@mohiitsinghparihar/kepler-deckgl-layers',
      '@mohiitsinghparihar/kepler-effects',
      '@mohiitsinghparihar/kepler-styles',
      '@mohiitsinghparihar/kepler-tasks',
      '@deck.gl/core',
      '@deck.gl/layers',
      '@deck.gl/aggregation-layers',
      '@deck.gl/geo-layers',
      '@deck.gl/mesh-layers',
      '@deck.gl/extensions',
      '@luma.gl/core',
      '@luma.gl/engine',
      '@luma.gl/gltools',
      '@luma.gl/shadertools',
      '@luma.gl/webgl',
      '@loaders.gl/core',
      '@loaders.gl/gltf',
      '@loaders.gl/images',
      '@loaders.gl/parquet',
      '@math.gl/core',
      '@math.gl/web-mercator',
      'gl-matrix',
      'lodash.uniq'
    ],
    esbuildOptions: {
      target: 'es2020'
    }
  }
});
