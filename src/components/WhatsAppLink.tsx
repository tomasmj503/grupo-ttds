"use client";

import React from "react";
import { useWhatsAppTarget } from "./useWhatsAppTarget";

type WhatsAppLinkProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "target" | "rel"> & {
  href: string;
};

/**
 * Enlace a WhatsApp: pestaña nueva en computador, misma pestaña en celular
 * (ver useWhatsAppTarget). Acepta los mismos atributos que un <a>.
 */
export function WhatsAppLink({ children, ...props }: WhatsAppLinkProps) {
  const target = useWhatsAppTarget();
  return (
    <a {...props} target={target} rel="noopener noreferrer">
      {children}
    </a>
  );
}
