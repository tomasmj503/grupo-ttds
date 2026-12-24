/**
 * Mantiene andando el video de fondo mientras la página está a la vista.
 *
 * En iPhone, al volver a Safari desde otra app, el video queda en pausa o congelado: dice que está andando
 * pero la imagen no avanza (fallas conocidas de WebKit, p. ej. 300990 y 231452). Un solo play() al volver a
 * veces llega antes de que iOS suelte el video, así que se revisa si de verdad avanza y se sube de a poco:
 * play() → pausa y play() → volver a cargar el video desde donde iba.
 */
export function mantenerVideo(video: HTMLVideoElement): () => void {
  let anterior = -1, quieto = 0, reloj: number | undefined, recargas = 0, bloqueado = false;

  const andar = () => {
    video.muted = true;
    video.play().then(() => { bloqueado = false; }, (e: unknown) => {
      // Ahorro de batería: iOS exige que la persona toque la pantalla. Recargar no ayudaría.
      if (e instanceof DOMException && e.name === "NotAllowedError") bloqueado = true;
    });
  };

  const recargar = () => {
    const iba = video.currentTime;
    recargas++;
    video.addEventListener("loadedmetadata", () => { if (iba > 0 && iba < video.duration) video.currentTime = iba; }, { once: true });
    video.load();
    andar();
  };

  const revisar = () => {
    if (document.visibilityState !== "visible") return;
    const avanza = !video.paused && video.currentTime !== anterior;
    anterior = video.currentTime;
    if (avanza) { quieto = 0; recargas = 0; return; }
    quieto++;
    if (video.paused) andar();
    if (bloqueado) return;
    // Sin datos todavía (internet lento) se espera más: recargar empezaría la descarga de cero.
    const conDatos = video.readyState >= 3;
    if (quieto === 3 && conDatos) { video.pause(); andar(); }
    else if (quieto >= (conDatos ? 5 : 20) && recargas < 3) { quieto = 0; recargar(); }
  };

  const programar = () => {
    window.clearInterval(reloj);
    if (document.visibilityState === "visible") reloj = window.setInterval(revisar, 500);
  };
  const volver = () => {
    if (document.visibilityState === "visible") {
      quieto = 0; recargas = 0; anterior = -1;
      if (video.paused) andar();
    }
    programar();
  };
  const alTocar = () => { if (video.paused) andar(); };

  volver();
  document.addEventListener("visibilitychange", volver);
  window.addEventListener("pageshow", volver);
  window.addEventListener("focus", volver);
  document.addEventListener("touchend", alTocar, { passive: true });
  return () => {
    window.clearInterval(reloj);
    document.removeEventListener("visibilitychange", volver);
    window.removeEventListener("pageshow", volver);
    window.removeEventListener("focus", volver);
    document.removeEventListener("touchend", alTocar);
  };
}
