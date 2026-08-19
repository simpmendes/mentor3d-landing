# Mentor 3D — Landing page de lançamento

Landing page de lançamento + pesquisa de opinião da **Mentor 3D** (rede credenciada de
impressão 3D). Construída em **Next.js** com **exportação estática** — sem database,
publicável de graça no **Render** como *Static Site* (sem hibernação, com CDN).

As respostas do formulário (interesse + sugestões) vão direto para um **Google Form**
seu e aparecem na planilha vinculada.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

## 1) Configurar o Google Forms (obrigatório antes de publicar)

O formulário da página envia as respostas para um Google Form via POST. Você precisa
criar o form uma única vez e colar os IDs em [lib/google-form.ts](lib/google-form.ts):

1. Acesse [forms.google.com](https://forms.google.com) e crie um formulário com **6
   perguntas**, todas do tipo **"Resposta curta"** (a última pode ser **"Parágrafo"**):
   1. Nome do estúdio / responsável
   2. E-mail
   3. Telefone / WhatsApp
   4. Tecnologia principal
   5. Cidade / UF
   6. O que seria interessante ter no site?
   - Deixe todas como **não obrigatórias** no Google (a validação já acontece na página).
2. Clique em **Enviar** → aba de **link** → copie a URL. Ela tem o formato:
   `https://docs.google.com/forms/d/e/XXXXXXXX/viewform`
   O trecho `XXXXXXXX` é o **formId** — cole em `googleForm.formId`.
3. Descubra o `entry.NNNNNNN` de cada pergunta:
   - No formulário, clique em **⋮ → "Gerar link preenchido automaticamente"**.
   - Preencha cada campo com um texto reconhecível (ex.: "nome", "email"...) e clique
     em **Copiar link**.
   - O link copiado contém `entry.1234567=nome&entry.7654321=email...` — copie cada
     `entry.NNNNNNN` para o campo correspondente em `googleForm.entries`.
4. Rode `npm run dev`, envie um teste pela página e confira se a resposta apareceu na
   aba **Respostas** do Google Form. Vincule uma planilha (ícone do Sheets) para
   acompanhar tudo em uma tabela.

> Enquanto o `formId` não for configurado, o formulário mostra a tela de sucesso mas
> apenas registra um aviso no console — nada é enviado.

## 1.1) Contador de inscritos (real, aparece a partir de 20)

O hero mostra "X inscritos até agora" com a contagem **real** de respostas do Google
Form — mas só quando houver **20 ou mais** (regra em `site.counter.minimo`). Abaixo
disso, nada aparece. Para ligar:

1. Abra seu formulário no [Google Forms](https://forms.google.com) (modo edição) →
   menu **⋮ → Editor de script** (abre o Apps Script já vinculado ao form).
2. Apague o conteúdo e cole:

   ```js
   function doGet() {
     const count = FormApp.getActiveForm().getResponses().length;
     return ContentService.createTextOutput(
       JSON.stringify({ count: count })
     ).setMimeType(ContentService.MimeType.JSON);
   }
   ```

3. Clique em **Implantar → Nova implantação → ⚙️ App da Web**:
   - **Executar como:** Eu
   - **Quem pode acessar:** Qualquer pessoa
   - Autorize quando o Google pedir e copie a **URL do app da Web** (termina em `/exec`).
4. Cole essa URL em `counter.endpoint` no [lib/site.ts](lib/site.ts) e faça novo
   build/deploy.

Teste rápido: abra a URL `/exec` no navegador — deve responder `{"count":N}`.

> Se editar o script depois, é preciso **Implantar → Gerenciar implantações → editar →
> Nova versão** para a URL refletir a mudança.

## 2) Publicar no Render (plano free)

1. Crie um repositório no GitHub e envie este projeto:

```bash
git remote add origin https://github.com/SEU_USUARIO/mentor3d-landing.git
git push -u origin main
```

2. No [dashboard do Render](https://dashboard.render.com): **New → Blueprint**, conecte
   o repositório — o [render.yaml](render.yaml) já define tudo (Static Site, build
   `npm ci && npm run build`, pasta `out/`).
   - Alternativa manual: **New → Static Site**, build command `npm ci && npm run build`,
     publish directory `out`.
3. Após o primeiro deploy, copie a URL gerada (ex.: `https://mentor3d-landing.onrender.com`)
   e atualize:
   - `NEXT_PUBLIC_SITE_URL` no `render.yaml` (ou nas env vars do serviço), e
   - o fallback em [lib/site.ts](lib/site.ts).
   Faça novo deploy — isso corrige canonical, sitemap e Open Graph para a URL real.

*Static Sites no Render são gratuitos e não hibernam (diferente dos web services do
plano free) — melhor para SEO e para a primeira visita.*

## 3) SEO — depois de publicar

- Cadastre o site no [Google Search Console](https://search.google.com/search-console)
  e envie o sitemap: `https://SUA-URL/sitemap.xml`.
- Title, description, keywords, Open Graph e JSON-LD já estão configurados em
  [app/layout.tsx](app/layout.tsx) / [lib/site.ts](lib/site.ts) — edite os textos por lá.

## Onde editar o conteúdo

| O quê | Onde |
| --- | --- |
| Textos e seções da página | [app/page.tsx](app/page.tsx) |
| Formulário e campos | [components/LeadForm.tsx](components/LeadForm.tsx) |
| IDs do Google Form | [lib/google-form.ts](lib/google-form.ts) |
| Título/descrição/SEO, contato, contador de inscritos | [lib/site.ts](lib/site.ts) |
| Cores e estilos | [app/globals.css](app/globals.css) |
