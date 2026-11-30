import { createNativeStackNavigator, NativeStackNavigationProp } from '@react-navigation/native-stack';
import * as React from 'react';

import { InboxComposeScreen } from '../screens/inbox/InboxComposeScreen';
import { RootTabs } from './Tabs';
import type { InboxStackParamList, RootStackParamList } from './types';
import { CompositeNavigationProp } from '@react-navigation/native';

export type InboxListNavigation = CompositeNavigationProp<
  NativeStackNavigationProp<InboxStackParamList, 'InboxList'>,
  NativeStackNavigationProp<RootStackParamList>
>;

const Root = createNativeStackNavigator<RootStackParamList>();

// Full-window screens sit above the tabs, so a fold never drops them.
export function RootNavigator() {
  return (
    <Root.Navigator screenOptions={{ headerShown: false }}>
      <Root.Screen name="Tabs" component={RootTabs} />

      <Root.Group screenOptions={{ presentation: 'fullScreenModal' }}>
        <Root.Screen name="InboxCompose" component={InboxComposeScreen} />
      </Root.Group>
    </Root.Navigator>
  );
}