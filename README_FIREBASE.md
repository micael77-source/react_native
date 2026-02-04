# Integração Firebase com React Native

## Visão Geral
Este projeto implementa uma integração completa com o Firebase Cloud Firestore para operações CRUD em uma aplicação React Native usando Expo.

## Estrutura do Projeto

```
src/
├── config/
│   └── firebaseConfig.ts      # Configuração e inicialização do Firebase
├── services/
│   └── firestoreService.ts    # Serviços para operações CRUD no Firestore
├── hooks/
│   └── useFirestore.ts        # Hook personalizado para gerenciar estado e operações
└── screens/
    ├── ListScreen.tsx         # Tela de listagem usando o hook
    └── RegisterScreen.tsx     # Tela de cadastro integrada com Firestore
```

## Arquivos Principais

### 1. `firebaseConfig.ts`
- **Propósito**: Inicializar o Firebase e exportar instâncias dos serviços.
- **SDK Usado**: `@react-native-firebase/app`, `@react-native-firebase/firestore`, etc.
- **Configuração**: Usa variáveis de ambiente para segurança.

### 2. `firestoreService.ts`
- **Propósito**: Camada de serviço para interagir com o Firestore.
- **Operações CRUD**:
  - `createUsuario()`: Criar novo usuário
  - `getUsuario()`: Obter usuário por ID
  - `getAllUsuarios()`: Listar todos os usuários
  - `updateUsuario()`: Atualizar usuário
  - `deleteUsuario()`: Deletar usuário
  - `searchUsuariosByEmail()`: Buscar usuários por email
- **Tratamento de Erros**: Logs e relançamento de erros.

### 3. `useFirestore.ts`
- **Propósito**: Hook React para gerenciar estado de dados, loading e erros.
- **Estado Gerenciado**:
  - `usuarios`: Array de usuários
  - `loading`: Estado de carregamento
  - `error`: Mensagens de erro
- **Métodos**:
  - `create()`, `update()`, `remove()`: Operações CRUD
  - `refresh()`: Recarregar dados

### 4. Telas Integradas
- **ListScreen**: Usa `useFirestore` para listar e deletar usuários.
- **RegisterScreen**: Integra criação de usuário com Auth e Firestore.

## Regras de Segurança do Firebase

### Firestore Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Permitir leitura/escrita apenas para usuários autenticados
    match /usuarios/{userId} {
      allow read, write: if request.auth != null;
    }
  }
}
```

### Storage Rules (se aplicável)
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## Checklist de Validação

- [ ] Firebase inicializado corretamente
- [ ] Variáveis de ambiente configuradas
- [ ] Regras de segurança aplicadas no console do Firebase
- [ ] Operações CRUD funcionando
- [ ] Tratamento de erros implementado
- [ ] Estados de loading exibidos
- [ ] Logs de operações no console
- [ ] Teste offline/online
- [ ] Validação de permissões

## Como Usar

1. **Configurar Firebase**:
   - Criar projeto no Firebase Console
   - Adicionar app React Native
   - Copiar config para `.env`

2. **Aplicar Regras de Segurança**:
   - No Firebase Console > Firestore > Rules
   - No Firebase Console > Storage > Rules

3. **Executar o App**:
   ```bash
   npm install
   npm start
   ```

## Boas Práticas Implementadas

- **Separação de Responsabilidades**: Config, serviços, hooks e UI separados.
- **Tratamento de Erros**: Try/catch em todas as operações assíncronas.
- **Estado Reativo**: Uso de hooks para gerenciar estado.
- **Segurança**: Variáveis de ambiente, regras de acesso.
- **Performance**: Atualização local otimizada no hook.
- **Logs**: Console logs para debugging.

## Próximos Passos

- Implementar autenticação completa
- Adicionar offline persistence
- Implementar real-time listeners
- Adicionar testes unitários
- Configurar CI/CD