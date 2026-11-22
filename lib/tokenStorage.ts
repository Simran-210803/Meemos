import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const KEY = 'meemos_token';
const web = Platform.OS === 'web';

// Android keeps the login token in the system keystore; the website uses localStorage.
export const tokenStorage = {
  get: async (): Promise<string | null> => (web ? (typeof localStorage !== 'undefined' ? localStorage.getItem(KEY) : null) : SecureStore.getItemAsync(KEY)),
  set: async (t: string) => { if (web) localStorage.setItem(KEY, t); else await SecureStore.setItemAsync(KEY, t); },
  clear: async () => { if (web) localStorage.removeItem(KEY); else await SecureStore.deleteItemAsync(KEY); },
};
