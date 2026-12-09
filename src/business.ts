export const business = {
  name: "BROTHER'S AUTOMOTIVE LTDA®",
  street: "Av. Josino Vieira de Goes, 40",
  neighborhood: "Jardim Tremembe",
  city: "São Paulo",
  state: "SP",
  postalCode: "02319-000",
  rating: "5,0",
  reviewCount: 77,
  phone: "(11) 97053-8312",
  phoneInternational: "+5511970538312",
  placeId: "ChIJv-gIQJH3zpQRW9r0b3bKHV4",
  maps: "https://www.google.com/maps?cid=6781799223923104347",
};

const addressQuery = `${business.name}, ${business.street}, ${business.city}`;
const destination = encodeURIComponent(addressQuery);
const placePath = "https://www.google.com/maps/place/BROTHER%27S+AUTOMOTIVE+LTDA%C2%AE/@-23.4518111,-46.5987276,17z/data=";
const placeData = "!1s0x94cef7914008e8bf:0x5e1dca766ff4da5b!8m2!3d-23.4518111!4d-46.5987276!16s%2Fg%2F11nmt33fkg";

export const directions = `https://www.google.com/maps/dir/?api=1&destination=${destination}&destination_place_id=${business.placeId}`;
export const mapEmbed = `https://www.google.com/maps?output=embed&hl=pt-BR&q=${destination}`;
export const photosLink = `${placePath}!4m6!3m5${placeData}?hl=pt-BR`;
export const reviewsLink = `${placePath}!4m8!3m7${placeData}!9m1!1b1?hl=pt-BR`;
export function quoteLink(service?: string) {
  const message = service
    ? `Olá! Gostaria de pedir um orçamento para ${service.toLowerCase()}.`
    : "Olá! Gostaria de pedir um orçamento para um reparo no meu veículo.";
  return `https://wa.me/${business.phoneInternational.slice(1)}?text=${encodeURIComponent(message)}`;
}

export const services = [
  {
    icon: "car",
    name: "Reparo de amassados",
    description: "Correção de amassados na lataria causados por batidas, impactos de portas e incidentes em estacionamentos.",
  },
  {
    icon: "hammer",
    name: "Martelinho de Ouro",
    description: "Remoção de amassados sem necessidade de repintura, preservando a pintura original do veículo.",
  },
  {
    icon: "paint",
    name: "Funilaria e pintura",
    description: "Reparação de danos na lataria, riscos profundos e avarias de colisão, restaurando a pintura e o acabamento do veículo.",
  },
  {
    icon: "sparkle",
    name: "Polimento e cristalização",
    description: "Correção de imperfeições superficiais, recuperação do brilho e proteção da pintura automotiva.",
  },
] as const;
