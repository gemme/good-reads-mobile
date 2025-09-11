import { useEffect, useCallback, useState } from 'react';
import * as SecureStore from 'expo-secure-store';

// setStorageItemAsync(key)
export async function setStorageItemAsync(key: string, value: string | null) {
  try {
    if (value == null) {
      console.log('session deleted');
      await SecureStore.deleteItemAsync(key);
      console.log('deleted:successfully');
    } else {
      console.log('session saved');
      await SecureStore.setItemAsync(key, JSON.stringify(value));
      console.log('saved:successfully');
    }
  } catch (error) {
    console.error('error saving session', error);
  }
}
// session: { access_toke: 'FSDFSDFSDFSDSF.ASDFADfasdf.ASDFSADFSADFFSDA'}
type UseStorageStateProps = [
  string | null | undefined,
  (key: string | null) => void,
];

export function useStorageState(key: string): UseStorageStateProps {
  // Public
  const [state, setState] = useState<string | null | undefined>();

  console.log('useStorageState', key);

  // Get
  useEffect(() => {
    console.log('useStorageState:hook', key);

    SecureStore.getItemAsync(key).then((value) => {
      console.log('useStorageState:hook:promise', value);

      setState(value);
    });
  }, [key]);

  // Set
  const setValue = useCallback(
    (value: string | null) => {
      setState(value);
      setStorageItemAsync(key, value);
    },
    [key],
  );

  return [state, setValue];
}
