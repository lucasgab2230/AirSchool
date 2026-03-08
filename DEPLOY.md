# Guia de Deploy na Vercel

## 📋 Pré-requisitos

1. Conta no [GitHub](https://github.com/)
2. Conta na [Vercel](https://vercel.com/)

---

## 🚀 Passo a Passo

### 1. Fazer Deploy na Vercel

#### Opção A: Via Interface Web

1. Acesse [vercel.com](https://vercel.com/)
2. Clique em "Add New..." → "Project"
3. Importe do GitHub:
   - Conecte sua conta do GitHub
   - Selecione o repositório do AirSchool
4. Configure o projeto:
   - Framework Preset: Next.js
   - Root Directory: ./
5. Clique em "Deploy"

#### Opção B: Via CLI

```bash
# Instale a Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel
```

---

### Configurações de Build

- **Build Command:** `next build`
- **Output Directory:** `.next`
- **Install Command:** `npm install`

---

## 📊 Monitoramento

### Logs

Acesse o dashboard da Vercel para ver:

- Logs de build
- Logs de runtime
- Métricas de performance

### Analytics

A Vercel oferece:

- Analytics automático
- Web Vitals
- Tempo de carregamento

---

## 🔄 Atualizações

Para atualizar o deploy:

1. Faça push para o GitHub
2. A Vercel detecta automaticamente
3. Novo deploy é iniciado

---

## 🆘 Troubleshooting

### Build Falhou

```bash
# Verifique se o build funciona localmente
npm run build
```

1. Verifique os logs na Vercel

---

## 💡 Dicas

1. Use a Vercel CLI para testar localmente:

   ```bash
   vercel dev
   ```

2. Configure domínio customizado nas configurações do projeto

3. Use Preview Deployments para testar antes de ir para produção

---

## 📚 Recursos

- [Documentação Vercel](https://vercel.com/docs)
- [Next.js na Vercel](https://nextjs.org/docs/deployment)
