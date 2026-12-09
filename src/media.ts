import acabamento from "./assets/fotos/acabamento.webp";
import funilaria from "./assets/fotos/funilaria.webp";
import oficina from "./assets/fotos/oficina.webp";

export const photos = [
  {
    src: oficina,
    widths: [420, 640, 850],
    sizes: "(max-width: 47.999rem) 100vw, 32vw",
    alt: "Carro cinza em frente à entrada da Brother’s Automotive.",
    caption: "Fachada da oficina",
    layout: "photo-main",
  },
  {
    src: funilaria,
    widths: [480, 750, 1000],
    sizes: "(max-width: 47.999rem) 84vw, 53vw",
    alt: "Lateral traseira de uma picape branca dentro da oficina.",
    caption: "Reparo de lataria",
    layout: "photo-side",
  },
  {
    src: acabamento,
    widths: [320, 464],
    sizes: "(max-width: 47.999rem) 50vw, 26vw",
    alt: "Detalhe do paralama e do capô de um carro branco.",
    caption: "Detalhe da carroceria",
    layout: "photo-detail",
  },
];

export const reviews = [
  {
    author: "Marco Ferreira",
    initials: "MF",
    excerpt: "Serviço de excelência, qualidade impecável e rapidez se completam.",
  },
  {
    author: "Marlucia Antonia Miquilino",
    initials: "MM",
    excerpt: "Equipe super profissional, responsável",
  },
  {
    author: "Edmilson Alves",
    initials: "EA",
    excerpt: "Entregue antes do combinado. E o carro ficou zerado.",
  },
];
