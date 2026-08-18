// Integração com o Google Forms (sem database).
//
// O formulário da página envia as respostas direto para um Google Form seu,
// e elas aparecem na aba "Respostas" / planilha vinculada.
//
// COMO CONFIGURAR (detalhes no README.md, seção "Google Forms"):
// 1. Crie um Google Form com 6 perguntas do tipo "Resposta curta" (a de
//    sugestões pode ser "Parágrafo"), na ordem que preferir.
// 2. Pegue o ID do form pela URL de envio pública:
//    https://docs.google.com/forms/d/e/<ESTE_TRECHO_É_O_FORM_ID>/viewform
// 3. Descubra o "entry.XXXXXXX" de cada pergunta usando o link pré-preenchido
//    (⋮ → "Gerar link preenchido automaticamente") e cole abaixo.

export const googleForm = {
  formId: "1FAIpQLSdNZTKkkKvk119q3yviDOrMA1z7RX5btanEEFSkCrSpcRCOeg",
  entries: {
    nome: "entry.681959480",
    email: "entry.1009816679",
    telefone: "entry.433855355",
    tecnologia: "entry.1799829271",
    cidade: "entry.903369504",
    sugestao: "entry.274536710",
  },
} as const;

export type FormFields = { [K in keyof typeof googleForm.entries]: string };

export const isFormConfigured = !googleForm.formId.startsWith("COLE_AQUI");

export function submitToGoogleForms(fields: FormFields): Promise<void> {
  if (!isFormConfigured) {
    console.warn(
      "[Mentor3D] Google Form ainda não configurado em lib/google-form.ts — resposta não enviada."
    );
    return Promise.resolve();
  }
  const body = new URLSearchParams();
  (Object.keys(fields) as (keyof FormFields)[]).forEach((key) => {
    if (fields[key]) body.append(googleForm.entries[key], fields[key]);
  });
  // `no-cors`: o Google não devolve CORS headers, mas o POST é aceito normalmente.
  return fetch(
    `https://docs.google.com/forms/d/e/${googleForm.formId}/formResponse`,
    {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
    }
  ).then(
    () => undefined,
    () => undefined // falha de rede não deve travar a UI de sucesso
  );
}
