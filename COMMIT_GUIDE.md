# Guia para Subir Alterações Manualmente para o GitHub

## Arquivos Modificados/Criados

### 🆕 Novos Arquivos:
1. `src/screens/ResetPasswordScreen.tsx`
2. `FIREBASE_EMAIL_SETUP.md`
3. `COMMIT_GUIDE.md` (este arquivo)

### 📝 Arquivos Modificados:
1. `src/screens/LoginScreen.tsx`
2. `src/navigation/AppNavigator.tsx`
3. `package.json` (dependências atualizadas)
4. `package-lock.json` (versões atualizadas)

## Opções para Subir as Alterações

### Opção 1: Usar GitHub Desktop (Recomendado)
1. **Abra o GitHub Desktop**
2. **Selecione o repositório** `react_native`
3. **Você verá todas as alterações listadas**
4. **Marque todos os arquivos** para commit
5. **No campo "Summary", digite:**
   ```
   feat: implementar funcionalidade de redefinição de senha
   ```
6. **No campo "Description", digite:**
   ```
   - Criar ResetPasswordScreen.tsx com interface moderna
   - Adicionar navegação para tela de redefinição
   - Implementar tratamento detalhado de erros
   - Adicionar documentação de configuração do Firebase
   - Atualizar dependências do projeto
   - Melhorar experiência do usuário na recuperação de senha
   ```
7. **Clique em "Commit to main"**
8. **Clique em "Push origin"** para subir para o GitHub

### Opção 2: Usar VS Code com Git Integration
1. **Abra o VS Code**
2. **Vá para a aba "Source Control"** (ícone de branch no lado esquerdo)
3. **Você verá todos os arquivos alterados**
4. **Clique no ícone "+"** ao lado de "Changes" para staging todos os arquivos
5. **Digite a mensagem de commit:**
   ```
   feat: implementar funcionalidade de redefinição de senha
   
   - Criar ResetPasswordScreen.tsx com interface moderna
   - Adicionar navegação para tela de redefinição
   - Implementar tratamento detalhado de erros
   - Adicionar documentação de configuração do Firebase
   - Atualizar dependências do projeto
   - Melhorar experiência do usuário na recuperação de senha
   ```
6. **Clique no ícone de check** para fazer o commit
7. **Clique em "Sync Changes"** ou "Push" para subir

### Opção 3: Via Web do GitHub (Upload Individual)
Se as outras opções não funcionarem:

1. **Acesse seu repositório no GitHub**
2. **Clique em "Upload files"**
3. **Arraste os arquivos ou clique para selecionar:**

#### 📁 Arquivos para upload:
```
src/screens/ResetPasswordScreen.tsx
src/screens/LoginScreen.tsx
src/navigation/AppNavigator.tsx
FIREBASE_EMAIL_SETUP.md
package.json
package-lock.json
```

4. **No campo de commit message:**
   ```
   feat: implementar funcionalidade de redefinição de senha
   
   - Criar ResetPasswordScreen.tsx com interface moderna
   - Adicionar navegação para tela de redefinição
   - Implementar tratamento detalhado de erros
   - Adicionar documentação de configuração do Firebase
   - Atualizar dependências do projeto
   - Melhorar experiência do usuário na recuperação de senha
   ```
5. **Clique em "Commit changes"**

### Opção 4: Instalar Git e Usar Linha de Comando
Se preferir instalar o Git:

1. **Baixe em:** https://git-scm.com/download/win
2. **Instale com configurações padrão**
3. **Reinicie o terminal/VS Code**
4. **Execute:**
   ```bash
   cd C:\Users\aluno\Documents\react_native
   git add .
   git commit -m "feat: implementar funcionalidade de redefinição de senha
   
   - Criar ResetPasswordScreen.tsx com interface moderna
   - Adicionar navegação para tela de redefinição
   - Implementar tratamento detalhado de erros
   - Adicionar documentação de configuração do Firebase
   - Atualizar dependências do projeto
   - Melhorar experiência do usuário na recuperação de senha"
   git push origin main
   ```

## Resumo das Alterações

### ✅ Funcionalidades Implementadas:
- **Tela de redefinição de senha** completa e responsiva
- **Navegação integrada** entre login e redefinição
- **Tratamento de erros** detalhado e amigável
- **Documentação completa** para configuração do Firebase
- **Dependências atualizadas** e seguras

### 📋 Arquivos Principais:
- `ResetPasswordScreen.tsx` - Nova tela de redefinição
- `LoginScreen.tsx` - Atualizado com navegação
- `AppNavigator.tsx` - Configuração de rotas
- `FIREBASE_EMAIL_SETUP.md` - Guia de configuração

## Recomendação
**Use a Opção 1 (GitHub Desktop)** se tiver instalado, ou **Opção 2 (VS Code)** que geralmente já tem integração com Git.

Qualquer dúvida, pode me perguntar!
