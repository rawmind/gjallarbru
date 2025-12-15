const globals = require('globals');
const js = require('@eslint/js');
const stylistic = require('@stylistic/eslint-plugin');
const IDENT = 2;

const SETTING = {
  languageOptions: {
    ecmaVersion: 'latest',
    sourceType: 'commonjs',
    globals: {
      ...globals.node,
      ...globals.jest,
      ...globals.jasmine,
      Atomics: 'readonly',
      SharedArrayBuffer: 'readonly'
    }
  },
  plugins: {
    'stylistic': stylistic,
  },
};
const BASE_RULES = {
  semi: 'warn',
  quotes: ['warn', 'single'],
  'id-length': ['error', { min: 2, exceptions: ['i', 'j', '_', 'e'] }],
  'no-useless-constructor': 'error',
  'no-sequences': 'error',
  'no-nested-ternary': 'error',
  'no-magic-numbers': ['error', { ignore: [-1, 0, 1, 201] }],
  'no-labels': 'error',
  'no-else-return': 'error',
  'no-constructor-return': 'error',
  'no-console': 'error',
  'no-debugger': 'error',
  'no-var': 'error',
  'no-self-compare': 'error',
  'no-useless-escape': 'error',
  'no-throw-literal': 'error',
  'no-shadow': 'error',
  'no-undef-init': 'error',
  'no-unused-vars':
    [
      'warn',
      {
        'varsIgnorePattern': '^_',
        'args': 'after-used',
        'argsIgnorePattern': '^_'
      }
    ],
  'prefer-promise-reject-errors': 'error',
  'prefer-object-spread': 'warn',
  'prefer-arrow-callback': 'warn',
  'prefer-const': 'warn',
  'prefer-template': 'warn',
  'prefer-object-has-own': 'error',
  'require-await': 'warn',
  'curly': ['warn', 'all'],
  'eqeqeq': ['warn', 'always'],
  'radix': 'warn',
  'new-cap': ['warn', { 'capIsNewExceptions': ['express.Router'] }],
  // style rules
  'indent': ['warn', IDENT],
  'brace-style': ['warn', '1tbs', { allowSingleLine: true }],
  'no-tabs': ['warn', { allowIndentationTabs: false }],
  'no-trailing-spaces': ['warn', { skipBlankLines: false, ignoreComments: false }],
  'no-whitespace-before-property': 'error',
  'object-curly-spacing': ['warn', 'always'],
  'array-bracket-spacing': ['warn', 'never'],
  'comma-spacing': ['warn', { before: false, after: true }],
  'key-spacing': ['warn', { beforeColon: false, afterColon: true }],
  'no-restricted-syntax': [
    'error',
    {
      selector: 'BinaryExpression[operator=/^[!=]/]:has(Literal[raw=/^"|\'/]):not(BinaryExpression[left.operator="typeof"])',
      message: 'String literals are not allowed in expressions. Use a constant instead.'
    }
  ]
};

const TEST_RULES = {
  ...BASE_RULES,
  'no-magic-numbers': 'off',
  'no-restricted-syntax': 'off',
};

module.exports = [
  js.configs.recommended,
  {
    ...SETTING,
    rules: BASE_RULES,
  },
  {
    ...SETTING,
    files: ['__tests__/**/*.js', '__fixtures__/**/*.js'],
    rules: TEST_RULES,
  },
];
