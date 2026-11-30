import type { NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  Tabs: NavigatorScreenParams<RootTabParamList>;
  InboxCompose: undefined;
};

export type InboxStackParamList = {
  InboxList: undefined;
  InboxDetail: { id: string };
};

export type ProductsStackParamList = {
  Products: undefined;
};

export type SettingsStackParamList = {
  Settings: undefined;
  OrientationLock: undefined;
};

export type RootTabParamList = {
  InboxTab: NavigatorScreenParams<InboxStackParamList>;
  ProductsTab: NavigatorScreenParams<ProductsStackParamList>;
  SettingsTab: NavigatorScreenParams<SettingsStackParamList>;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}