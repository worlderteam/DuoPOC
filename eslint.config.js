const reactNative = require('@react-native/eslint-config/flat');
const duo = require('@worlder/duo/eslint');

module.exports = [
  {
    // Root .js files are tool configs; the RN flow rule does not support them on ESLint 9.
    ignores: ['node_modules/', 'ios/', 'android/', 'coverage/', '*.js', '.*.js'],
  },
  ...reactNative,
  duo.recommended,
];
