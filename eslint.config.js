import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    rules: {
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
    },
  },
  {
    // 分层约束：reconciler 是纯逻辑层，不得直接依赖宿主环境。
    // DOM 操作必须通过 ReactFiberHostConfig 声明的契约交给 renderer 实现。
    files: ['src/lib/reconciler/**/*.js'],
    rules: {
      'no-restricted-globals': [
        'error',
        { name: 'document', message: 'reconciler 不得直接访问 document，请通过 hostConfig 委托给 renderer。' },
      ],
      // 用 AST 选择器而非 no-restricted-properties：
      // 后者会把 hostConfig.appendChild(...) 这类合法调用也一起拦下。
      'no-restricted-syntax': [
        'error',
        {
          selector:
            "MemberExpression[property.name=/^(appendChild|removeChild|insertBefore|replaceChild|textContent|addEventListener|removeEventListener|setAttribute|removeAttribute)$/]:not([object.name='hostConfig'])",
          message:
            'reconciler 不得直接操作 DOM，请通过 hostConfig（见 ReactFiberHostConfig.js）委托给 renderer。',
        },
        {
          selector: "CallExpression[callee.object.name='document']",
          message: 'reconciler 不得直接调用 document API，请通过 hostConfig 委托给 renderer。',
        },
      ],
    },
  },
])
