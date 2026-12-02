/**
- Textos y datos del sitio. Única fuente de verdad: si cambias algo aquí, cambia en todo el sitio.
- Vocabulario fijo (no usar sinónimos): plan, abono, propuesta por escrito, conversación inicial,
- rondas de revisión, días hábiles. Siempre tuteo.
 */

export const contact = {
  whatsappNumber: '56989710462',
  whatsappDisplay: '+56 9 8971 0462',
  email: 'kizunalm@gmail.com',
  instagramHandle: '@kizunalm',
  instagramUrl: 'https://www.instagram.com/kizunalm/',
  location: 'Santiago, Chile',
} as const;

export const socialNetworks = [
  { name: 'Instagram', handle: '@kizunalm', url: 'https://www.instagram.com/kizunalm/' },
] as const;

export const navLinks = [
  { href: '/#servicios', label: 'Servicios' },
  { href: '/#planes', label: 'Planes' },
  { href: '/#proceso', label: 'Cómo trabajo' },
  { href: '/#preguntas', label: 'Preguntas' },
  { href: '/#contacto', label: 'Contacto' },
] as const;

export const hero = {
  recipient: 'Cada persona que te escribe',
  title: 'Deja de perder ventas por demorarte en responder.',
  lead: 'Ordeno tu WhatsApp, reescribo tus publicaciones y armo tu página web en 48 horas a 5 días hábiles. Dejo tu negocio listo para cerrar clientes en Chile sin dudar, con propuesta por escrito antes de empezar.',
  primaryCta: 'Ver planes',
  secondaryCta: 'Escríbeme por WhatsApp',
  whatsappMessage: 'Hola Patricia, vi KIZUNALM y quiero saber qué plan me conviene para vender más. Mi negocio es: ',
  promises: [
    'Entrega rápida: 48 hrs a 5 días hábiles',
    'Todos los textos los escribo yo',
    'Propuesta por escrito y rondas de revisión',
    'Pago único, sin mensualidad obligatoria',
  ],
  sealNote: 'Kizuna (絆), en japonés: el vínculo entre las personas.',
} as const;

export type ChannelId = 'whatsapp' | 'listings' | 'web';

export interface Service {
  id: ChannelId;
  channel: string;
  title: string;
  problem: string;
  solution: string;
  deliverables: readonly string[];
  planId: string;
}

export const servicesIntro = {
  title: 'Tres canales. Un solo sistema de ventas.',
  lead: 'Tu cliente te busca en Google, te compara en Instagram o Mercado Libre y te escribe por WhatsApp. Si en cada lugar encuentra respuestas lentas o información incompleta, le compra a otro. Yo conecto los tres canales para que vendan por ti.',
};

export const services: readonly Service[] = [
  {
    id: 'whatsapp',
    channel: 'WhatsApp',
    title: 'Respuestas rápidas que cierran ventas',
    problem: 'Pierdes tiempo respondiendo lo mismo veinte veces al día y muchas consultas se enfrían sin comprar.',
    solution: 'Escribo tus respuestas de cierre y ordeno tu WhatsApp Business en 48 horas hábiles para que atiendas al instante y conviertas consultas en pagos.',
    deliverables: ['Hasta 25 respuestas rápidas escritas', 'Catálogo de WhatsApp ordenado', 'Etiquetas de seguimiento y guía para tu equipo'],
    planId: 'atencion-ordenada',
  },
  {
    id: 'listings',
    channel: 'Publicaciones',
    title: 'Publicaciones que filtran curiosos y venden',
    problem: 'Tus productos son buenos, pero te llenan de preguntas obvias ("precio", "envío") y pocos concretan la compra.',
    solution: 'Reescribo títulos, descripciones y fichas en 3 días hábiles para que tu comprador encuentre lo que busca, entienda el valor y elija tu producto.',
    deliverables: ['Títulos y descripciones persuasivas', 'Atributos o ficha técnica completos', 'Orden estratégico de fotos recomendado'],
    planId: 'publicaciones-que-venden',
  },
  {
    id: 'web',
    channel: 'Página web',
    title: 'Tu web rápida, lista para traer clientes',
    problem: 'Te buscan en internet y no te encuentran, o pierdes ventas frente a competidores que se ven más establecidos.',
    solution: 'Armo una página liviana en 3 días hábiles, pensada primero para el celular y con todos los textos escritos, que lleva clientes listos directo a tu WhatsApp.',
    deliverables: ['Página de hasta 6 secciones enfocada en ventas', 'Todos los textos comerciales incluidos', 'Botón y formulario directo a WhatsApp'],
    planId: 'presencia-digital',
  },
];

