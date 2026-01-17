// src/storage/preferences.js
import AsyncStorage from '@react-native-async-storage/async-storage';

const THEME_KEY = 'prefs:theme'; // keep keys namespaced

export async function saveTheme(theme) {
  // theme: "light" | "dark"
  await AsyncStorage.setItem(THEME_KEY, theme);
}

export async function loadTheme() {
  const value = await AsyncStorage.getItem(THEME_KEY);
  return value; // null if not set
}

export async function clearTheme() {
  await AsyncStorage.removeItem(THEME_KEY);
}
