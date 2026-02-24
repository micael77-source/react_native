import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, Alert } from 'react-native';
import { useThemeContext } from '../context/ThemeContext';

export default function SettingsScreen() {
  const { isDark, toggleTheme, navTheme } = useThemeContext();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const toggleNotifications = (value: boolean) => {
    setNotificationsEnabled(value);
    if (!value) Alert.alert('Notificações', 'Notificações foram desativadas.');
  };

  const containerStyle = [styles.container, { backgroundColor: navTheme.colors.background }];
  const titleStyle = [styles.title, { color: navTheme.colors.text }];
  const subtitleStyle = [styles.subtitle, { color: navTheme.colors.text }];

  return (
    <View style={containerStyle}>
      <Text style={titleStyle}>Configurações</Text>
      <Text style={subtitleStyle}>Aqui você pode colocar opções de configurações do app.</Text>

      <View style={[styles.optionRow, { backgroundColor: navTheme.colors.card }]}>
        <Text style={[styles.optionLabel, { color: navTheme.colors.text }]}>Tema escuro</Text>
        <Switch value={isDark} onValueChange={toggleTheme} />
      </View>

      <View style={[styles.optionRow, { backgroundColor: navTheme.colors.card }]}>
        <Text style={[styles.optionLabel, { color: navTheme.colors.text }]}>Notificações</Text>
        <Switch value={notificationsEnabled} onValueChange={toggleNotifications} />
      </View>

      <Text style={[styles.note, { color: navTheme.colors.text }]}>Tema atual: {isDark ? 'Escuro' : 'Claro'}</Text>
      <Text style={[styles.note, { color: navTheme.colors.text }]}>Notificações: {notificationsEnabled ? 'Ativas' : 'Desativadas'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F9FAFB' },
  containerDark: { backgroundColor: '#0F172A' },
  title: { fontSize: 20, fontWeight: '700', color: '#111827' },
  titleDark: { color: '#F9FAFB' },
  subtitle: { marginTop: 8, color: '#6B7280' },
  subtitleDark: { color: '#9CA3AF' },
  optionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20, backgroundColor: '#FFFFFF', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#E5E7EB' },
  optionLabel: { fontSize: 16, color: '#111827', fontWeight: '600' },
  optionLabelDark: { color: '#E5E7EB' },
  note: { marginTop: 16, color: '#6B7280' },
  noteDark: { color: '#9CA3AF' },
});
