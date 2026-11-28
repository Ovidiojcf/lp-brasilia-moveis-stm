export type Solution = {
  index: string;
  title: string;
  description: string;
};

export const mapLocation = {
  query: "QR 431 Conjunto 1 - Samambaia Norte, Brasília - DF, 72329-101",
  mapsUrl:
    "https://google.com",
};

export const whatsappMessage =
  "Olá! Quero transformar meu espaço com móveis planejados sob medida. Gostaria de conversar sobre meu projeto e receber um orçamento.";

// Para trocar uma foto, coloque o arquivo em public/images e atualize o caminho correspondente abaixo.
export const whatsappContacts = [
  {
    label: "Falar com Jéssica",
    number: "+55 61 9337-3141",
    digits: "556193373141",
    image: "/images/person.png",
  },
  {
    label: "Falar com Nathalia",
    number: "+55 61 8149-5812",
    digits: "556181495812",
    image: "/images/person.png",
  },
  {
    label: "Falar com Roberto",
    number: "+55 61 9945-8106",
    digits: "556199458106",
    image: "/images/person.png",
  },
];

export const solutions: Solution[] = [
  {
    index: "01",
    title: "Apartamentos",
    description: "Mais fluidez para salas, cozinhas e ambientes integrados.",
  },
  {
    index: "02",
    title: "Quartos",
    description: "Organização e aconchego em uma composição só sua.",
  },
  {
    index: "03",
    title: "Escritórios",
    description: "Um espaço de trabalho que acompanha o seu ritmo e estilo.",
  },
  {
    index: "04",
    title: "Empresas",
    description: "Móveis idealizados para receber pessoas e familiares.",
  },
];
