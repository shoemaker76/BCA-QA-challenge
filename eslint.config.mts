import eslintPluginPlaywright from 'eslint-plugin-playwright';
import tsEslintParser from '@typescript-eslint/parser';

export default [
  {
    files: ['**/*.ts'],
    plugins: {
      playwright: eslintPluginPlaywright,
    },
    languageOptions: {
      parser: tsEslintParser,
      parserOptions: {
        project: './tsconfig.json',
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      'playwright/no-conditional-in-test': 'error',
      // Add more rules as needed
    },
  },
];
