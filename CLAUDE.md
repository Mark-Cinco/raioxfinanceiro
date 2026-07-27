# Raio-X Financeiro MARK V — Contexto do Projeto

## O que é este projeto

Este é o código-fonte do **Raio-X Financeiro MARK V**, um software de diagnóstico financeiro self-service que funciona como tripwire de captação de leads para a MARK V (consultoria de finanças, controladoria, precificação e conselho consultivo financeiro para PMEs).

O produto é uma aplicação web onde o usuário:
1. Responde 20 perguntas sobre a maturidade financeira da empresa dele
2. Vê seu score e radar gratuitamente na tela
3. Paga R$ 29,90 para receber o relatório completo em PDF
4. É direcionado a um upsell de R$ 497 (Sessão Estratégica de 1h com Lucas Minucci)

## Quem é o público-alvo

Donos de PME brasileira (faturamento até R$ 20M/ano) que sabem que a gestão financeira deles não está organizada mas não sabem exatamente o tamanho do problema. Linguagem do produto deve ser técnica mas acessível, zero jargão corporativo desnecessário, zero linguagem de coach ou influencer de finanças.

## Posicionamento e tom

O MARK V é uma empresa de especialista sênior em finanças. O software precisa transmitir isso em cada tela. Referências visuais de posicionamento:
- Linear (linear.app) — minimalismo, dark mode, densidade informacional alta
- Vercel — tipografia forte, layout limpo
- Stripe — clareza e profissionalismo

**NÃO queremos:**
- Estética "coach de finanças no Instagram" (gradientes coloridos, emojis em excesso, ilustrações infantis)
- Estética "consultoria corporativa dos anos 2010" (stock photos de aperto de mão, azul corporativo)
- Tom motivacional ("vamos juntos transformar sua empresa!")

## Stack técnico obrigatório

- **Framework:** Next.js 14+ (App Router, não Pages Router)
- **Linguagem:** TypeScript (strict mode)
- **Estilo:** Tailwind CSS
- **Banco de dados + Auth + Storage:** Supabase
- **Deploy:** Vercel
- **Gateway de pagamento:** Asaas (não é Stripe, atenção)
- **Geração de PDF:** HTML template + Playwright (usar `@sparticuz/chromium` para rodar no Vercel serverless)
- **Envio de e-mail:** Resend (a definir depois, deixar abstraído)
- **Analytics:** PostHog (a definir depois, deixar abstraído)
- **Componentes UI:** componentes próprios em `src/components/ui/` (Radix + cva + cn, estilo shadcn mas hand-rolled), tokenizados com o Design System MARK V

## Identidade visual MARK V (Design System Compass)

O app usa o **Design System MARK V do compass_mk2** como fonte única dos fundamentos visuais. Não reinventar cor, tipo, espaço, raio, sombra ou charts.

- **Fonte única de hex (CSS):** `src/styles/tokens.css` — espelho 1:1 de `compass_mk2/src/styles/tokens.css`. Escalas `--markv-*` (primary/secondary/success/warning/danger/neutral/surface/text/dark), aliases semânticos, `--markv-gradient` (só em hero) e `--markv-deck-*` (relatórios/decks = superfície escura).
- **Fonte única de hex (TS):** `src/lib/brand/tokens.ts` — valores RESOLVIDOS para superfícies fora do app (PDF via Playwright e e-mail). Sincronizar manualmente com tokens.css ao alterar.
- **Faixas de score:** mapeamento canônico em `src/lib/brand/tokens.ts` (`FAIXA_HEX`) e `src/lib/brand/faixas.ts` (classes Tailwind). vermelho→danger, laranja→warning, amarelo→secondary (sand), verde→primary.
- **Proibido hex fora dessas duas fontes.**
- **Tema:** dark-only fixo — `data-theme="dark"` estampado estaticamente no `<html>` (layout.tsx), ativando o bloco dark de tokens.css/charts.css. Sem toggle.
- **Tipografia:** display = **Gontserrat** (200/700/800/900), body = **Inter** (400-700), via `@font-face` locais (`src/styles/fonts.css` + `public/fonts/*.ttf`). Proibido fallback Arial ou apagar @font-face. Gontserrat NÃO tem pesos 400-600 (não usar `font-semibold` em headings). Wordmark MARK V = `.markv-wordmark`.
- **Espaço/raio/sombra/motion:** `src/styles/spacing.css`. Raio canônico 8px (`--markv-radius`, definido em tokens.css). Sombras `shadow-markv-*`. Motion 120-280ms sem bounce.
- **Data-viz:** `src/styles/charts.css` (`--markv-chart-*`). O radar web (recharts) consome `var(--markv-chart-*)`.
- **Classes Tailwind `markv-*`:** geradas por `tailwind.config.ts` (carregado via `@config` no globals.css). Trios soft (`-soft`/`-soft-fg`/`-soft-border`) e `-accent` para badges/chips/status.
- **Ícones:** Lucide (stroke ~1.75, 14-20px). Sem emoji/unicode como ícone, sem SVG inline à mão.
- **Logos:** `public/brand/*.png` via componente `src/components/ui/markv-logo.tsx`.
- Tocar tokens/fontes/escalas só com pedido explícito; mudança exige screenshot comparativo.

