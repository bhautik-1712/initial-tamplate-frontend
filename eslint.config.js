import react from 'react'
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'

export default tseslint.config(
  { ignores: ['dist'] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['src/**/*.{js,jsx,ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },  
    settings: {
      react: {
        version: "detect",
      },
    },
    plugins: {
      'react': react,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      // React hooks rules
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
      "no-lonely-if": "error",
      "object-curly-newline": ["error", { "consistent": true }],
      "object-shorthand": ["error", "always"],
      // Style and formatting rules
      'semi': ['error', 'always'], // Enforce semicolons
      'quotes': ['error', 'double'], // Enforce double quotes
      'object-curly-spacing': ['error', 'always'], // Enforce spacing inside object literals
      'indent': ['error', 2], // Enforce 2 spaces for indentation
      'no-multiple-empty-lines': ['error', { max: 1 }], // No more than 1 empty line
      'eol-last': ['error', 'always'], // Ensure newline at end of file
      'comma-dangle': ['error', 'always-multiline'], // Enforce trailing commas in multiline objects/arrays
      'arrow-spacing': ['error', { before: true, after: true }], // Enforce spacing around arrow functions

      // React-specific rules
      'react/prop-types': 'off', // Disable prop-types as it's unnecessary in TypeScript
      'react/react-in-jsx-scope': 'off', // Not needed with React 17+

      // Best practices
      'no-unused-vars': ['error', { args: 'none', ignoreRestSiblings: true }], // Disallow unused variables
      'eqeqeq': ['error', 'always'], // Enforce strict equality
      'no-console': 'warn', // Warn about console.log usage
      'no-debugger': 'error', // Disallow debugger statements
       // Enforce consistent formatting for blocks
    'brace-style': ['error', '1tbs', { allowSingleLine: true }],

    // Require proper spacing in if-else statements
    'keyword-spacing': ['error', { before: true, after: true }],

    // Enforce consistent indentation
    'indent': ['error', 2, { SwitchCase: 1 }],

    // Require parentheses for multiline ternary expressions
    'multiline-ternary': ['error', 'always-multiline'],

     // Disallow unnecessary whitespace
     'no-multi-spaces': 'error', // Prevent multiple spaces in code
     'no-trailing-spaces': 'error', // Disallow trailing spaces at the end of lines
     'space-in-parens': ['error', 'never'], // Disallow spaces inside parentheses
     'array-bracket-spacing': ['error', 'never'], // Disallow spaces inside array brackets
     'object-curly-spacing': ['error', 'always'], // Enforce consistent spacing inside object braces
     'block-spacing': ['error', 'always'], // Enforce spaces inside single-line blocks
     'key-spacing': ['error', { beforeColon: false, afterColon: true }], // Consistent spacing in object literal keys
     'comma-spacing': ['error', { before: false, after: true }], // Enforce space after commas
     'arrow-spacing': ['error', { before: true, after: true }], // Require space before/after arrow functions
     'semi-spacing': ['error', { before: false, after: true }], // Space after semicolons
     'template-curly-spacing': ['error', 'never'], // Disallow spaces inside template literal curly braces
     'indent': ['error', 2], // Ensure consistent indentation
 
    },
  },
);

