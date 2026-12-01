import vitest from '@vitest/eslint-plugin'
import vuetify from 'eslint-plugin-vuetify'
import withNuxt from './.nuxt/eslint.config.mjs'

export default withNuxt(
  ...vuetify.configs['flat/recommended-v4'],
  {
    files: ['test/**'],
    ...vitest.configs.recommended,
  },
  {
    rules: {
      'vue/multi-word-component-names': 'off',
    },
  },
)
