import type { LinkingOptions } from '@react-navigation/native';

import type { RootTabParamList } from './types';

// Try: xcrun simctl openurl booted duostarter://inbox/7
export const linking: LinkingOptions<RootTabParamList> = {
  prefixes: ['duostarter://'],
  config: {
    screens: {
      InboxTab: {
        initialRouteName: 'InboxList',
        screens: {
          InboxList: 'inbox',
          InboxDetail: 'inbox/:id',
        },
      },
      ProductsTab: { screens: { Products: 'products' } },
      SettingsTab: {
        screens: { Settings: 'settings', OrientationLock: 'settings/lock' },
      },
    },
  },
};
