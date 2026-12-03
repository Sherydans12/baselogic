import { site } from './site';

export type SocialImage = { src: string; alt: string; width: number; height: number };

const social = (name: string, alt: string): SocialImage => ({
  src: `/images/social/${name}.jpg`,
  alt,
  width: 1200,
  height: 630,
});

const defaultSocialImage = social('baselogic', 'BaseLogic, desarrollo web, software a medida y automatización para empresas en Chile');

export const seo = {
  home: {
    title: 'Desarrollo web y software a medida en Chile | BaseLogic',
    description:
      'Desarrollo web, automatización de procesos y software a medida para empresas en Chile. Cuéntanos qué necesita tu negocio y evaluemos tu proyecto.',
    path: '/',
  },
  services: {
    title: 'Servicios digitales y software para empresas | BaseLogic',
    description:
      'Páginas web, landing pages, WordPress, sistemas a medida, automatización y continuidad digital para pymes y empresas en Chile.',
    path: '/servicios',
  },
  webPages: {
    title: 'Diseño de páginas web para pymes en Chile | BaseLogic',
    description:
      'Creamos páginas web profesionales para pymes en Chile, adaptadas a celulares y orientadas a presentar tus servicios y recibir consultas.',
    path: '/servicios/paginas-web',
    social: social('paginas-web', 'Sitio web profesional de BaseLogic en pantalla y teléfono'),
  },
  landingPages: {
    title: 'Landing pages para captar clientes | BaseLogic',
    description:
      'Diseñamos landing pages para campañas, lanzamientos y servicios, con contenido enfocado en una oferta y formularios para captar consultas.',
    path: '/servicios/landing-pages',
    social: social('landing-pages', 'Diseño de una página de aterrizaje orientada a captar consultas'),
  },
  wordpress: {
    title: 'Sitios WordPress autogestionables para empresas | BaseLogic',
    description:
      'Sitios WordPress profesionales para empresas que necesitan editar textos, imágenes y contenidos desde un panel simple.',
    path: '/servicios/wordpress',
    social: social('wordpress', 'Diseño de un sitio WordPress con bloques de contenido'),
  },
  fastWebsites: {
    title: 'Webs rápidas y livianas para empresas | BaseLogic',
    description:
      'Sitios web estáticos, rápidos y adaptables para empresas que necesitan una presencia clara y de bajo mantenimiento.',
    path: '/servicios/webs-rapidas',
    social: social('webs-rapidas', 'Ilustración de un sitio web estático adaptable'),
  },
  pymeSystems: {
    title: 'Desarrollo de software a medida para pymes | BaseLogic',
    description:
      'Desarrollamos software a medida en Chile para ordenar clientes, inventario, reservas, pagos y reportes según los procesos de tu empresa.',
    path: '/servicios/sistemas-para-pymes',
    social: social('sistemas-para-pymes', 'Ilustración de software a medida que conecta herramientas y datos'),
  },
  automation: {
    title: 'Automatización de procesos para empresas en Chile | BaseLogic',
    description:
      'Automatiza tareas repetitivas de tu empresa, desde formularios y recordatorios hasta notificaciones, seguimiento y reportes entre tus herramientas.',
    path: '/servicios/automatizacion',
    social: social('automatizacion', 'Ilustración de un flujo de trabajo con tareas automatizadas'),
  },
  digitalSupport: {
    title: 'Soporte y continuidad digital para empresas | BaseLogic',
    description:
      'Mantención, respaldos, cambios menores y evolución para sitios y plataformas, con un alcance definido según cada proyecto.',
    path: '/servicios/soporte-digital',
    social: social('soporte-digital', 'Ilustración de herramientas para la mantención de sistemas digitales'),
  },
  products: {
    title: 'Productos y plataformas BaseLogic | Booking, EduPay, EAM y POS',
    description:
      'Conoce las plataformas BaseLogic para reservas, gestión educativa, activos, mantenimiento y operación comercial.',
    path: '/productos',
  },
  pos: {
    title: 'Punto de venta e inventario | BaseLogic POS',
    description:
      'Organiza catálogo, presentaciones, caja, ventas en efectivo e inventario de tu comercio con BaseLogic POS.',
    path: '/productos/pos',
    social: social('pos', 'BaseLogic POS para ventas e inventario de comercios'),
  },
  booking: {
    title: 'Sistema de reservas online para pymes | BaseLogic Booking',
    description:
      'Organiza servicios, profesionales, horarios y reservas en línea con BaseLogic Booking, una plataforma de agenda para pymes y profesionales en Chile.',
    path: '/productos/booking',
    social: social('booking', 'BaseLogic Booking para organizar agendas y reservas en línea'),
  },
  edupay: {
    title: 'Software de gestión escolar y finanzas | BaseLogic EduPay',
    description:
      'Conoce EduPay, un ecosistema escolar para gestión académica, finanzas, comunidad educativa y portal de familias.',
    path: '/productos/edupay',
    social: social('edupay', 'BaseLogic EduPay para la gestión escolar y financiera'),
  },
  eam: {
    title: 'Software de gestión de activos y mantenimiento | BaseLogic EAM',
    description:
      'Gestiona activos, órdenes de trabajo, mantenimiento preventivo, abastecimiento, bodegas y trazabilidad operacional con BaseLogic EAM.',
    path: '/productos/eam',
    social: social('eam', 'BaseLogic EAM para gestión de activos y mantenimiento'),
  },
  caseStudies: {
    title: 'Soluciones y escenarios de aplicación por rubro | BaseLogic',
    description:
      'Escenarios de aplicación y soluciones digitales por rubro para empresas en Chile: reservas, presencia web, gestión financiera escolar, automatización y control de activos.',
    path: '/casos-de-exito',
  },
  faq: {
    title: 'Preguntas frecuentes | BaseLogic',
    description:
      'Respuestas sobre cómo iniciar un proyecto con BaseLogic, cotizar un plan, solicitar soporte y explorar soluciones por rubro.',
    path: '/preguntas-frecuentes',
  },
  plans: {
    title: 'Planes web y continuidad digital para empresas | BaseLogic',
    description:
      'Planes referenciales para presencia digital, sitios web, continuidad mensual, automatización y sistemas iniciales para pymes y empresas.',
    path: '/planes',
  },
  contact: {
    title: 'Cotiza tu proyecto o solicita una evaluación | BaseLogic',
    description:
      'Cuéntanos qué necesita tu negocio y definamos una solución clara en desarrollo web, sistemas a medida, automatización o plataformas BaseLogic.',
    path: '/contacto',
  },
  privacy: {
    title: 'Política de privacidad | BaseLogic',
    description: 'Política de privacidad de BaseLogic (SENAS TECNOLOGÍAS SpA) para usuarios, clientes y visitantes del sitio web.',
    path: '/legal/privacidad',
  },
  terms: {
    title: 'Términos de servicio | BaseLogic',
    description: 'Términos de servicio aplicables a propuestas, proyectos, soporte y soluciones digitales de BaseLogic (SENAS TECNOLOGÍAS SpA).',
    path: '/legal/terminos',
  },
};

export type SeoEntry = {
  title: string;
  description: string;
  path?: string;
  social?: SocialImage;
};

export function buildCanonical(path = '/') {
  const canonical = new URL(site.url);
  const { pathname } = new URL(path, canonical);
  canonical.pathname = pathname.replace(/\/index\.html$/, '/').replace(/\/+$/, '') || '/';
  return canonical.href;
}

const socialByUrl = new Map(
  Object.values(seo)
    .filter((entry): entry is Extract<typeof entry, { social: SocialImage }> => 'social' in entry)
    .map((entry) => [buildCanonical(entry.path), entry.social]),
);

export const getSocialImage = (canonical: string) => socialByUrl.get(canonical) ?? defaultSocialImage;
