import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { useThemeContext } from '../context/ThemeContext';
import { auth } from '../config/firebaseConfig';
import { updateProfile, User } from 'firebase/auth';
import { useAuth } from '../context/AuthContext';

export default function EditProfileScreen({ navigation }: any) {
  const { navTheme } = useThemeContext();
  const user: User | null = auth.currentUser;
  const { refreshUser } = useAuth();
  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [photoURL, setPhotoURL] = useState(user?.photoURL || '');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!user) return Alert.alert('Erro', 'Usuário não autenticado');
    setLoading(true);
    try {
      await updateProfile(user, { displayName: displayName || undefined, photoURL: photoURL || undefined });
      // force refresh auth user so changes propagate immediately
      try { await refreshUser(); } catch (e) { /* ignore */ }
      Alert.alert('Sucesso', 'Perfil atualizado com sucesso');
      navigation.goBack();
    } catch (error) {
      console.error('Erro ao atualizar perfil:', error);
      Alert.alert('Erro', 'Não foi possível atualizar o perfil.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: navTheme.colors.background }]}> 
      <Text style={[styles.label, { color: navTheme.colors.text }]}>Nome</Text>
      <TextInput style={[styles.input, { backgroundColor: navTheme.colors.card, color: navTheme.colors.text }]} value={displayName} onChangeText={setDisplayName} placeholder="Nome" placeholderTextColor={navTheme.colors.text as string} />

      <Text style={[styles.label, { color: navTheme.colors.text }]}>URL da Foto (opcional)</Text>
      <TextInput style={[styles.input, { backgroundColor: navTheme.colors.card, color: navTheme.colors.text }]} value={photoURL} onChangeText={setPhotoURL} placeholder="https://..." placeholderTextColor={navTheme.colors.text as string} />

      <TouchableOpacity style={[styles.button, { backgroundColor: navTheme.colors.primary }]} onPress={handleSave} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Salvar</Text>}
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
