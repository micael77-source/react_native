import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../config/firebaseConfig';

export default function ResetPasswordScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState(false);

  const validarEmail = (email: string) => {
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regexEmail.test(email);
  };

  const handleResetPassword = async () => {
    if (!email) {
      setEmailError(true);
      Alert.alert('Atenção', 'Digite seu email para redefinir a senha');
      return;
    }

    if (!validarEmail(email)) {
      setEmailError(true);
      Alert.alert('Erro', 'Digite um email válido');
      return;
    }

    setLoading(true);
    setEmailError(false);

    try {
      await sendPasswordResetEmail(auth, email);
      
      Alert.alert(
        'Email Enviado ✅',
        'Enviamos um link para redefinição de senha no seu email. Verifique sua caixa de entrada e a pasta de spam.',
        [
          {
            text: 'OK',
            onPress: () => navigation.navigate('Login')
          }
        ]
      );
    } catch (error: any) {
      console.error('Erro ao enviar email de redefinição:', error);
      
      let mensagemErro = 'Não foi possível enviar o email';
      let detalhesErro = '';

      switch (error.code) {
        case 'auth/invalid-email':
          mensagemErro = 'Email inválido';
          detalhesErro = 'Verifique se o email foi digitado corretamente';
          setEmailError(true);
          break;
        case 'auth/user-not-found':
          mensagemErro = 'Email não cadastrado';
          detalhesErro = 'Este email não está registrado em nosso sistema';
          setEmailError(true);
          break;
        case 'auth/too-many-requests':
          mensagemErro = 'Muitas tentativas';
          detalhesErro = 'Aguarde alguns minutos antes de tentar novamente';
          break;
        case 'auth/network-request-failed':
          mensagemErro = 'Erro de conexão';
          detalhesErro = 'Verifique sua conexão com a internet';
          break;
        default:
          mensagemErro = 'Erro ao enviar email';
          detalhesErro = error.message || 'Tente novamente mais tarde';
      }

      Alert.alert(
        'Erro ❌',
        `${mensagemErro}\n\n${detalhesErro}`,
        [
          {
            text: 'Tentar Novamente',
            onPress: () => {}
          },
          {
            text: 'Voltar',
            onPress: () => navigation.goBack()
          }
        ]
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Redefinir Senha</Text>
          <Text style={styles.subtitle}>
            Digite seu email cadastrado e enviaremos um link para redefinir sua senha
          </Text>
        </View>

        <View style={styles.form}>
          <View style={styles.fieldContainer}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={[styles.input, emailError && styles.inputError]}
              placeholder="Digite seu email"
              placeholderTextColor="#999"
              value={email}
              onChangeText={(texto) => {
                setEmail(texto);
                setEmailError(false);
              }}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
            {emailError && (
              <Text style={styles.errorText}>
                {!validarEmail(email) ? 'Email inválido' : 'Email não cadastrado'}
              </Text>
            )}
          </View>

          <TouchableOpacity
            style={[styles.resetButton, loading && styles.buttonDisabled]}
            onPress={handleResetPassword}
            disabled={loading}
          >
            <Text style={styles.resetButtonText}>
              {loading ? 'Enviando...' : 'Enviar Link de Redefinição'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>Voltar para o Login</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.infoTitle}>📧 Importante:</Text>
          <Text style={styles.infoText}>
            • Verifique sua caixa de entrada{'\n'}
            • Confira a pasta de spam/lixeira{'\n'}
            • O link expira em 1 hora{'\n'}
            • Se não receber, tente com outro email
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    flexGrow: 1,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
    marginTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  form: {
    marginBottom: 30,
  },
  fieldContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
    color: '#1F2937',
  },
  inputError: {
    borderColor: '#EF4444',
    borderWidth: 2,
  },
  errorText: {
    color: '#EF4444',
    fontSize: 14,
    marginTop: 6,
    fontWeight: '500',
  },
  resetButton: {
    backgroundColor: '#6366F1',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#6366F1',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonDisabled: {
    backgroundColor: '#A5B4FC',
    shadowOpacity: 0,
    elevation: 0,
  },
  resetButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  backButton: {
    alignItems: 'center',
    paddingVertical: 12,
  },
  backButtonText: {
    color: '#6B7280',
    fontSize: 16,
    fontWeight: '500',
  },
  infoContainer: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    padding: 16,
    marginTop: 20,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
});
