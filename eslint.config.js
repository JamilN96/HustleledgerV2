const sharedGlobals = {
  __DEV__: 'readonly',
  JSX: 'readonly',
  console: 'readonly',
  fetch: 'readonly',
  requestAnimationFrame: 'readonly',
  require: 'readonly',
  setTimeout: 'readonly',
  clearTimeout: 'readonly',
};

export default [
  {
    ignores: ['node_modules/**', 'android/**', 'vendor/**'],
  },
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: 'module',
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
      globals: sharedGlobals,
    },
    rules: {
      'no-undef': 'error',
      'no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^[A-Z_]' }],
      'no-unreachable': 'error',
      'no-console': 'off',
    },
  },
  {
    files: ['**/*.cjs', '**/*.mjs', 'scripts/**/*.js', '.eslintrc.js', 'babel.config.js'],
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: 'script',
      globals: {
        ...sharedGlobals,
        module: 'writable',
        process: 'readonly',
        __dirname: 'readonly',
      },
    },
  },
  {
    files: ['testing/**/*.mjs'],
    languageOptions: {
      ecmaVersion: 2023,
      sourceType: 'module',
      globals: {
        URL: 'readonly',
      },
    },
  },
];
