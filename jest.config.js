module.exports = {
  preset: '@react-native/jest-preset',
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|@react-navigation|@worlder|react-native-unistyles|react-native-nitro-modules)/)',
  ],
};
