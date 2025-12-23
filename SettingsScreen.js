import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../hooks/useTheme';

export default function SettingsScreen() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const themeColors = useMemo(
    () =>
      theme === 'dark'
        ? { background: '#0f172a', text: '#e2e8f0', button: '#38bdf8' }
        : { background: '#fff', text: '#0f172a', button: '#2563eb' },
    [theme],
  );

  return (
    <View style={[styles.container, { backgroundColor: themeColors.background }]}>
      <Text style={[styles.header, { color: themeColors.text }]}>Settings</Text>

      <View style={styles.section}>
        <Text style={[styles.label, { color: themeColors.text }]}>Signed in as</Text>
        <Text style={[styles.value, { color: themeColors.text }]}>{user?.username ?? 'Guest'}</Text>
      </View>

      <View style={styles.section}>
        <Text style={[styles.label, { color: themeColors.text }]}>Theme</Text>
        <Text style={[styles.value, { color: themeColors.text }]}>Current: {theme}</Text>
        <Pressable style={[styles.button, { backgroundColor: themeColors.button }]} onPress={toggleTheme}>
          <Text style={styles.buttonText}>Toggle Theme</Text>
        </Pressable>
      </View>

      <Pressable style={[styles.button, styles.logoutButton]} onPress={logout}>
        <Text style={[styles.buttonText, styles.logoutText]}>Log out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 16,
  },
  header: {
    fontSize: 26,
    fontWeight: '700',
  },
  section: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 10,
    padding: 16,
    gap: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
  },
  value: {
    fontSize: 16,
  },
  button: {
    alignSelf: 'flex-start',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  logoutButton: {
    backgroundColor: '#ef4444',
    alignSelf: 'stretch',
    alignItems: 'center',
  },
  logoutText: {
    color: '#fff',
  },
});

