import js from '@eslint/js';
import unicorn from 'eslint-plugin-unicorn';
import globals from 'globals';

export default [
  {
    ignores: ['coverage/**', 'badges/**', 'node_modules/**'],
  },
  js.configs.recommended,
  {
    plugins: {
      unicorn,
    },
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: 'module',
      globals: {
        ...globals.node,
        ...globals.jest,
      },
    },
    rules: {
      'max-len': [2, {
        'code': 200, 'tabWidth': 2, 'ignoreComments': true, 'ignoreUrls': true
      }],
      'indent': [
        'error',
        2,
        { 'SwitchCase': 1, 'ignoredNodes': ['TemplateLiteral *'] }
      ],
      'operator-linebreak': ['error', 'after'],
      'linebreak-style': [
        'error',
        'unix'
      ],
      'quotes': [
        'error',
        'single'
      ],
      'semi': [
        'error',
        'always'
      ],
      'require-atomic-updates': 'off',
      'no-unused-vars': ['error', {
        'varsIgnorePattern': '_',
        'argsIgnorePattern': '_'
      }],
      'no-use-before-define': [
        'error',
        { 'functions': false, 'classes': false, 'variables': false }
      ],
      'no-multi-spaces': ['error'],
      'array-callback-return': ['error'],
      'block-scoped-var': ['error'],
      'curly': ['error'],
      'no-throw-literal': ['error'],
      'no-useless-catch': ['error'],
      'guard-for-in': ['error'],
      'no-extend-native': ['error'],

      // node js
      'handle-callback-err': ['error'],
      'global-require': ['error'],
      'callback-return': ['error'],
      'no-buffer-constructor': ['error'],
      'no-new-require': ['error'],

      'eqeqeq': ['error', 'always'],
      'no-extra-boolean-cast': ['off'],
      'no-console': ['off'],
      'no-useless-escape': ['off'],

      // plugins
      'unicorn/throw-new-error': 'error',
    },
  },
];
