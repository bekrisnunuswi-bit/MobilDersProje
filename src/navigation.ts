import { EventRecord } from './types';

export type RootStackParamList = {
  MainTabs: undefined;
  Detail: { event: EventRecord };
};

export type TabParamList = {
  Events: undefined;
  Saved: undefined;
  About: undefined;
};