Melhoria futura registrada: extrair as 12 seções da landing (`src/app/(marketing)/page.tsx`) para componentes.

## Estrutura de dados do diagnóstico

O diagnóstico tem exatamente 5 áreas, com pesos fixos:

| Área | Peso |
|---|---|
| Gestão Financeira & Caixa | 30% |
| Precificação & Receita | 25% |
| Vendas & Previsibilidade | 15% |
| Operação & Margem | 15% |
| Governança & Decisão | 15% |

Cada área tem 4 perguntas. Total: 20 perguntas.

Cada pergunta tem 4 alternativas valendo **0, 3, 7 ou 10 pontos** (escala não-linear proposital).

**Cálculo do score:**
1. Score de cada área = média das 4 perguntas daquela área, multiplicada por 10 (escala 0-100)
2. Score geral = soma ponderada dos scores das áreas usando os pesos acima (já resulta em 0-100)

**Faixas de score:**
- 0-25: "Empresa apagando incêndio" (crítico, vermelho)
- 26-50: "Empresa funcionando no improviso" (frágil, laranja)
- 51-75: "Empresa com base, sem método" (em construção, amarelo)
- 76-100: "Empresa madura, pronta pra escalar com método" (maduro, verde)

## Estrutura de diretórios esperada

```
src/
├── app/
│   ├── (marketing)/
│   │   └── page.tsx              # Landing page
│   ├── diagnostico/
│   │   ├── page.tsx              # Formulário de perguntas
│   │   └── resultado/
│   │       └── page.tsx          # Tela de resultado (score + radar)
│   ├── pagamento/
│   │   └── page.tsx              # Checkout Asaas
│   ├── relatorio/
│   │   └── [id]/
│   │       └── page.tsx          # Relatório completo (pós-pagamento)
│   ├── api/
│   │   ├── diagnostico/
│   │   │   └── route.ts          # Salvar respostas no Supabase
│   │   ├── pagamento/
│   │   │   ├── route.ts          # Criar cobrança Asaas
│   │   │   └── webhook/
│   │   │       └── route.ts      # Webhook confirmação Asaas
│   │   └── relatorio/
│   │       └── route.ts          # Gerar PDF via Playwright
│   ├── layout.tsx                # Layout raiz
│   └── globals.css               # Estilos globais + Tailwind
├── components/
│   ├── ui/                       # shadcn/ui components
│   ├── diagnostico/              # Componentes do formulário
│   ├── resultado/                # Componentes do resultado (radar, score)
│   └── layout/                   # Header, Footer, Container
├── lib/
│   ├── supabase/
│   │   ├── client.ts             # Supabase browser client
│   │   └── server.ts             # Supabase server client
│   ├── asaas/
│   │   └── client.ts             # Asaas API client
│   ├── scoring/
│   │   └── calculator.ts         # Lógica de cálculo de score
│   ├── questions/
│   │   └── data.ts               # As 20 perguntas e alternativas
│   └── utils.ts                  # Utilitários gerais (cn, formatters)
├── styles/                       # Design System MARK V (espelho do compass_mk2)
│   ├── tokens.css                # FONTE ÚNICA de hex (cores, gradiente, deck)
│   ├── fonts.css                 # @font-face Gontserrat + Inter (public/fonts)
│   ├── typography.css            # Famílias, escala, pesos, tracking
│   ├── spacing.css               # Espaço, raio, sombra, motion
│   └── charts.css                # Tokens de data-viz (--markv-chart-*)
└── types/
    └── index.ts                  # Tipos TypeScript do domínio
```

Nota: o template real do PDF vive em `src/app/api/pdf/template/[id]/_components/`
(14 páginas em template strings com style inline, consumindo `src/lib/brand/tokens.ts`).

## Variáveis de ambiente necessárias

```
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Asaas
ASAAS_API_KEY=
ASAAS_WEBHOOK_SECRET=
NEXT_PUBLIC_ASAAS_ENV=sandbox

# Resend (e-mail)
RESEND_API_KEY=

# PostHog (analytics)
NEXT_PUBLIC_POSTHOG_KEY=
NEXT_PUBLIC_POSTHOG_HOST=

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```
