# Mentor 3D — Landing de lançamento + pesquisa de opinião

Data: 2026-08-18

## Objetivo

Publicar a landing page "Landing Mentor3D" (design aprovado no Claude Design) no plano
free do Render, sem database, coletando os dados da pesquisa via Google Forms e com boa
indexação no Google.

## Decisões de arquitetura

1. **Next.js 15 (App Router) com `output: 'export'`** — gera site 100% estático em `out/`.
   - Publicado como **Static Site** no Render (free, sem hibernação, com CDN).
   - Um *web service* Node no plano free hiberna após 15 min → cold start ruim para SEO;
     por isso a exportação estática é a escolha.
2. **Sem database.** O formulário estilizado da página faz POST direto no endpoint
   `formResponse` de um Google Form (modo `no-cors`). As respostas caem na planilha do
   Google. IDs do form e dos campos ficam em `lib/google-form.ts` (o dono do site cola os
   IDs seguindo o README).
3. **Campos do formulário:** nome do estúdio/responsável, e-mail, telefone/WhatsApp,
   tecnologia principal (FDM / Resina / SLS / Multi-tecnologia), cidade/UF e um campo
   novo opcional: **"O que seria interessante ter no site?"** (sugestões — pesquisa de
   opinião).
4. **SEO:** `lang="pt-BR"`, metadata API (title/description/OG/Twitter), `app/sitemap.ts`,
   `app/robots.ts`, JSON-LD (Organization), fontes via `next/font` (sem FOUT), HTML
   semântico. URL base configurável em `lib/site.ts`.
5. **Fidelidade ao design:** cores, tipografia (Saira Condensed + Barlow), seções (nav,
   hero com SVG de circuito, benefícios em 2 colunas, "como vai funcionar" em 3 passos,
   formulário, FAQ em `<details>`, footer). Estilos inline do design convertidos para
   classes CSS globais (necessário para hover/focus e responsividade mobile).
6. **Deploy:** `render.yaml` (Blueprint) com static site; README em pt-BR com passo a
   passo do Google Form (obter `entry.*` IDs) e do deploy no Render via GitHub.

## Contador de inscritos (adicionado em 2026-08-18)

Contagem real de respostas do Google Form via Google Apps Script (`doGet` devolve
`{count}`), buscada no cliente por `components/InscritosCounter.tsx`. Só aparece a
partir de `site.counter.minimo` (20) inscritos; sem endpoint ou em falha, nada é
exibido — nenhum número fictício.

## Fora de escopo

- Backend próprio, database, autenticação, painel admin.
