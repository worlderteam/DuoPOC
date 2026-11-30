const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const { withUnistylesConfig } = require('react-native-unistyles/metro');

/**
 * Metro configuration
 * https://reactnative.dev/docs/metro
 *
 * Unistyles 3.8+ hooks in through Metro; the old Babel plugin is deprecated.
 *
 * @type {import('@react-native/metro-config').MetroConfig}
 */
const config = {};

module.exports = withUnistylesConfig(
  mergeConfig(getDefaultConfig(__dirname), config),
);