/** Comparación con lo habitual en el mercado chileno (research/estudio-mercado-chile.md, secciones 4 y 5). */
export const difference = {
  title: 'Lo que normalmente no te dicen',
  lead: 'Revisamos cómo se venden estos servicios en Chile. Esto es lo que suele frenar tus ventas, y lo que aquí va por escrito.',
  rows: [
    { usual: 'Se demoran semanas o meses en entregarte una página básica.', here: 'Entrega rápida: entre 48 horas y 5 días hábiles según el plan.' },
    { usual: 'Los textos los pones tú, y el plazo corre desde que los entregas.', here: 'Los textos los escribo yo, a partir de nuestra conversación inicial.' },
    { usual: 'Cotizaciones en el aire y cobros sorpresa a mitad de camino.', here: 'Propuesta clara y por escrito antes de empezar cada plan.' },
    { usual: 'Revisiones sin número: nunca sabes cuántos cambios puedes pedir.', here: 'Cada plan dice cuántas rondas de revisión incluye.' },
    { usual: 'Atención al cliente = chatbot caro con mensualidad y costos por mensaje.', here: 'WhatsApp Business gratuito, ordenado y con tus respuestas escritas. Pago único.' },
    { usual: 'Una agencia, varios intermediarios que no conocen tu negocio.', here: 'Una persona: te responde y ejecuta quien hace el trabajo.' },
  ],
} as const;

export interface ProcessStep {
  status: string;
  title: string;
  text: string;
}

export const process = {
  title: 'Cómo trabajo',
  lead: 'Sigues tu proyecto como sigues un envío: sabes en qué etapa está y qué viene después.',
  steps: [
    { status: 'Recibido', title: 'Conversación inicial', text: 'Me cuentas de tu negocio por WhatsApp o videollamada. Es sin costo y te digo qué plan te sirve para vender más.' },
    { status: 'Preparando', title: 'Propuesta por escrito y abono', text: 'Te envío qué incluye, los días hábiles de entrega y el valor final. Si te parece, abonas el 50\u00A0% por transferencia o link de pago seguro y reservamos tu fecha.' },
    { status: 'En camino', title: 'Escribo y armo', text: 'Escribo los textos, ordeno tu información y armo cada entregable. Tú revisas y apruebas en las rondas de revisión.' },
    { status: 'Entregado', title: 'Entrega y capacitación', text: 'Te entrego todo funcionando y te enseño a usarlo. Pagas el 50\u00A0% restante.' },
  ] satisfies readonly ProcessStep[],
} as const;

export const story = {
  title: 'Una persona, no una agencia',
  paragraphs: [
    'Detrás de KIZUNALM hay una profesional con más de diez años en atención al cliente y ventas. Sé exactamente qué pregunta una persona antes de comprar, qué la frena y qué la convence de transferir.',
    'También estudié desarrollo web, así que la página, las publicaciones y las respuestas las armo yo misma, con velocidad, criterio comercial y una sola voz.',
  ],
  nameTitle: 'Por qué KIZUNALM',
  nameText: 'Kizuna (絆) es una palabra japonesa: el vínculo entre las personas. Es lo que quiero que tu negocio construya con cada cliente. LM son las iniciales de mis sobrinos, el vínculo más importante que tengo.',
  facts: ['+10 años en atención al cliente y ventas', 'Desarrollo web con HTML, CSS y JavaScript', 'Santiago de Chile'],
} as const;

export interface Faq {
  question: string;
  answer: string;
}

export const faqs: readonly Faq[] = [
  { question: '¿Cómo pago?', answer: 'Reservas tu proyecto con un abono del 50\u00A0% mediante transferencia bancaria o link de pago seguro (tarjeta de crédito, débito o prepago). El 50\u00A0% restante lo pagas cuando te entrego todo.' },
  { question: '¿Tengo que preparar los textos?', answer: 'No. A partir de la conversación inicial los escribo yo con enfoque comercial. Tú los revisas y los apruebas en las rondas de revisión.' },
  { question: '¿Hay que pagar una mensualidad?', answer: 'No es obligatoria. Los planes son pago único. Si quieres que me encargue de los cambios después de la entrega, existe la mantención mensual, sin permanencia.' },
  { question: '¿Necesito un chatbot o pagar la API de WhatsApp?', answer: 'No. Trabajo con la app gratuita WhatsApp Business, así que no hay mensualidad ni costos de Meta por mensaje.' },
  { question: '¿Cuántos cambios puedo pedir?', answer: 'Cada plan dice cuántas rondas de revisión incluye. Los cambios posteriores entran en la mantención mensual o se cotizan aparte, siempre con el valor acordado antes de hacerlos.' },
  { question: '¿Qué no incluyen los planes?', answer: 'Fotografía de productos, publicidad pagada (Mercado Ads o Meta Ads) ni correo corporativo. Si los necesitas, te oriento para conseguirlos.' },
  { question: '¿Y si no sé qué plan elegir?', answer: 'Escríbeme por WhatsApp y cuéntame de tu negocio. En la conversación inicial te digo cuál te sirve, aunque sea el más simple.' },
];

export const contactSection = {
  title: 'Cuéntame de tu negocio',
  intro: 'Escríbeme una línea sobre lo que vendes. Te respondo con ideas concretas y el plan que te conviene, sin compromiso.',
} as const;

/** Testimonios reales. Vacío a propósito: la sección no se muestra hasta que existan. No inventar. */
export const testimonials: readonly { quote: string; name: string; business: string }[] = [];