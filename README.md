# SerenityFlow Massoterapia — Landing Page (Next.js + TypeScript)

Este repositório contém o código-fonte da aplicação web da **SerenityFlow Massoterapia**, desenvolvida para apresentar os serviços de massoterapia oferecidos por **Rayssa Batista** (Atendimento Exclusivo a Domicílio em Aracoiaba, Ceará e região) e permitir o agendamento interativo de consultas via WhatsApp.

---

## 🛠 Tecnologias Utilizadas

- **Framework**: [Next.js 14+](https://nextjs.org/) (App Router)
- **Linguagem**: [TypeScript](https://www.typescriptlang.org/)
- **Estilização**: Vanilla CSS com Variáveis CSS Globais, Design System sob medida (Creme, Dourado e Marrom) e Glassmorphism
- **Tipografia**: `next/font/google` com as fontes *Playfair Display* (títulos) e *Outfit* (corpo de texto)
- **Otimização de Imagens**: Componente `next/image` para performance e carregamento estático
- **Deploy**: Otimizado para implantação na [Vercel](https://vercel.com/)

---

## ✨ Funcionalidades Principais

1. **Header Glassmorphic**: Navbar fixa translúcida com navegação suave para seções da página e botão direto de agendamento.
2. **Hero Section Impactante**: Apresentação da marca com a logo circular de 180px, selo de localização ("Aracoiaba, Ceará") e chamadas de ação.
3. **Seção Sobre Mim**: Perfil de Rayssa Batista com moldura circular destacada (360px) com borda dourada elegante.
4. **Catálogo de Serviços**: Cards dinâmicos para cada tipo de massagem com fotos em alta definição, preços atualizados e selos explicativos (*"Mais Pedida ★"*, *"Alívio Profundo"*, *"Recuperação Muscular"*, etc.).
5. **Modal de Agendamento via WhatsApp**: Formulário interativo que coleta Nome, Serviço, Data, Turno, Endereço e Observações, gerando uma mensagem pré-formatada pronta para envio no WhatsApp da Rayssa **`(85) 98673-1750`**.
6. **Botão Flutuante de WhatsApp**: Botão fixado no canto inferior com animação *pulse* para rápida conversão.
7. **Tabela de Preços Completa**: Tabela organizada para rápida consulta de todos os valores.

---

## 📁 Estrutura de Pastas

```
frontend/
├── public/                  # Assets estáticos (logo, foto de perfil e serviços)
├── src/
│   ├── app/
│   │   ├── globals.css      # Sistema de design, utilitários, temas e responsividade
│   │   ├── layout.tsx       # Root layout com configuração das fontes do Google Fonts
│   │   └── page.tsx         # Montagem da página principal e gerenciamento de estado do modal
│   └── components/
│       ├── Header.tsx       # Barra de navegação glassmorphic
│       ├── Hero.tsx         # Seção principal com logo e CTAs
│       ├── About.tsx        # Apresentação profissional com foto circular
│       ├── Services.tsx     # Grid de cards dos serviços com triggers de agendamento
│       ├── PriceTable.tsx   # Tabela de preços estendida
│       ├── Footer.tsx       # Rodapé com dados de localização e formas de pagamento
│       ├── BookingModal.tsx # Formulário modal com integração ao WhatsApp
│       ├── FloatingWhatsApp.tsx # Botão flutuante para agendamento
│       └── FadeInObserver.tsx   # Client component para animação scroll fade-in
├── CONTEXT.md               # Contexto arquitetural e decisões de design do frontend
├── package.json             # Dependências do projeto
└── tsconfig.json            # Configuração do TypeScript
```

---

## 🚀 Como Executar Localmente

### Pré-requisitos
- Node.js v18+ instalado
- npm ou pnpm

### Passos

1. Entre no diretório `frontend`:
   ```bash
   cd frontend
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Execute o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

4. Abra `http://localhost:3000` no seu navegador.

---

## 📦 Build para Produção

Para testar a compilação final e verificação de tipos TypeScript:

```bash
npm run build
npm run start
```

---

## 🏷️ Nome Sugerido para o Repositório no GitHub

Ao criar o repositório no GitHub para subir o projeto da Landing Page, recomendamos um dos seguintes nomes:

- **`serenityflow-massoterapia`** *(Recomendado — Nome da marca)*
- **`rayssa-batista-massoterapia`**
- **`catalogo-rayssa-batista`**

---

## 🌐 Passo a Passo para Subir APENAS a pasta `frontend` no GitHub e Vercel

### Passo 1: Criar o Repositório no GitHub
1. Acesse o [GitHub](https://github.com/new) e clique em **New Repository**.
2. Digite o nome: **`serenityflow-massoterapia`**.
3. Deixe o repositório como **Público** (ou Privado) e **não** marque para inicializar com README (pois já temos este arquivo).
4. Clique em **Create repository**.

### Passo 2: Subir o código da pasta `frontend`
Abra o terminal dentro da pasta `frontend`:

```bash
cd "/home/josias/Projetos/catalogo rayssa/frontend"

# 1. Inicializar o repositório Git isolado na pasta frontend
git init

# 2. Adicionar todos os arquivos da landing page
git add .

# 3. Criar o commit inicial
git commit -m "feat: landing page SerenityFlow em Next.js com agendamento via WhatsApp"

# 4. Alterar a branch principal para main
git branch -M main

# 5. Adicionar o link do seu novo repositório GitHub (substitua SEU-USUARIO pelo seu usuário do GitHub)
git remote add origin https://github.com/SEU-USUARIO/serenityflow-massoterapia.git

# 6. Enviar para o GitHub
git push -u origin main
```

---

### Passo 3: Fazer o Deploy Gratuito na Vercel

1. Acesse o [Vercel Dashboard](https://vercel.com/new) e faça login com sua conta do GitHub.
2. Clique em **"Add New..." > "Project"**.
3. Na lista de repositórios, encontre **`serenityflow-massoterapia`** e clique em **Import**.
4. Na tela de configuração:
   - **Framework Preset**: O Vercel detectará automaticamente **Next.js**.
   - **Root Directory**: Como você subiu apenas a pasta `frontend`, deixe como `./` (raiz).
5. Clique no botão **Deploy**.
6. Em menos de 1 minuto, a Vercel vai gerar o seu link oficial (ex: `https://serenityflow-massoterapia.vercel.app`)! 🎉
