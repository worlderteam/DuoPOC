/**
 * @format
 */

// Unistyles config must load before any stylesheet is created.
import './src/styles/unistyles';

import { AppRegistry } from 'react-native';
import App from './src/App';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => App);
