import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export function useTheme() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    AsyncStorage.getItem('theme')
      .then((stored) => {
        if (stored) {
          setTheme(stored);
        }
      })
      .catch((error) => {
        console.warn('Failed to load theme', error);
      });
  }, []);

  const toggleTheme = async () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    try {
      await AsyncStorage.setItem('theme', next);
    } catch (error) {
      console.warn('Failed to persist theme', error);
    }
  };

  return { theme, toggleTheme };
}

