import { site } from "@/lib/site";
import { LeadForm } from "@/components/LeadForm";

export default function Home() {
  return (
    <div style={{ minHeight: "100vh", background: "#FFFFFF" }}>
      <nav className="nav">
        <div className="container nav-inner">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={site.logoUrl} alt={site.name} className="nav-logo" />
          <a href="#lista" className="nav-cta">
            Entrar na lista
          </a>
        </div>
      </nav>

      <header className="hero">
        <svg
          viewBox="0 0 1200 420"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          className="hero-svg"
        >
          <g stroke="#C9DAF2" strokeWidth="1" fill="none">
            <path d="M0 60 H320 L360 100 H700" />
            <path d="M0 200 H180 L230 150 H520 L560 190 H1200" />
            <path d="M900 0 V90 L860 130 V420" />
            <path d="M1060 420 V300 L1010 250 H700" />
            <path d="M0 340 H420 L470 390 H1200" />
          </g>
          <g fill="#1668D8">
            <circle cx="360" cy="100" r="3.5" />
            <circle cx="560" cy="190" r="3.5" />
            <circle cx="860" cy="130" r="3.5" />
            <circle cx="470" cy="390" r="3.5" />
            <circle cx="1010" cy="250" r="3.5" />
          </g>
        </svg>
        <div className="container hero-inner">
          <div className="kicker">Lançamento · lista de acesso antecipado</div>
          <h1 className="hero-title">
            A rede credenciada de <span className="accent">impressão 3D</span>{" "}
            do Brasil
          </h1>
          <div className="hero-rule" />
          <p className="hero-lead">
            Clientes recebem cotações de estúdios validados, com pagamento
            retido até o aceite da peça. Estúdios recebem pedidos com
            especificação clara e produção previsível.
          </p>
          <div className="hero-actions">
            <a href="#lista" className="btn-primary">
              Registrar interesse
            </a>
            <span className="hero-count">
              {site.inscritos} inscritos até agora
            </span>
          </div>
        </div>
      </header>

      <section className="split" aria-label="Benefícios">
        <div className="container split-grid">
          <div>
            <div className="split-head">
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <circle
                  cx="7"
                  cy="7"
                  r="6"
                  fill="none"
                  stroke="#1668D8"
                  strokeWidth="1.8"
                />
              </svg>
              <span>Quem encomenda</span>
            </div>
            <ul className="split-list">
              <li>
                <strong>Rede homologada.</strong> Apenas estúdios avaliados por
                critérios técnicos.
              </li>
              <li>
                <strong>Pagamento retido.</strong> O valor só é liberado após o
                aceite da peça.
              </li>
              <li>
                <strong>FDM, SLA e SLS.</strong> Catálogo amplo de polímeros e
                acabamentos.
              </li>
              <li>
                <strong>Mediação técnica.</strong> Refação ou reembolso fora da
                especificação.
              </li>
            </ul>
          </div>
          <div>
            <div className="split-head">
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                <rect
                  x="1.6"
                  y="1.6"
                  width="10.8"
                  height="10.8"
                  fill="none"
                  stroke="#1668D8"
                  strokeWidth="1.8"
                />
              </svg>
              <span>Quem produz</span>
            </div>
            <ul className="split-list">
              <li>
                <strong>Pedidos qualificados.</strong> Especificação e intenção
                real de compra.
              </li>
              <li>
                <strong>Sem leilão de preço.</strong> Acabamento e prazo entram
                na conta.
              </li>
              <li>
                <strong>Recebimento garantido.</strong> Valor reservado antes da
                impressão.
              </li>
              <li>
                <strong>Acesso por seleção.</strong> Análise de parque de
                máquinas e portfólio.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="container steps" aria-label="Como vai funcionar">
        <div className="section-kicker">Como vai funcionar</div>
        <div className="steps-grid">
          <div className="step">
            <div className="step-num">01</div>
            <div className="step-title">Envio do projeto</div>
            <p>
              Arquivo .STL / .OBJ ou apenas a descrição da peça — modelagem
              também pode ser cotada.
            </p>
          </div>
          <div className="step">
            <div className="step-num">02</div>
            <div className="step-title">Cotação curada</div>
            <p>
              Propostas de estúdios homologados, com reputação e prazo
              declarados.
            </p>
          </div>
          <div className="step">
            <div className="step-num">03</div>
            <div className="step-title">Produção e aceite</div>
            <p>
              Acompanhamento do status e liberação do pagamento após validação.
            </p>
          </div>
        </div>
      </section>

      <section id="lista" className="signup">
        <div className="container signup-grid">
          <div>
            <h2 className="signup-title">
              Candidate seu estúdio à rede credenciada
            </h2>
            <p className="signup-lead">
              Estamos formando a primeira leva de estúdios credenciados.
              Registre seu interesse e avisamos assim que as vagas da sua região
              forem abertas.
            </p>
            <div className="signup-points">
              <div className="signup-point">
                <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                  <rect x="0" y="0" width="10" height="10" fill="#1668D8" />
                </svg>
                Sem cobrança nesta etapa
              </div>
              <div className="signup-point">
                <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                  <rect x="0" y="0" width="10" height="10" fill="#1668D8" />
                </svg>
                Estúdios passam por validação técnica
              </div>
              <div className="signup-point">
                <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                  <rect x="0" y="0" width="10" height="10" fill="#1668D8" />
                </svg>
                Um e-mail no lançamento, nada além disso
              </div>
            </div>
          </div>

          <LeadForm />
        </div>
      </section>

      <section aria-label="Dúvidas frequentes" style={{ borderTop: "1px solid #DDE4EE" }}>
        <div className="faq-wrap">
          <div className="section-kicker">Dúvidas frequentes</div>
          <div className="faq">
            <details>
              <summary>Entrar na lista tem algum custo?</summary>
              <p>
                Não. O cadastro apenas mede demanda e reserva prioridade de
                acesso. Planos e condições só serão apresentados no lançamento.
              </p>
            </details>
            <details>
              <summary>Como estúdios serão selecionados?</summary>
              <p>
                Por análise de parque de máquinas, precisão dimensional,
                acabamento e histórico de entregas. O acesso é limitado por
                região a cada ciclo.
              </p>
            </details>
            <details>
              <summary>Preciso ter o arquivo 3D pronto?</summary>
              <p>
                Não. Também será possível cotar modelagem e engenharia reversa
                com parceiros qualificados.
              </p>
            </details>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <span>Mentor 3D · fabricação digital sob demanda</span>
          <span>
            {site.email} · {site.phone}
          </span>
        </div>
      </footer>
    </div>
  );
}
