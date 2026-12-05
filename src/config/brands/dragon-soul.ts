import { defineBrand } from "../define-brand";

/**
 * Dragon Soul.
 * Fotos: public/images/dragon-soul/dragon-soul-NN.jpg · Logo: public/logos/dragon-soul.svg
 */
export const dragonSoul = defineBrand({
  id: "dragon-soul",
  name: "Dragon Soul",
  shortDescription: "Sushi y comida asiática",
  locationLabel: "Normandía, Bogotá",
  logo: { src: "/logos/dragon-soul.svg", width: 344, height: 165 },
  // Enlace de VISTA de Canva (los canva.link cortos redirigen al editor)
  menuUrl: "https://www.canva.com/design/DAGsIjI-nY8/zWSS-138yvWEIDUidsKRUA/view#2",
  whatsappReserveText: "Hola, deseo hacer una reservación para Dragon Soul",
  googlePlaceId: "ChIJPZgtQgCbP44RbTocJKH2akk",
  coordinates: { latitude: 4.6694404, longitude: -74.104773 },
  instagramUrl: "https://www.instagram.com/dragonsoulco/",
  tiktokUrl: "https://www.tiktok.com/@dragonsoulco",
  // Sin Facebook: el botón no aparece. Para agregarlo: facebookUrl: "https://..."
  history: { tagline: "El alma del dragón" },

  // Foto de cada tarjeta del menú desplegable. Las tarjetas son anchas y bajas: se escogieron
  // fotos cuyo plato o ambiente cabe entero en esa franja (el cóctel y el letrero, altos, no caben)
  navCardPhotos: {
    menu: { file: 19, position: "center 70%" },
    galeria: { file: 32, position: "center 55%" },
    reserva: { file: 24, position: "center 40%" },
    redes: { file: 28, position: "center 30%" },
    historia: { file: 25, position: "center 45%" },
    ubicacion: { file: 27, position: "center 22%" },
  },

  // Todas las fotos, en el orden de su galería (comida, ambiente y chef intercalados).
  // carousel: false = solo en las galerías, no en el carrusel del home.
  photos: [
    { file: 19, alt: "Roll con aguacate y topping crocante frente al mural de pagoda - Dragon Soul", focus: "center 70%", size: [1022, 1800] },
    { file: 20, alt: "Letrero de neón Spicy Ramen - Dragon Soul", focus: "center 55%", fullFrame: true },
    { file: 21, alt: "Bowl de ramen en tazón oscuro - Dragon Soul", focus: "center 75%" },
    { file: 22, alt: "Cóctel azul y amarillo con rodaja de naranja - Dragon Soul", focus: "center 50%", size: [893, 1800], fullFrame: true },
    { file: 23, alt: "Chef cortando un roll de sushi - Dragon Soul", focus: "center 40%" },
    { file: 24, alt: "Rolls apanados sobre la barra iluminada en rojo - Dragon Soul", focus: "center 65%", size: [1019, 1800] },
    { file: 25, alt: "Estatua de Buda en la decoración de Dragon Soul", focus: "center 60%" },
    { file: 26, alt: "Rolls de sushi con topping dorado y ajonjolí negro - Dragon Soul", focus: "center 60%" },
    { file: 27, alt: "Salmón teriyaki con arroz salteado y verduras - Dragon Soul", focus: "center 60%", size: [888, 1800] },
    { file: 28, alt: "Chef sosteniendo un roll con palillos - Dragon Soul", focus: "center 62%" },
    { file: 29, alt: "Rolls fritos con salsa frente al mural de pagoda - Dragon Soul", focus: "center 70%", size: [1020, 1800] },
    { file: 30, alt: "Lámparas colgantes en el ambiente de Dragon Soul", focus: "center 20%", carousel: false },
    { file: 31, alt: "Preparación de rolls fritos con palillos - Dragon Soul", focus: "center 60%", carousel: false },
    { file: 32, alt: "Rolls y camarones apanados sobre pizarra - Dragon Soul", focus: "center 70%", size: [1016, 1800], carousel: false },
    { file: 33, alt: "Chef con delantal naranja sirviendo sushi - Dragon Soul", focus: "center 45%", carousel: false },
    { file: 34, alt: "Corte de un roll frito - Dragon Soul", focus: "center 55%", carousel: false },
  ],
});
