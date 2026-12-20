import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';
import { Text } from 'react-native';
import { createStore } from './domain/storage';
import { Action, Notice, Page, ui } from './ui';

export const store = createStore(AsyncStorage);

export function useHistory() {
  return useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
}

export function LoadingHistory() {
  const { state } = useHistory();
  return (
    <Page>
      {state === 'error' ? (
        <>
          <Notice>Could not read local bookings. Your stored data has been left untouched.</Notice>
          <Action title="Retry" onPress={() => void store.load()} />
        </>
      ) : <Text style={ui.body}>Loading your bookings…</Text>}
    </Page>
  );
}
