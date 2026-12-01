export const brand = "HolaInvitado";

export const siteUrl = "https://holainvitados.com";

/** WhatsApp de venta. No hay formulario web. */
export const whatsappNumber = "5493884849767";

/** Perfil de la marca. Puede ser un handle o una URL completa. */
export const instagram = "https://www.instagram.com/holainvitado/";

export const realGiulianoUrl = "/giuliano1-k8n2";

export const waMessages = {
  general: "Hola, quiero una invitación digital para un evento.",
  esencial: "Hola, quiero consultar por una invitación Esencial de HolaInvitado.",
  premium: "Hola, quiero consultar por una invitación Premium de HolaInvitado.",
  uno: "Hola, vi la muestra de cumple infantil (/uno) y quiero una invitación así.",
  quince: "Hola, vi los 15 de Valentina (/valentina15-n4w8) y quiero una invitación Premium así.",
  casamiento:
    "Hola, vi el casamiento de Sofía y Mateo (/sofiamateo-m4q7) y quiero una invitación Premium así.",
  giuliano:
    "Hola, vi el añito de Giuliano (/giuliano1-k8n2) y quiero una invitación Esencial así, para un cumple infantil.",
  federico:
    "Hola, vi los 18 de Federico (/federico18-n3x8) y quiero una invitación Esencial así.",
  eduardo:
    "Hola, vi los 50 de Eduardo (/eduardo50-b0ca) y quiero una invitación Premium así.",
  nicolas:
    "Hola, vi los 60 de Nicolás (/nicolas60-r1v3) y quiero una invitación Premium así.",
  candela:
    "Hola, vi los 30 de Candela (/candela30-l4p9) y quiero una invitación Premium así.",
  pilar:
    "Hola, vi el bautismo de Pilar (/pilarbaut-h3k7) y quiero una invitación Premium así.",
  matilda:
    "Hola, vi el baby shower de Matilda (/matildabb-m7w2) y quiero una invitación Premium así.",
  luna:
    "Hola, vi el cumple de Luna (/luna5-s7t2) y quiero una invitación Premium así.",
} as const;

export const plans = {
  esencial: {
    name: "Esencial",
    price: "Desde $40.000",
    priceSpoken: "Desde 40.000 pesos",
    lead: "La tarjeta y la confirmación.",
    includes: [
      "Diseño a medida para celular",
      "Fotos, fecha y lugar",
      "Cómo llegar",
      "Confirmación: si van y con cuántos",
    ],
  },
  premium: {
    name: "Premium",
    price: "Desde $65.000",
    priceSpoken: "Desde 65.000 pesos",
    lead: "La misma tarjeta, con más de la fiesta.",
    includes: [
      "Todo lo del Esencial",
      "Más secciones: regalos, dress code",
      "Clave en el link",
      "Animación y recaditos de los invitados",
    ],
  },
} as const;

export const processSteps = [
  { name: "Me escribís", detail: "Por WhatsApp" },
  { name: "Armo la tarjeta", detail: "A medida" },
  { name: "Te mando el link", detail: "Listo" },
] as const;

export type FeatureItem = {
  name: string;
  detail?: string;
  core?: boolean;
};

export const cardFeatures = {
  lead: "La confirmación va de base, con fotos, fecha, lugar y cómo llegar. Regalos y lo demás se suman si la fiesta lo pide.",
  columns: [
    [
      { name: "Agendar fecha" },
      { name: "Dress code", detail: "Cómo vestirse" },
      { name: "Cómo llegar" },
      { name: "Info útil", detail: "Hospedaje, traslado, horarios" },
      { name: "Multi idioma", detail: "Para invitados de otro idioma" },
    ],
    [
      { name: "Confirmación", detail: "Si van y con cuántos", core: true },
      { name: "Música" },
      { name: "Playlist", detail: "Los invitados proponen canciones" },
    ],
    [
      { name: "Regalos" },
      { name: "Regalos sugeridos", detail: "Sin decirlo tan directo" },
      { name: "Instagram" },
      { name: "Álbum de fotos" },
    ],
  ] as const satisfies FeatureItem[][],
};

const desde = (price: string) => price.replace(/^Desde\s+/, "desde ");

export const faqs = [
  {
    q: "¿Cuánto sale?",
    a: `Esencial ${desde(plans.esencial.price)}. Premium ${desde(plans.premium.price)}. Es el mínimo: si la fiesta pide más secciones, se suma.`,
  },
  {
    q: "¿Qué te tengo que mandar?",
    a: "Nombres, fecha, lugar y fotos. Con eso armo el link.",
  },
  {
    q: "¿Los invitados tienen que bajar una app?",
    a: "No. Les mandás el link y lo abren en el celular.",
  },
  {
    q: "¿Sirve en cualquier provincia?",
    a: "Sí. La fiesta puede ser en cualquier provincia.",
  },
  {
    q: "¿Con cuánta anticipación hay que hablar?",
    a: "Con dos semanas alcanza para una Esencial. Si hay muchas fotos, clave o animación, mejor con un mes. Si la fiesta es ya, escribime igual.",
  },
  {
    q: "¿Hace falta saber de computadoras?",
    a: "No. Hablamos por WhatsApp, armo el link y te lo mando. Los invitados entran desde el celular.",
  },
  {
    q: "¿Se puede cambiar algo después?",
    a: "Sí. Lo cambio en el mismo link.",
  },
  {
    q: "¿Otras personas ven mi fiesta?",
    a: "No. Cada invitación es un lugar solo. El link de un quince no muestra otras fiestas.",
  },
  {
    q: "¿Qué pasa con el link cuando termina la fiesta?",
    a: "Sigue un tiempo por si alguien quiere volver a mirar. Las confirmaciones no se publican acá ni en otras fiestas.",
  },
] as const;
