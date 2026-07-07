import { Platform } from 'react-native';

const ACCESS_TOKEN_KEY = 'upark.access_token';

let inMemoryAccessToken: string | null = null;

export async function saveAccessToken(token: string) {
  inMemoryAccessToken = token;

  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    window.localStorage.setItem(ACCESS_TOKEN_KEY, token);
  }
}

export async function getAccessToken() {
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    return window.localStorage.getItem(ACCESS_TOKEN_KEY);
  }

  return inMemoryAccessToken;
}
