import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  ScrollView, 
  Alert,
  ActivityIndicator,
  Image,
} from 'react-native';
import { signOut } from 'firebase/auth';
import { auth as firebaseAuth } from '../config/firebaseConfig';
import { useThemeContext } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';

export default function ProfileScreen({ navigation }: any) {
  const { navTheme } = useThemeContext();
  const { user, loading, refreshUser } = useAuth();
  const [checking, setChecking] = React.useState(false);

  // Cores com fallbacks
  const colors = {
    background: navTheme?.colors?.background || '#F9FAFB',
    primary: navTheme?.colors?.primary || '#6366F1',
    card: navTheme?.colors?.card || '#FFFFFF',
    text: navTheme?.colors?.text || '#1F2937',
    border: navTheme?.colors?.border || '#E5E7EB',
  };

  React.useEffect(() => {
    console.log('[ProfileScreen] user state changed:', user?.email || 'null', 'loading:', loading);
  }, [user, loading]);

  useFocusEffect(
    useCallback(() => {
      let active = true;
      const tryRefresh = async () => {
        console.log('[ProfileScreen] Screen focused, calling refreshUser...');
        setChecking(true);
        try {
          if (typeof refreshUser === 'function') {
            await refreshUser();
            console.log('[ProfileScreen] refreshUser completed, user is:', user?.email || 'null');
          } else {
            console.warn('[ProfileScreen] refreshUser is not a function:', typeof refreshUser);
          }
        } catch (err) {
          console.warn('[ProfileScreen] refresh on focus failed', err);
        } finally {
          if (active) setChecking(false);
        }
      };
      tryRefresh();
      return () => {
        active = false;
      };
    }, [refreshUser, user?.email])
  );

  const handleLogout = async () => {
    Alert.alert(
      'Confirmar Logout',
      'Tem certeza que deseja sair da sua conta?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Sair',
          style: 'destructive',
          onPress: async () => {
            try {
              await signOut(firebaseAuth);
            } catch (error) {
              console.error('Erro ao fazer logout:', error);
              Alert.alert('Erro', 'Não foi possível fazer logout. Tente novamente.');
            }
          },
        },
      ]
    );
  };

  if (loading || checking) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary as string || '#6366F1'} />
      </View>
    );
  }

  if (!user) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}> 
        <Text style={[styles.errorText, { color: colors.text }]}>Usuário não encontrado</Text>
        <TouchableOpacity style={[styles.menuItem, { marginTop: 20, alignSelf: 'center' }]} onPress={async () => { 
          console.log('[ProfileScreen] Botão "Tentar novamente" clicado');
          if (typeof refreshUser === 'function') {
            setChecking(true); 
            try {
              await refreshUser();
              console.log('[ProfileScreen] refreshUser completado após clicar');
            } catch (err) {
              console.error('[ProfileScreen] erro ao tentar novamente:', err);
            } finally {
              setChecking(false); 
            }
          }
        }}>
          <Text style={[styles.menuItemText, { color: colors.primary }]}>Tentar novamente</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}> 
      <View style={[styles.header, { backgroundColor: colors.primary }]}>
        <View style={styles.avatarContainer}>
          <Image 
            source={{ uri: `https://ui-avatars.com/api/?name=${user.email}&background=6366F1&color=fff&size=128` }}
            style={styles.avatar}
          />
        </View>
        <Text style={[styles.userName, { color: '#FFFFFF' }]}>{user.displayName || 'Usuário'}</Text>
        <Text style={[styles.userEmail, { color: 'rgba(224,231,255,0.9)' }]}>{user.email}</Text>
        <Text style={[styles.userSince, { color: 'rgba(199,210,254,0.9)' }]}> 
          Membro desde: {user.metadata.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString('pt-BR') : 'Data desconhecida'}
        </Text>
      </View>

      <View style={styles.menuContainer}>
        <View style={styles.menuSection}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Conta</Text>
          
          <TouchableOpacity style={[styles.menuItem, { backgroundColor: colors.card }]} onPress={() => navigation.navigate('EditProfile')}>
            <Text style={[styles.menuItemText, { color: colors.text }]}>📝 Editar Perfil</Text>
            <Text style={[styles.menuItemArrow, { color: colors.text }]}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.menuItem, { backgroundColor: colors.card }]} onPress={() => navigation.navigate('ChangePassword')}>
            <Text style={[styles.menuItemText, { color: colors.text }]}>🔐 Alterar Senha</Text>
            <Text style={[styles.menuItemArrow, { color: colors.text }]}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.menuItem, { backgroundColor: colors.card }]} onPress={() => navigation.navigate('Settings')}>
            <Text style={[styles.menuItemText, { color: colors.text }]}>📱 Configurações</Text>
            <Text style={[styles.menuItemArrow, { color: colors.text }]}>›</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.menuSection}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Suporte</Text>
          
          <TouchableOpacity style={[styles.menuItem, { backgroundColor: colors.card }]}> 
            <Text style={[styles.menuItemText, { color: colors.text }]}>❓ Ajuda</Text>
            <Text style={[styles.menuItemArrow, { color: colors.text }]}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.menuItem, { backgroundColor: colors.card }]}> 
            <Text style={[styles.menuItemText, { color: colors.text }]}>📄 Termos de Uso</Text>
            <Text style={[styles.menuItemArrow, { color: colors.text }]}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.menuItem, { backgroundColor: colors.card }]}>
            <Text style={[styles.menuItemText, { color: colors.text }]}>🔒 Política de Privacidade</Text>
            <Text style={[styles.menuItemArrow, { color: colors.text }]}>›</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.menuSection}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Ações</Text>
          
          <TouchableOpacity 
            style={[styles.menuItem, styles.logoutItem]}
            onPress={handleLogout}
          >
            <Text style={[styles.menuItemText, styles.logoutText]}>🚪 Sair da Conta</Text>
            <Text style={[styles.menuItemArrow, styles.logoutArrow]}>›</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={[styles.footer, { borderTopColor: colors.border }]}> 
        <Text style={[styles.footerText, { color: colors.text }]}>Versão 1.0.0</Text>
        <Text style={[styles.footerText, { color: colors.text }]}>© 2024 Seu App</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
  },
  header: {
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
    backgroundColor: '#6366F1',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  avatarContainer: {
    marginBottom: 15,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  userEmail: {
    fontSize: 16,
    color: '#E0E7FF',
    marginBottom: 8,
  },
  userSince: {
    fontSize: 14,
    color: '#C7D2FE',
  },
  menuContainer: {
    padding: 20,
  },
  menuSection: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 15,
    paddingHorizontal: 5,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  logoutItem: {
    backgroundColor: '#FEE2E2',
    borderWidth: 1,
    borderColor: '#FCA5A5',
  },
  menuItemText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1F2937',
  },
  logoutText: {
    color: '#DC2626',
  },
  menuItemArrow: {
    fontSize: 20,
    color: '#9CA3AF',
    fontWeight: '300',
  },
  logoutArrow: {
    color: '#DC2626',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  footerText: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 2,
  },
  errorText: {
    fontSize: 16,
    color: '#EF4444',
    textAlign: 'center',
    marginTop: 50,
  },
});
