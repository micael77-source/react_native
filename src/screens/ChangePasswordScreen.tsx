import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { useThemeContext } from '../context/ThemeContext';
import { auth } from '../config/firebaseConfig';
import { reauthenticateWithCredential, EmailAuthProvider, updatePassword } from 'firebase/auth';

export default function ChangePasswordScreen({ navigation }: any) {
  const { navTheme } = useThemeContext();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChangePassword = async () => {
    const user = auth.currentUser;
    if (!user || !user.email) return Alert.alert('Erro', 'Usuário não autenticado');
    if (!currentPassword || !newPassword) return Alert.alert('Erro', 'Preencha as senhas');
    setLoading(true);
    try {
      const credential = EmailAuthProvider.credential(user.email, currentPassword);
      await reauthenticateWithCredential(user, credential);
      await updatePassword(user, newPassword);
      Alert.alert('Sucesso', 'Senha alterada com sucesso');
      navigation.goBack();
    } catch (error: any) {
      console.error('Erro ao alterar senha:', error);
      const message = error?.code || 'Não foi possível alterar a senha';
      Alert.alert('Erro', message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: navTheme.colors.background }]}> 
      <Text style={[styles.label, { color: navTheme.colors.text }]}>Senha atual</Text>
      <TextInput style={[styles.input, { backgroundColor: navTheme.colors.card, color: navTheme.colors.text }]} secureTextEntry value={currentPassword} onChangeText={setCurrentPassword} placeholderTextColor={navTheme.colors.text as string} />

      <Text style={[styles.label, { color: navTheme.colors.text }]}>Nova senha</Text>
      <TextInput style={[styles.input, { backgroundColor: navTheme.colors.card, color: navTheme.colors.text }]} secureTextEntry value={newPassword} onChangeText={setNewPassword} placeholderTextColor={navTheme.colors.text as string} />

      <TouchableOpacity style={[styles.button, { backgroundColor: navTheme.colors.primary }]} onPress={handleChangePassword} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Alterar Senha</Text>}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F9FAFB' },
  label: { fontSize: 14, fontWeight: '700', marginTop: 10, color: '#111827' },
  input: { backgroundColor: '#fff', padding: 12, borderRadius: 8, marginTop: 8, borderWidth: 1, borderColor: '#E5E7EB' },
  button: { backgroundColor: '#6366F1', padding: 14, borderRadius: 10, alignItems: 'center', marginTop: 20 },
  buttonText: { color: '#fff', fontWeight: '700' },
});
