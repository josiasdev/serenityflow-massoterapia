# Contexto do Projeto Frontend: SerenityFlow Massoterapia

## Visão Geral

Este documento descreve o contexto técnico, decisões arquiteturais, regras de design e estratégias de integração da aplicação frontend web para a **SerenityFlow Massoterapia**, focada nos serviços prestados por **Rayssa Batista**.

O objetivo principal da aplicação é ser uma landing page de alta conversão, responsiva e elegante, permitindo que clientes em **Aracoiaba, Ceará** conheçam os serviços de massoterapia presencial e agendem horários de forma simples e direta pelo WhatsApp.

---

## Arquitetura & Stack Tecnológica

- **Framework Web**: `Next.js 14+` utilizando a estrutura moderna de **App Router** (`src/app/`).
- **Linguagem**: `TypeScript` para tipagem estática dos componentes, modelos de serviços e handlers de agendamento.
- **Gerenciamento de Fontes**: `next/font/google` importando as fontes *Playfair Display* (títulos sofisticados) e *Outfit* (texto corporal limpo e moderno).
- **Estilização**: CSS Puro com Variáveis Globais (`globals.css`) e componentes de animação de scroll em tempo de execução via `IntersectionObserver`.

---

## Estrutura de Componentes

| Componente | Tipo | Responsabilidade |
| :--- | :--- | :--- |
| `src/app/page.tsx` | Server Component | Ponto de entrada estático que renderiza o `PageClientWrapper`. |
| `PageClientWrapper.tsx` | Client Component | Orquestra o estado do modal de agendamento (`isBookingOpen` e `selectedService`) e carrega o `BookingModal` sob demanda via `next/dynamic`. |
| `Header.tsx` | Client Component | Barra de navegação superior fixa com estilo glassmorphism, menu responsivo mobile e CTA de agendamento. |
| `Hero.tsx` | Server/Client Component | Seção inicial com selo de localização ("Aracoiaba, CE"), logo da empresa (180px circular), título e botões primários. |
| `About.tsx` | Server Component | Apresentação profissional de Rayssa Batista com a foto de perfil circular em destaque (360px com borda dourada). |
| `Services.tsx` | Client Component | Grid dos 6 serviços principais com foto, badge informativa, descrição, preço e botão "Agendar este". |
| `PriceTable.tsx` | Client Component | Tabela comparativa completa de preços com ações de agendamento por linha. |
| `BookingModal.tsx` | Client Component (Dynamic) | Modal sobreposto com validação Zod, layout responsivo para celular e gerador de mensagem estruturada para WhatsApp. |
| `FloatingWhatsApp.tsx` | Client Component | Botão flutuante no canto inferior direito com animação de pulso para rápido agendamento. |
| `Footer.tsx` | Server Component | Informações de formas de pagamento (Pix/Dinheiro), localização e contatos finais. |
| `FadeInObserver.tsx` | Client Component | Observador de interseção DOM para animação suave de revelação de elementos na rolagem. |

---

## Tabela de Serviços e Valores Atualizados

| Serviço | Valor | Badge |
| :--- | :--- | :--- |
| Massagem Relaxante Completa | R$ 120 | Mais Pedida ★ |
| Relaxante + Ventosaterapia | R$ 90 | Alívio Profundo |
| Drenagem Linfática Abdômen | R$ 100 | Redução de Inchaço |
| Drenagem Linfática Completa | R$ 130 | Tabela Completa |
| Massagem Estética – Abdômen | R$ 110 | Modeladora |
| Liberação Miofascial + Ventosas | R$ 100 | Recuperação Muscular |
| Massagem com Pedras Quentes | R$ 110 | Experiência Premium |
| Limpeza de Pele | R$ 90 | Cuidado Facial |

---

## Integração com WhatsApp

- **Número Oficial**: `(85) 98673-1750` (`+5585986731750`).
- **Comportamento**: Ao submeter o formulário no `BookingModal`, a aplicação gera um payload `wa.me` com o seguinte formato sanitizado:

```text
✨ Agendamento - SerenityFlow Massoterapia ✨

👤 Nome: [Nome do Cliente]
💆‍♀️ Serviço: [Serviço Selecionado] (R$ X)
📅 Data Desejada: [DD/MM/AAAA]
⏰ Turno/Horário: [Manhã / Tarde / Noite / A combinar]
📍 Endereço/Bairro: [Bairro em Aracoiaba]
📝 Observações: [Detalhes adicionais]

Olá Rayssa, gostaria de verificar a disponibilidade para este agendamento! 😊
```

---

## Identidade Visual & Design System

- **Fundo Principal**: `#FAF6F0` (Creme suave e acolhedor)
- **Fundo Secundário**: `#E2D4C1` (Beige / Creme médio)
- **Texto Principal**: `#4A3F35` (Marrom escuro elegante)
- **Destaques & Acentos**: `#8C6D46` e `#C4A47C` (Dourado refinado)
- **WhatsApp Accent**: `#25D366` e `#1eb956` (Verde oficial com contraste)
- **Bordas Arredondadas**: Circulares (`50%`) para avatares e logos; `16px`/`20px` para cards e modais.
