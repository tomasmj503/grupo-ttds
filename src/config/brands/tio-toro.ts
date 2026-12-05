import { defineBrand } from "../define-brand";

/**
 * Tío Toro. Para dar de alta un restaurante nuevo, copiar este archivo (ver ARCHITECTURE.md).
 * Fotos: public/images/tio-toro/tio-toro-NN.jpg · Logo: public/logos/tio-toro.svg
 */
export const tioToro = defineBrand({
  id: "tio-toro",
  name: "Tío Toro",
  shortDescription: "Hamburguesas artesanales",
  locationLabel: "Normandía, Bogotá",
  logo: { src: "/logos/tio-toro.svg", width: 1265, height: 394 },
  // Enlace de VISTA de Canva (los canva.link cortos redirigen al editor)
  menuUrl: "https://www.canva.com/design/DAETKN_Z2zg/oi4-ki_Y7c_P4qmPUksl0A/view",
  whatsappReserveText: "Hola, deseo hacer una reservación para Tío Toro",
  googlePlaceId: "ChIJDSp8XjqbP44RBXHQ7XVjoSQ",
  coordinates: { latitude: 4.6696475, longitude: -74.1049872 },
  instagramUrl: "https://www.instagram.com/tiotoroburger/",
  tiktokUrl: "https://www.tiktok.com/@tiotoroburger",
  facebookUrl: "https://www.facebook.com/profile.php?id=100063583748803",
  history: { tagline: "Nacimos para la brasa" },

  // Foto de cada tarjeta del menú desplegable (todas con la hamburguesa a la vista)
  navCardPhotos: {
    menu: { file: 7, position: "center 62%" },
    galeria: { file: 14, position: "center 90%" },
    reserva: { file: 11, position: "center 90%" },
    redes: { file: 12, position: "center 90%" },
    historia: { file: 13, position: "center 90%" },
    ubicacion: { file: 10, position: "center 45%" },
  },

  // Todas las fotos, en el orden de su galería.
  // carousel: false = solo en las galerías, no en el carrusel del home.
  photos: [
    { file: 7, alt: "Hamburguesa con tocineta y queso frente al letrero de Tío Toro", focus: "center 70%", size: [1018, 1800] },
    { file: 8, alt: "Hamburguesa doble con tocineta y queso - Tío Toro", focus: "center 90%" },
    { file: 9, alt: "Hamburguesa doble con queso cheddar fundido - Tío Toro", focus: "center 90%" },
    { file: 10, alt: "Hamburguesa con queso y papas fritas en el salón de Tío Toro", focus: "center 60%", size: [1179, 1571] },
    { file: 11, alt: "Armando una hamburguesa con tocineta y queso - Tío Toro", focus: "center 90%" },
    { file: 12, alt: "Hamburguesa con huevo y queso - Tío Toro", focus: "center 90%" },
    { file: 13, alt: "Hamburguesa con queso en ambiente nocturno - Tío Toro", focus: "center 90%", carousel: false },
    { file: 14, alt: "Hamburguesa con huevo servida en plato esmaltado - Tío Toro", focus: "center 90%" },
  ],

  // Video de la galería: así se arma una hamburguesa
  video: {
    src: "/videos/tio-toro-video-sin-audio.mp4",
    poster: "/videos/tio-toro-video-poster.jpg",
    width: 720,
    height: 1280,
    alt: "Video: así se arma una hamburguesa en Tío Toro",
  },
});
