import React, { use } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useSession } from '@/providers/AuthContext';

interface SignInProps {
  //onSignIn: (email: string, password: string) => void;
}

export const SignIn: React.FC<SignInProps> = () => {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const { signIn } = useSession();

  const handleSignIn = async () => {
    //onSignIn(email, password);
    console.log('signin');
    signIn(email, password);
  };

  return (
    <View className={'flex-1 justify-center items-center bg-gray-100 p-4'}>
      <Text className={'text-2xl font-bold mb-6 text-gray-800'}>Sign In</Text>
      <TextInput
        className={'w-full p-3 mb-4 border border-gray-300 rounded-lg bg-white'}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        className={'w-full p-3 mb-6 border border-gray-300 rounded-lg bg-white'}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      <TouchableOpacity
        className={'w-full p-3 bg-blue-500 rounded-lg items-center'}
        onPress={handleSignIn}
      >
        <Text className={'text-white font-semibold'}>Sign In</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  input: {
    fontSize: 16,
  },
});
