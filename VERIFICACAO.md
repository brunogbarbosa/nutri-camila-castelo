# Verificação

- `npm ci`, `npm run build` e `npm run typecheck` executados localmente.
- Prints do hero desktop (1440×900) e mobile (390×844) gerados e
  inspecionados (nav sem sombra/gradiente no topo).
- `scripts/verify-site.cjs` adaptado para esta profissional (foto do hero,
  Instagram @cmilacastelonutri, CTAs para o link da bio
  wa.me/message/U35344UNFBX7J1, âncora #camila-castelo); requer
  Playwright/axe/sharp e o servidor de produção em 127.0.0.1:3000.
- Busca por identidades de profissionais anteriores sem ocorrências.

## Pendências antes de divulgar

- TODO: confirmar o número de WhatsApp (o link da bio é wa.me/message e
  não expõe o número), CRN, endereço/horários do atendimento presencial
  em Belém e detalhes do acompanhamento com a profissional.
