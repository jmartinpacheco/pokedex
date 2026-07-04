// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const prettierConfig = require('eslint-config-prettier');

module.exports = defineConfig([
    expoConfig,
    prettierConfig,
    {
        rules: {
            // axios expone `create` como default y named export a la vez; falso positivo habitual de este plugin.
            'import/no-named-as-default-member': 'off',
        },
    },
    {
        ignores: ['dist/*'],
    },
]);
