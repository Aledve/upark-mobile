import Constants from 'expo-constants';
import axios from 'axios';

const apiUrl = Constants.expoConfig?.extra?.apiUrl;

if (!apiUrl) {
  console.warn('Missing expo.extra.apiUrl in Expo config.');
}

const api = axios.create({
  baseURL: apiUrl,
});

export default api;
