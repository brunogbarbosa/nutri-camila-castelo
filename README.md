# Camila Castelo — Nutricionista em Belém e online

Site institucional de Camila Castelo (@cmilacastelonutri), nutricionista
em Belém (PA) e online. Foco do perfil: emagrecer de forma leve e
saudável, sem abrir mão do que você gosta, com acompanhamento
nutricional individualizado e estratégias pensadas para a rotina —
saúde sem sofrimento, culpa ou comer pouco.

Base: template Editorial Oliva Premium (Next.js App Router, TypeScript,
fontes locais Cormorant Garamond + Instrument Sans), personalizado com
paleta verde-esmeralda profundo, preto de estúdio, marfim e dourado
suave (das fotos dela) e monograma CC. Nav sem sombra/gradiente escuro
no hero.

## Contato e pendências

- **TODO WhatsApp:** o link da bio do Instagram é um link curto
  (https://wa.me/message/U35344UNFBX7J1) que não expõe o número.
  Todos os CTAs apontam para esse link da bio. Confirmar o número com
  a profissional e, então, trocar `contactUrl`/`bookingLink` em
  `lib/site.ts` por `api.whatsapp.com/send?phone=...` com mensagens
  pré-preenchidas por modalidade.
- Pendências antes de divulgar: confirmar CRN, endereço/horários do
  atendimento presencial e detalhes do acompanhamento. Nenhum desses
  dados foi inventado no site.

## Desenvolvimento

```sh
npm ci
npm run dev
npm run build
npm run typecheck
```

## Deploy (Vercel)

1. Importe este repositório na Vercel (framework Next.js detectado automaticamente).
2. Nenhuma variável de ambiente é obrigatória. Opcional: `NEXT_PUBLIC_SITE_URL`
   com a URL pública final para metadados absolutos.
3. Deploy a partir da branch `main`.
