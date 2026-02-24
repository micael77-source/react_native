// Página de login (Ao realizar autenticação com firebase, deve ser redirecionado para DetailsScreen)
import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../config/firebaseConfig';

// Componente principal
export default function LoginScreen({ navigation }: any) {
  const theme = useTheme();
  const colors = {
    background: (theme.colors.background as string) || '#f5f5f5',
    text: (theme.colors.text as string) || '#333',
    primary: (theme.colors.primary as string) || '#4CAF50',
    border: (theme.colors.border as string) || '#ddd',
  };
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !senha) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos');
      return;
    }

    setLoading(true);

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, senha);
      console.log('Usuário logado:', userCredential.user.email);

      // Não precisa navegar manualmente - o onAuthStateChanged cuida disso
      Alert.alert('Sucesso', 'Login realizado com sucesso!');
    } catch (error: any) {
      console.error('Erro ao fazer login:', error);
      let mensagemErro = 'Erro ao fazer login';

      switch (error.code) {
        case 'auth/invalid-email':
          mensagemErro = 'Email inválido';
          break;
        case 'auth/user-not-found':
          mensagemErro = 'Usuário não encontrado';
          break;
        case 'auth/wrong-password':
          mensagemErro = 'Senha incorreta';
          break;
        case 'auth/invalid-credential':
          mensagemErro = 'Credenciais inválidas';
          break;
        default:
          mensagemErro = error.message;
      }

      Alert.alert('Erro no Login', mensagemErro);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}> 
      <Text style={[styles.title, { color: colors.text }]}>Tela de Login</Text>

      <View style={styles.form}>
        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          style={[styles.input, { backgroundColor: theme.colors.card, color: theme.colors.text, borderColor: theme.colors.border }]}
        />

        <TextInput
          placeholder="Senha"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry={true}
          style={styles.input}
        />

        <TouchableOpacity
          style={[styles.button, loading && styles.buttonDisabled, { backgroundColor: colors.primary }]}
          onPress={handleLogin}
          disabled={loading}
        >
          <Text style={styles.buttonText}>
            {loading ? 'Entrando...' : 'Entrar'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={() => navigation.navigate('ResetPassword')}
        >
          <Text style={styles.forgotPassword}>
            Esqueci minha senha
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          onPress={() => navigation.navigate('Register')}
          style={[styles.registerButton, { backgroundColor: (theme.colors.primary as string) || '#6366F1' }]}
        >
          <Text style={styles.registerButtonText}>
            Criar nova conta
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
    color: '#333',
  },
  form: {
    width: '100%',
    maxWidth: 400,
  },
  input: {
    height: 50,
    borderColor: '#ddd',
    borderWidth: 1,
    marginBottom: 15,
    paddingLeft: 15,
    borderRadius: 8,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  button: {
    backgroundColor: '#4CAF50',
    padding: 15,
    alignItems: 'center',
    borderRadius: 8,
    marginTop: 10,
  },
  buttonDisabled: {
    backgroundColor: '#a5d6a7',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  forgotPassword: {
    color: '#1976d2',
    marginTop: 10,
    textAlign: 'right',
    fontSize: 14,
  },
  registerButton: {
    backgroundColor: '#6366F1',
    padding: 15,
    alignItems: 'center',
    borderRadius: 8,
    marginTop: 20,
    borderWidth: 2,
    borderColor: '#6366F1',
  },
  registerButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
