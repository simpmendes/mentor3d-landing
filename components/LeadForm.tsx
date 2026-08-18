"use client";

import { useState, type FormEvent } from "react";
import { submitToGoogleForms } from "@/lib/google-form";

const TECNOLOGIAS = ["FDM", "Resina (SLA/DLP)", "SLS", "Multi-tecnologia"];

export function LeadForm() {
  const [enviado, setEnviado] = useState(false);
  const [enviando, setEnviando] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (enviando) return;
    setEnviando(true);
    const data = new FormData(e.currentTarget);
    await submitToGoogleForms({
      nome: String(data.get("nome") ?? ""),
      email: String(data.get("email") ?? ""),
      telefone: String(data.get("telefone") ?? ""),
      tecnologia: String(data.get("tecnologia") ?? ""),
      cidade: String(data.get("cidade") ?? ""),
      sugestao: String(data.get("sugestao") ?? ""),
    });
    setEnviado(true);
  }

  if (enviado) {
    return (
      <div className="form-card">
        <div className="form-success" role="status">
          <div className="form-success-title">Interesse registrado</div>
          <div className="form-success-text">
            Você está na lista. Enviaremos um único aviso quando o acesso
            abrir. Obrigado também pelas sugestões — elas orientam o que vamos
            construir primeiro.
          </div>
        </div>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={onSubmit}>
      <div className="field">
        <label htmlFor="nome">Nome do estúdio / responsável</label>
        <input
          id="nome"
          name="nome"
          required
          placeholder="Ex.: Vetor Prototipagem"
        />
      </div>
      <div className="field">
        <label htmlFor="email">E-mail</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="voce@email.com"
        />
      </div>
      <div className="field">
        <label htmlFor="telefone">Telefone / WhatsApp</label>
        <input
          id="telefone"
          name="telefone"
          type="tel"
          required
          placeholder="(11) 90000-0000"
        />
      </div>
      <div className="field">
        <label htmlFor="tecnologia">Tecnologia principal do seu parque</label>
        <select id="tecnologia" name="tecnologia" defaultValue={TECNOLOGIAS[0]}>
          {TECNOLOGIAS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="cidade">Cidade / UF</label>
        <input id="cidade" name="cidade" placeholder="São Paulo, SP" />
      </div>
      <div className="field">
        <label htmlFor="sugestao">
          O que seria interessante ter no site? (opcional)
        </label>
        <textarea
          id="sugestao"
          name="sugestao"
          placeholder="Conte o que não pode faltar: calculadora de orçamento, biblioteca de materiais, chat com o estúdio..."
        />
      </div>
      <button type="submit" className="btn-primary" disabled={enviando}>
        {enviando ? "Enviando..." : "Registrar interesse"}
      </button>
      <div className="form-note">
        Usamos seus dados apenas para avisar sobre o lançamento.
      </div>
    </form>
  );
}
