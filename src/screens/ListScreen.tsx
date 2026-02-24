import React, { useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Alert,
  TouchableOpacity,
  BackHandler,
} from 'react-native';
import { useFirestore } from '../hooks/useFirestore';
import { Usuario } from '../services/firestoreService';
import { useTheme } from '@react-navigation/native';

export default function ListScreen({ navigation }: any) {
  const { usuarios, loading, error, remove, removeAll, refresh } = useFirestore();
  const theme = useTheme();
  const colors = {
    background: (theme.colors.background as string) || '#F9FAFB',
    text: (theme.colors.text as string) || '#1F2937',
    textLight: (theme.colors.border as string) || '#6B7280',
    card: (theme.colors.card as string) || '#FFFFFF',
    border: (theme.colors.border as string) || '#E5E7EB',
    primary: (theme.colors.primary as string) || '#6366F1',
  };

  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      navigation.popToTop();
      return true;
    });

    const unsubscribe = navigation.addListener('focus', () => {
      refresh();
    });

    return () => {
      backHandler.remove();
      unsubscribe();
    };
  }, [navigation, refresh]);

  const deletarUsuario = async (id: string) => {
    Alert.alert(
      'Confirmar exclusão',
      'Tem certeza que deseja deletar este cadastro?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Deletar',
          style: 'destructive',
          onPress: async () => {
            try {
              await remove(id);
              Alert.alert('Sucesso', 'Usuário deletado com sucesso!');
            } catch (erro) {
              Alert.alert('Erro', 'Não foi possível deletar o usuário.');
              console.error(erro);
            }
          },
        },
      ],
    );
  };

  const renderizarUsuario = ({ item }: { item: Usuario }) => (
    <View style={[styles.card, { backgroundColor: colors.card, borderLeftColor: colors.primary }]}> 
      <View style={styles.cardContent}>
        <Text style={[styles.cardNome, { color: colors.text }]}>{item.nome}</Text>
        <Text style={[styles.cardTexto, { color: colors.textLight }]}> 
          <Text style={[styles.label, { color: colors.text }]}>Email:</Text> {item.email}
        </Text>
        <Text style={[styles.cardTexto, { color: colors.textLight }]}> 
          <Text style={[styles.label, { color: colors.text }]}>Telefone:</Text> {item.telefone}
        </Text>
        <Text style={[styles.cardTexto, { color: colors.textLight }]}> 
          <Text style={[styles.label, { color: colors.text }]}>Data:</Text> {item.data}
        </Text>
        {item.cpf ? (
          <Text style={[styles.cardTexto, { color: colors.textLight }]}> 
            <Text style={[styles.label, { color: colors.text }]}>CPF:</Text> {item.cpf}
          </Text>
        ) : null}
      </View>
      <TouchableOpacity
        style={styles.botaoDeletar}
        onPress={() => item.id && deletarUsuario(item.id)}
      >
        <Text style={styles.textoBotaoDeletar}>Deletar</Text>
      </TouchableOpacity>
    </View>
  );

  if (loading) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}> 
        <Text style={[styles.titulo, { color: colors.text }]}>Carregando...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}> 
        <Text style={[styles.titulo, { color: colors.text }]}>Erro: {error}</Text>
        <TouchableOpacity onPress={refresh} style={[styles.botaoNovo, { backgroundColor: colors.primary }]}> 
          <Text style={styles.botaoTexto}>Tentar Novamente</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const limparTodos = async () => {
    Alert.alert(
      'Limpar todos',
      'Tem certeza que deseja deletar TODOS os cadastros?',
      [
        {
          text: 'Cancelar',
          onPress: () => {},
        },
        {
          text: 'Deletar Tudo',
          onPress: async () => {
            try {
              await removeAll();
              Alert.alert('Sucesso', 'Todos os cadastros foram deletados!');
            } catch (erro) {
              Alert.alert('Erro', 'Não foi possível deletar todos os cadastros.');
              console.error(erro);
            }
          },
        },
      ]
    );
  };

  const mostrarFlatList = usuarios.length > 0;
  const mostrarBotaoLimpar = usuarios.length > 0;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}> 
      <Text style={[styles.titulo, { color: colors.text }]}>Usuários Cadastrados</Text>
      <Text style={[styles.contador, { color: colors.textLight }]}>{usuarios.length} cadastro(s)</Text>

      {mostrarFlatList ? (
        <FlatList
          data={usuarios}
          renderItem={renderizarUsuario}
          keyExtractor={(item, index) => String(item.id || item.uid || index)}
          style={styles.lista}
        />
      ) : (
        <View style={styles.vazioContainer}>
          <Text style={styles.textoVazio}>Nenhum cadastro realizado ainda</Text>
        </View>
      )}

      <View style={styles.botoesContainer}>
        <TouchableOpacity
          style={styles.botaoNovo}
          onPress={() => navigation.navigate('Register')}
        >
          <Text style={styles.botaoTexto}>NOVO CADASTRO</Text>
        </TouchableOpacity>

        {mostrarBotaoLimpar ? (
          <TouchableOpacity
            style={styles.botaoLimpar}
            onPress={limparTodos}
          >
            <Text style={styles.botaoTexto}>LIMPAR TODOS</Text>
          </TouchableOpacity>
        ) : null}

        <TouchableOpacity
          style={styles.botaoVoltar}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.botaoTexto}>VOLTAR</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F9FAFB',
  },
  titulo: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
    color: '#1F2937',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  contador: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: '500',
  },
  lista: {
    flex: 1,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
    borderLeftWidth: 4,
    borderLeftColor: '#6366F1',
  },
  cardContent: {
    flex: 1,
    marginRight: 12,
  },
  cardNome: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 8,
  },
  cardTexto: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 4,
    lineHeight: 20,
  },
  label: {
    fontWeight: '600',
    color: '#1F2937',
  },
  botaoDeletar: {
    backgroundColor: '#EF4444',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  textoBotaoDeletar: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 12,
    letterSpacing: 0.3,
  },
  vazioContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  textoVazio: {
    fontSize: 18,
    fontWeight: '600',
    color: '#9CA3AF',
    textAlign: 'center',
    lineHeight: 28,
  },
  botoesContainer: {
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    paddingTop: 16,
    paddingBottom: 20,
    gap: 12,
  },
  botaoWrapper: {
    marginBottom: 12,
  },
  botaoNovo: {
    backgroundColor: '#10B981',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 3,
  },
  botaoLimpar: {
    backgroundColor: '#EF4444',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 3,
  },
  botaoVoltar: {
    backgroundColor: '#6B7280',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3,
  },
  botaoTexto: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
