import js from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['dist/', 'node_modules/', 'server/node_modules/'] },
  js.configs.recommended,
  {
    files: ['src/**/*.js'],
    languageOptions: { globals: { ...globals.browser, API_URL: 'readonly' } },
  },
  {
    files: ['server/**/*.js', 'webpack.config.js', '*.mjs'],
    languageOptions: { globals: globals.node },
  },
];
