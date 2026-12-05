"use client";

import { useSyncExternalStore } from "react";

/** Pantallas táctiles sin puntero fino: celulares y tablets */
const TOUCH_QUERY = "(hover: none) and (pointer: coarse)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(TOUCH_QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

/**
 * `target` para los enlaces de WhatsApp (wa.me).
 * - Computador: pestaña nueva ("_blank"), para que el sitio siga abierto junto a WhatsApp Web.
 * - Celular: misma pestaña (undefined). El teléfono abre la app de WhatsApp directamente y, al
 *   volver, el sitio sigue donde estaba. Con pestaña nueva, Safari (iPhone) dejaba abierta la
 *   página de WhatsApp y al pulsar "atrás" llevaba a otra página del historial.
 * En el servidor se asume computador; en el celular se corrige al cargar.
 */
export function useWhatsAppTarget(): "_blank" | undefined {
  const isTouch = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(TOUCH_QUERY).matches,
    () => false
  );
  return isTouch ? undefined : "_blank";
}

/** true si el enlace abre WhatsApp */
export function isWhatsAppUrl(href: string): boolean {
  return href.startsWith("https://wa.me/");
}
