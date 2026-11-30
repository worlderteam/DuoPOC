import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createNativeBottomTabNavigator } from '@react-navigation/bottom-tabs/unstable';
import * as React from 'react';

import { createDuoStackNavigator } from '../duo';
import { InboxDetailScreen } from '../screens/inbox/InboxDetailScreen';
import { InboxListScreen } from '../screens/inbox/InboxListScreen';
import { ProductsScreen } from '../screens/products/ProductsScreen';
import { OrientationLockScreen } from '../screens/settings/OrientationLockScreen';
import { SettingsScreen } from '../screens/settings/SettingsScreen';
import type {
  InboxStackParamList,
  ProductsStackParamList,
  RootTabParamList,
  SettingsStackParamList,
} from './types';

// Pane screens only. Full-window screens live in RootNavigator.
const InboxStack = createDuoStackNavigator<InboxStackParamList>();

function InboxNavigator() {
  return (
    <InboxStack.Navigator>
      <InboxStack.Screen name="InboxList" component={InboxListScreen} options={{ title: 'Inbox' }} />
      <InboxStack.Screen name="InboxDetail" component={InboxDetailScreen} options={{ title: 'Message' }} />
    </InboxStack.Navigator>
  );
}

const ProductsStack = createNativeStackNavigator<ProductsStackParamList>();

function ProductsNavigator() {
  return (
    <ProductsStack.Navigator>
      <ProductsStack.Screen name="Products" component={ProductsScreen} />
    </ProductsStack.Navigator>
  );
}

const SettingsStack = createNativeStackNavigator<SettingsStackParamList>();

function SettingsNavigator() {
  return (
    <SettingsStack.Navigator>
      <SettingsStack.Screen name="Settings" component={SettingsScreen} />
      <SettingsStack.Screen
        name="OrientationLock"
        component={OrientationLockScreen}
        options={{ title: 'Orientation lock' }}
      />
    </SettingsStack.Navigator>
  );
}

const Tabs = createNativeBottomTabNavigator<RootTabParamList>();

export function RootTabs() {
  return (
    <Tabs.Navigator>
      <Tabs.Screen
        name="InboxTab"
        component={InboxNavigator}
        options={{ title: 'Inbox', tabBarIcon: { type: 'sfSymbol', name: 'tray' } }}
      />
      <Tabs.Screen
        name="ProductsTab"
        component={ProductsNavigator}
        options={{ title: 'Products', tabBarIcon: { type: 'sfSymbol', name: 'square.grid.2x2' } }}
      />
      <Tabs.Screen
        name="SettingsTab"
        component={SettingsNavigator}
        options={{ title: 'Settings', tabBarIcon: { type: 'sfSymbol', name: 'gearshape' } }}
      />
    </Tabs.Navigator>
  );
}