// Configurações gerais do site — edite aqui, sem tocar nos componentes.

export const site = {
  name: "Mentor 3D",
  title: "Mentor 3D — A rede credenciada de impressão 3D do Brasil",
  description:
    "Marketplace de impressão 3D com estúdios homologados: cotações de FDM, SLA e SLS com pagamento retido até o aceite da peça. Entre na lista de acesso antecipado.",
  // Troque pela URL final do Render (ex.: https://mentor3d.onrender.com) ou domínio próprio.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://mentor3d-landing.onrender.com",
  email: "mentor3dhub@gmail.com",
  phone: "(11) 94745-0256",
  logoUrl: "https://cdn.awsli.com.br/3003/3003001/logo/logotipo-lzzy2621i0.png",
  // Contador real de inscritos no hero ("X inscritos até agora").
  // `endpoint` é a URL /exec do Google Apps Script vinculado ao seu Google Form
  // (passo a passo no README, seção "Contador de inscritos"). Enquanto vazio,
  // ou enquanto a contagem for menor que `minimo`, nada é exibido.
  counter: {
    endpoint:
      "https://script.google.com/macros/s/AKfycbyymeBNEKKI6Lmlt3Eb67nnk-829xbADfxo8pQ7h356qNLy7q4txH0kPvTDLMB4M2vlTA/exec",
    minimo: 20,
  },
  keywords: [
    "impressão 3D",
    "serviço de impressão 3D",
    "marketplace impressão 3D",
    "prototipagem rápida",
    "FDM",
    "SLA",
    "SLS",
    "impressão 3D sob demanda",
    "Mentor 3D",
  ],
};
