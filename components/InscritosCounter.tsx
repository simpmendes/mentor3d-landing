"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

// Busca a contagem real de respostas do Google Form via Apps Script.
// Só renderiza a partir de `site.counter.minimo` inscritos; em qualquer
// falha (endpoint vazio, rede, resposta inesperada) não mostra nada.
export function InscritosCounter() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    if (!site.counter.endpoint) return;
    fetch(site.counter.endpoint)
      .then((r) => r.json())
      .then((d) => {
        if (typeof d?.count === "number") setCount(d.count);
      })
      .catch(() => {});
  }, []);

  if (count === null || count < site.counter.minimo) return null;

  return (
    <span className="hero-count">{count} inscritos até agora</span>
  );
}
