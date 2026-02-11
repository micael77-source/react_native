# Configuração de Email para Redefinição de Senha - Firebase

## Problema
O email de redefinição de senha não está chegando na caixa de entrada dos usuários.

## Solução - Configuração Necessária no Firebase Console

### 1. Acessar o Firebase Console
- Vá para [https://console.firebase.google.com](https://console.firebase.google.com)
- Selecione seu projeto: `crudtest-ed744`

### 2. Configurar Authentication
1. No menu lateral, vá para **Authentication** → **Sign-in method**
2. Verifique se **Email/Password** está habilitado
3. Clique em **Email/Password** e ative se estiver desativado

### 3. Configurar Templates de Email
1. Em **Authentication**, vá para **Templates**
2. Clique em **Password reset**
3. Configure o template:
   - **Subject**: Redefinição de senha - Seu App
   - **Message**: Personalize conforme necessário
4. Clique em **Save**

### 4. Configurar Ações de Email
1. Em **Authentication**, vá para **Settings** (ícone de engrenagem)
2. Na seção **Email templates**, configure:
   - **URL de redirecionamento**: URL do seu app onde o usuário será redirecionado após redefinir a senha
   - **Domínio autorizado**: Adicione os domínios permitidos

### 5. Verificar Configuração de Domínio
Para desenvolvimento/teste:
- Adicione `localhost` e domínios de desenvolvimento na lista de domínios autorizados
- Para produção, configure o domínio do seu aplicativo

## Teste da Funcionalidade

### 1. Testar com Email Real
Use um email válido para testar:
- Email de teste: seuemail@teste.com
- Verifique a caixa de entrada e a pasta de spam

### 2. Verificar Logs
No Firebase Console → Authentication → Users, você pode ver:
- Tentativas de redefinição de senha
- Status dos envios

## Possíveis Problemas e Soluções

### Email não chega na caixa principal
1. **Verifique a pasta de Spam/Lixeira**
2. **Adicione o remetente aos contatos**
3. **Verifique se o email está correto no sistema**

### Erro "user-not-found"
- O email não está cadastrado no Firebase Authentication
- Verifique se o usuário foi criado corretamente

### Erro "too-many-requests"
- Limite de tentativas excedido
- Aguarde alguns minutos antes de tentar novamente

### Erro de rede
- Verifique a conexão com a internet
- Certifique-se de que o app tem permissão para acessar a rede

## Melhorias Implementadas

### Nova Tela de Redefinição
- Criada `ResetPasswordScreen.tsx` com interface melhorada
- Validação de email em tempo real
- Mensagens de erro detalhadas
- Instruções claras para o usuário

### Tratamento de Erros Melhorado
- Captura específica para cada tipo de erro
- Mensagens amigáveis para o usuário
- Opções para tentar novamente ou voltar

### Interface Responsiva
- Layout adaptável para diferentes tamanhos de tela
- Teclado não cobre os campos de formulário
- Indicadores de carregamento

## Próximos Passos

1. **Configurar o Firebase Console** conforme instruções acima
2. **Testar com emails reais**
3. **Monitorar os logs** para identificar problemas
4. **Considerar serviço de email personalizado** para produção

## Contato do Suporte Firebase
Se o problema persistir após a configuração:
- Documentação: [Firebase Authentication](https://firebase.google.com/docs/auth)
- Suporte: [Firebase Console](https://console.firebase.google.com)
