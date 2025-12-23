import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../hooks/useTheme';

export default function HomeScreen({ navigation }) {
  const { user, logout, loading } = useAuth();
  const { theme } = useTheme();

  useEffect(() => {
    if (!loading && !user) {
      navigation.replace('Login');
    }
  }, [loading, navigation, user]);

  if (!user) {
    return null;
  }

  const isDark = theme === 'dark';
  const backgroundColor = isDark ? '#111827' : '#f8fafc';
  const textColor = isDark ? '#f8fafc' : '#0f172a';

  const handleLogout = () => {
    logout();
    navigation.replace('Login');
  };

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <Text style={[styles.title, { color: textColor }]}>Welcome, {user.username}</Text>
      <Text style={[styles.subtitle, { color: textColor }]}>
        Your session is stored locally so you stay signed in.
      </Text>

      <Pressable style={styles.button} onPress={() => navigation.navigate('Settings')}>
        <Text style={styles.buttonText}>Go to Settings</Text>
      </Pressable>

      <Pressable style={[styles.button, styles.secondary]} onPress={handleLogout}>
        <Text style={[styles.buttonText, styles.secondaryText]}>Logout</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    gap: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.8,
  },
  button: {
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondary: {
    backgroundColor: '#e2e8f0',
  },
  secondaryText: {
    color: '#1e293b',
  },
});

