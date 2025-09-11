import { View } from 'react-native';
import { useStorageState } from '@/hooks/useStorageState';

export const Auth = () => {
  console.log('Auth');
  useStorageState('session');
  return <View></View>;
};
