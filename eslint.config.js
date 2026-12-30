import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import {
    defineConfigWithVueTs,
    vueTsConfigs,
} from '@vue/eslint-config-typescript'
import prettierConfig from '@vue/eslint-config-prettier'

export default defineConfigWithVueTs(
    { ignores: ['dist/**', '**/shims-*', 'server/**', '**/tracking.ts'] },
    js.configs.recommended,
    pluginVue.configs['flat/recommended'],
    vueTsConfigs.recommended,
    prettierConfig,
    {
        files: ['**/*.{ts,vue}'],
        rules: {
            '@typescript-eslint/no-explicit-any': 'off',
            '@typescript-eslint/ban-ts-comment': 'off',
            'vue/no-v-html': 'off',
            'vue/no-v-text-v-html-on-component': 'off',
        },
    },
    {
        files: ['build/**/*.cjs'],
        languageOptions: {
            sourceType: 'commonjs',
            globals: { console: 'readonly', __dirname: 'readonly' },
        },
        rules: { '@typescript-eslint/no-require-imports': 'off' },
    },
)
