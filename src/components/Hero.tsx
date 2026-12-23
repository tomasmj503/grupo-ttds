"use client";

import React, { useEffect, useRef } from "react";
import { ChevronDown, ChevronRight, Gift } from "lucide-react";
import Image from "next/image";
import { BRAND_ORDER, BRANDS, CLUB, HERO } from "@/config/site";
import { BrandWordmark } from "./BrandWordmark";

// Botón de vidrio con el logo del restaurante y la etiqueta "Ver menú".
// Todos los botones miden exactamente lo mismo, sean 1, 2 o más restaurantes.
const BUTTON_CLASSES =
  "group relative z-30 pointer-events-auto w-[clamp(130px,42vw,152px)] h-[112px] sm:w-[240px] sm:h-[152px] shrink-0 justify-center rounded-2xl bg-black/45 hover:bg-black/60 border border-white/70 hover:border-white backdrop-blur-sm transition-all duration-300 flex flex-col items-center gap-2 cursor-pointer";

const BUTTON_LABEL_CLASSES =
  "text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] text-white/80 group-hover:text-white transition-colors";

/**
 * Portada del inicio: foto (o video, si HERO.videoUrl está definido) a pantalla completa
 * y un botón con el logo de cada restaurante que abre su menú.
 */
export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // En iPhone, Safari pausa el video al cambiar de pestaña, bloquear la pantalla,
  // volver con "atrás" o con el modo de ahorro de batería, y no lo reanuda solo.
  // Aquí lo volvemos a poner en marcha en cada uno de esos casos.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const resume = () => {
      if (document.visibilityState === "visible" && video.paused) {
        video.muted = true;
        video.play().catch(() => {});
      }
    };
    resume();
    document.addEventListener("visibilitychange", resume);
    window.addEventListener("pageshow", resume);
    window.addEventListener("focus", resume);
    video.addEventListener("pause", resume);
    video.addEventListener("stalled", resume);
    // Con ahorro de batería, iOS solo deja reproducir después de que la persona toca la pantalla
    document.addEventListener("touchstart", resume, { passive: true });
    return () => {
      document.removeEventListener("visibilitychange", resume);
      window.removeEventListener("pageshow", resume);
      window.removeEventListener("focus", resume);
      video.removeEventListener("pause", resume);
      video.removeEventListener("stalled", resume);
      document.removeEventListener("touchstart", resume);
    };
  }, []);

  const scrollToGallery = () => {
    const gallerySection = document.getElementById("galeria-editorial");
    if (gallerySection) {
      gallerySection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative h-[100svh] w-full overflow-hidden">
      {HERO.videoUrl ? (
        <>
          {/* El video es vertical: en pantallas horizontales se muestra completo en el centro
              y los lados se rellenan con su portada difuminada (en vertical llena la pantalla).
              Si llega un video horizontal, basta con cambiar HERO.videoUrl. */}
          <Image
            src={HERO.imageUrl}
            alt=""
            fill
            sizes="100vw"
            className="hidden landscape:block object-cover z-0 pointer-events-none scale-110 blur-2xl brightness-50"
            aria-hidden="true"
          />
          <video
            ref={videoRef}
            src={HERO.videoUrl}
            poster={HERO.imageUrl}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover landscape:object-contain z-0 pointer-events-none"
            aria-hidden="true"
          />
        </>
      ) : (
        <img
          src={HERO.imageUrl}
          alt={HERO.imageAlt}
          className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none scale-105"
          aria-hidden="true"
        />
      )}

      {/* Overlay de gradiente suave para legibilidad */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/25 to-black/65 pointer-events-none z-10" />

      {/* Logos de los menús al borde inferior, lado a lado: dejan libre el centro para el video.
          Con más de dos restaurantes, pasan a una segunda fila. */}
      <div className="absolute inset-x-0 bottom-[68px] sm:bottom-[72px] z-30 pointer-events-auto flex flex-col items-center gap-3 sm:gap-4 px-4">
        <div className="flex flex-row flex-wrap items-center justify-center gap-[clamp(12px,5vw,20px)] sm:gap-12">
        {BRAND_ORDER.map((brandId) => (
          <a
            key={brandId}
            href={BRANDS[brandId].menuUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={BUTTON_CLASSES}
            aria-label={`Abrir Menú de ${BRANDS[brandId].name}`}
          >
            <span className="h-14 sm:h-[88px] flex items-center justify-center">
              <BrandWordmark brandId={brandId} size="hero" />
            </span>
            <span className={BUTTON_LABEL_CLASSES}>Ver menú</span>
          </a>
        ))}
        </div>

        {/* Club de visitas: mismo vidrio que los menús, más bajo y con borde más tenue para no competir con la carta */}
        {CLUB.activo && (
        <a
          href={CLUB.url}
          className="group pointer-events-auto w-[calc(2*clamp(130px,42vw,152px)+clamp(12px,5vw,20px))] max-w-full sm:w-[528px] min-h-[52px] rounded-2xl bg-black/45 hover:bg-black/60 border border-white/35 hover:border-white backdrop-blur-sm transition-all duration-300 flex items-center gap-3 px-4 py-2"
        >
          <Gift className="w-5 h-5 shrink-0 text-white/90" strokeWidth={1.5} aria-hidden="true" />
          <span className="flex-1 min-w-0 leading-tight">
            <span className="block text-[13px] sm:text-sm font-medium text-white">{CLUB.titulo}</span>
            <span className="block text-[11px] sm:text-xs text-white/75">{CLUB.detalle}</span>
          </span>
          <ChevronRight className="w-4 h-4 shrink-0 text-white/70 group-hover:text-white transition-colors" aria-hidden="true" />
        </a>
        )}
      </div>

      {/* Botón discreto con ChevronDown centrado abajo */}
      <div className="absolute inset-x-0 bottom-7 z-30 pointer-events-auto flex justify-center">
        <button
          onClick={scrollToGallery}
          className="cursor-pointer"
          aria-label="Desplazarse a la galería editorial"
        >
          <ChevronDown className="w-5 h-5 text-white/70 hover:text-white transition-colors" />
        </button>
      </div>
    </section>
  );
}
