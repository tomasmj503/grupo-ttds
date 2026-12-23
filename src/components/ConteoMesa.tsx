"use client";

import { useEffect } from "react";

const FORMATO = /^[2-9A-HJ-NP-Z]{10}$/;

/**
 * Cuenta las entradas desde los habladores de mesa. La tarjeta abre /?m=CODIGO: se avisa a la app de visitas
 * (solo el código, ningún dato de la persona) y se limpia la dirección, para no contar dos veces al recargar.
 */
export default function ConteoMesa() {
  useEffect(() => {
    const url = new URL(window.location.href);
    const codigo = url.searchParams.get("m")?.toUpperCase();
    if (!codigo) return;
    url.searchParams.delete("m");
    window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
    if (!FORMATO.test(codigo)) return;
    const destino = `https://visitas.jutilabs.com/h/${codigo}`;
    try {
      if (navigator.sendBeacon?.(destino)) return;
      void fetch(destino, { method: "POST", mode: "no-cors", keepalive: true }).catch(() => {});
    } catch {
      // Si el aviso falla, la web sigue normal.
    }
  }, []);
  return null;
}
