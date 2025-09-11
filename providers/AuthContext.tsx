import { use, createContext, type PropsWithChildren } from 'react';
import { useStorageState } from '../hooks/useStorageState';
import { URL } from '@/constants';

const AuthContext = createContext<{
  signIn: (email: string, password: string) => void;
  signOut: () => void;
  session?: string | null;
  isLoading: boolean;
}>({
  signIn: () => null,
  signOut: () => null,
  session: null, //'lkjdflkjsd;lfkjs;ldkfj;lsadkfjs;aldkfsj;lksdj'
  isLoading: false,
});

// This hook can be used to access the user info.
export function useSession() {
  const value = use(AuthContext);
  if (!value) {
    throw new Error('useSession must be wrapped in a <SessionProvider />');
  }

  return value;
}

export function SessionProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useStorageState('session');

  const callSignIn = async (email: string, password: string) => {
    try {
      const response = await fetch(URL + 'api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });
      console.log('callSignIn:fetch');
      const data = await response.json();
      console.log('callSignIn:fetch', data);

      return data;
    } catch (error) {
      console.log(error);
    }
  };

  const callSignOut = async () => {
    const response = await fetch(URL + 'api/auth/logout');
    const data = await response.json();
    return data;
  };

  return (
    <AuthContext
      value={{
        signIn: async (email: string, password: string) => {
          // Perform sign-in logic here
          console.log('AuthContext:signIn');
          const token = await callSignIn(email, password);
          setSession(token);
        },
        signOut: () => {
          // TODO: need sign out
          //callSignOut();
          setSession(null);
        },
        session,
        isLoading: !!session,
      }}
    >
      {children}
    </AuthContext>
  );
}
