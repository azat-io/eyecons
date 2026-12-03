import type { Config } from 'stylelint'

module.exports = {
  ignoreFiles: ['coverage/**/*', 'server/**/*', 'dist/**/*', 'docs/dist/**/*'],
  extends: '@azat-io/stylelint-config',
} satisfies Config
