// @ts-check
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import prettier from 'eslint-config-prettier/flat';
import tseslint from 'typescript-eslint';

export default defineConfig([
  globalIgnores([
    '.next/',
    'studio/dist/',
    'studio/.sanity/',
    'next-env.d.ts',
    'design/',
    '**/*.{js,mjs,cjs}',
  ]),
  ...nextVitals,
  ...tseslint.configs.strictTypeChecked,
  ...tseslint.configs.stylisticTypeChecked,
  prettier,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      semi: 'warn',
      quotes: ['error', 'single', { allowTemplateLiterals: true }],
      'max-len': [
        'error',
        {
          code: 80,
          ignoreUrls: true,
          ignoreStrings: true,
          ignoreTemplateLiterals: true,
        },
      ],
      'id-length': [
        'error',
        { min: 3, properties: 'never', exceptions: ['_', 'id', 'as', 'cn'] },
      ],
    },
  },
]);
