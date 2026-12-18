# SerenityFlow Massoterapia: Landing Page (Next.js + TypeScript)

Este repositório contém o código-fonte da aplicação web da **SerenityFlow Massoterapia**, desenvolvida para apresentar os serviços de massoterapia oferecidos por **Rayssa Batista** em Aracoiaba, Ceará, e permitir o agendamento presencial de consultas via WhatsApp.

- Site em produção: [serenityflow-massoterapia.vercel.app](https://serenityflow-massoterapia.vercel.app)
- Instagram oficial: [@serenityflow_](https://www.instagram.com/serenityflow_/)
- Localização: [R. Juvenal Galeno, S/N - Aracoiaba, CE](https://maps.app.goo.gl/jhre7KrGbmn5Qp6X8)

---

## O Problema

Ao concluir o ensino médio integrado ao curso técnico em Massoterapia pela [Escola Estadual de Educação Profissional Doutor Salomão Alves de Moura](https://eeepsam.com.br) (Tv. Sólon Lima Verde, sn, Aracoiaba - CE, 62750-000), Rayssa Batista iniciou seu próprio empreendimento na área de terapias manuais e bem-estar.

O desafio inicial era transformar o atendimento divulgado apenas por redes sociais em uma presença digital profissional, centralizando informações sobre protocolos, valores, localização exata do espaço presencial e um fluxo rápido de agendamento para clientes locais.

## Proposta de Solução Tecnológica

Para atender a essa necessidade, **Josias Batista**, irmão de **Rayssa Batista**, desenvolveu esta landing page focada em performance, clareza e conversão:

- Apresentação clara dos serviços (incluindo Massagem Relaxante, Ventosaterapia, Drenagem Linfática, Liberação Miofascial, Pedras Quentes e Limpeza de Pele) com tabela de preços completa.
- Fluxo de agendamento interativo integrado ao WhatsApp, enviando os dados da sessão já formatados.
- Integração direta com o Google Maps para facilitar a chegada ao atendimento presencial em Aracoiaba, CE.
- Arquitetura leve em Next.js com TypeScript e deploy contínuo na Vercel.

---

## Tecnologias Utilizadas

- **Framework**: [Next.js 14+](https://nextjs.org/) (App Router)
- **Linguagem**: [TypeScript](https://www.typescriptlang.org/)
- **Estilização**: Vanilla CSS com Variáveis CSS Globais, Design System sob medida (Creme, Dourado e Marrom) e Glassmorphism
- **Tipografia**: `next/font/google` com as fontes *Playfair Display* (títulos) e *Outfit* (corpo de texto)
- **Otimização de Imagens**: Componente `next/image` com suporte a AVIF/WebP e carregamento estático
- **Validação**: [Zod](https://zod.dev/) para validação e sanitização dos campos do agendamento
- **Monitoramento e SEO**: `@vercel/speed-insights`, `robots.ts`, `sitemap.ts` e dados estruturados JSON-LD (`HealthAndBeautyBusiness`)
- **Deploy**: Otimizado para implantação na [Vercel](https://vercel.com/) com headers HTTP de segurança e CSP restrita

---

## Funcionalidades Principais

1. **Header Glassmorphic**: Navbar fixa translúcida com navegação suave para seções da página e botão direto de agendamento.
2. **Hero Section**: Apresentação da marca com a logo circular de 180px, selo de localização com link para o Google Maps (`R. Juvenal Galeno, S/N - Aracoiaba, CE`) e chamadas de ação.
3. **Seção Sobre Mim**: Perfil de Rayssa Batista com moldura circular destacada (360px) com borda dourada.
4. **Catálogo de Serviços**: Cards dinâmicos para cada protocolo com fotos em alta definição, preços atualizados e selos explicativos.
5. **Modal de Agendamento via WhatsApp**: Carregado sob demanda (`next/dynamic`) com validação via Zod, coletando Nome, Serviço, Data, Turno e Observações, gerando uma mensagem pré-formatada pronta para envio no WhatsApp **`(85) 98673-1750`**.
6. **Botão Flutuante de WhatsApp**: Botão fixado no canto inferior para rápida conversão.
7. **Tabela de Preços Completa**: Tabela organizada para consulta rápida de todos os valores.
8. **SEO e Segurança**: `robots.txt`, `sitemap.xml`, JSON-LD local, headers de segurança HTTP e Content Security Policy (CSP).

---

## Estrutura de Pastas

```
frontend/
├── public/                  # Assets estáticos (logo, foto de perfil e serviços)
├── src/
│   ├── app/
│   │   ├── globals.css      # Sistema de design, utilitários, temas e responsividade
│   │   ├── layout.tsx       # Root layout, fontes, JSON-LD e SpeedInsights
│   │   ├── page.tsx         # Server Component principal
│   │   ├── robots.ts        # Regras de indexação para buscadores
│   │   └── sitemap.ts       # Sitemap dinâmico
│   └── components/
│       ├── PageClientWrapper.tsx # Wrapper client com estado do modal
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

## Como Executar Localmente

### Pré-requisitos
- Node.js v18+ instalado
- npm ou pnpm

### Passos

1. Instale as dependências:
   ```bash
   npm install
   ```

2. Execute o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

3. Abra `http://localhost:3000` no seu navegador.
