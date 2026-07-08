export const site = {
  name: "juve3dstudio",
  person: "Diego de Leon",
  tagline: "Construccion y arquitectura, sin rodeos",
  email: "juve3dstudio@gmail.com",
  instagram: {
    handle: "@juve3dstudio",
    url: "https://www.instagram.com/juve3dstudio/",
  },
  stats: [
    { value: "3.2M", label: "Seguidores" },
    { value: "656", label: "Publicaciones" },
    { value: "10+", label: "Anos divulgando" },
  ],
} as const;

export type NavItem = { label: string; href: string };

export const navItems: NavItem[] = [
  { label: "Sobre Diego", href: "#sobre" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Contenido", href: "#contenido" },
  { label: "Servicios", href: "#servicios" },
  { label: "Contacto", href: "#contacto" },
];

export type Project = {
  title: string;
  category: string;
  description: string;
  image: string;
};

export const projects: Project[] = [
  {
    title: "Casa Terracota",
    category: "Residencial",
    description:
      "Vivienda de dos plantas con paleta calida y patios interiores que traen luz natural a cada estancia.",
    image: "/projects/casa-terracota.svg",
  },
  {
    title: "Refugio en Madera",
    category: "Cabana",
    description:
      "Estructura ligera de madera laminada pensada para clima de montana, con envolvente termica eficiente.",
    image: "/projects/refugio-madera.svg",
  },
  {
    title: "Reforma Atico Urbano",
    category: "Interiorismo",
    description:
      "Optimizacion de un atico de 68 m2 con soluciones de almacenaje integradas y dobles alturas.",
    image: "/projects/atico-urbano.svg",
  },
  {
    title: "Pabellon de Hormigon",
    category: "Cultural",
    description:
      "Volumen de hormigon visto que juega con la sombra y la textura para un espacio expositivo.",
    image: "/projects/pabellon-hormigon.svg",
  },
  {
    title: "Vivienda Patio",
    category: "Residencial",
    description:
      "Casa organizada alrededor de un patio central, ventilacion cruzada y materiales locales.",
    image: "/projects/vivienda-patio.svg",
  },
  {
    title: "Estudio de Obra",
    category: "Construccion",
    description:
      "Seguimiento de obra documentado paso a paso: cimentacion, estructura y acabados reales.",
    image: "/projects/estudio-obra.svg",
  },
];

export type ContentSeries = {
  title: string;
  tag: string;
  description: string;
  cta: string;
  href: string;
};

export const contentSeries: ContentSeries[] = [
  {
    title: "El Arqui",
    tag: "Serie",
    description:
      "La serie que explica arquitectura y construccion con ejemplos reales, planos y obra en marcha. Sin tecnicismos innecesarios.",
    cta: "Ver en Instagram",
    href: "https://www.instagram.com/juve3dstudio/",
  },
  {
    title: "Divulgacion",
    tag: "Contenido",
    description:
      "Conceptos de estructura, materiales y diseno explicados para que cualquiera entienda como se construye bien.",
    cta: "Ver en Instagram",
    href: "https://www.instagram.com/juve3dstudio/",
  },
  {
    title: "Detras de la obra",
    tag: "Reels",
    description:
      "Errores comunes, trucos de obra y decisiones de proyecto contadas de forma directa y honesta.",
    cta: "Ver en Instagram",
    href: "https://www.instagram.com/juve3dstudio/",
  },
];

export type Service = {
  title: string;
  description: string;
  points: string[];
  cta: string;
};

export const services: Service[] = [
  {
    title: "Asesoria",
    description:
      "Sesiones para resolver dudas de proyecto, materiales o decisiones constructivas antes de empezar tu obra.",
    points: ["Revision de planos", "Eleccion de materiales", "Presupuesto y fases"],
    cta: "Solicitar asesoria",
  },
  {
    title: "Proyecto arquitectonico",
    description:
      "Desarrollo de proyecto a medida, del concepto a la documentacion tecnica lista para construir.",
    points: ["Anteproyecto y 3D", "Proyecto ejecutivo", "Seguimiento de obra"],
    cta: "Empezar proyecto",
  },
  {
    title: "Colaboraciones de marca",
    description:
      "Contenido para marcas de construccion, mobiliario y diseno con una comunidad de 3.2M personas.",
    points: ["Reels y campanas", "Reseñas de producto", "Contenido educativo"],
    cta: "Proponer colaboracion",
  },
];
