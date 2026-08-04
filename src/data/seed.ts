import type {
  AboutPage,
  Ministry,
  Post,
  Sermon,
  ServiceTime,
  SiteSettings,
  SmallGroup,
  VisitInfo,
} from "./types";

/**
 * Contenido de ejemplo basado en los materiales reales de la iglesia
 * (horarios y ministerios tomados de los flyers de Instagram).
 * Cuando se configure Sanity, este contenido se reemplaza por el del CMS.
 * Sirve para que el sitio funcione de inmediato y como referencia de carga inicial.
 */

const serviceTimes: ServiceTime[] = [
  { label: "Reunión General", day: "Domingo", time: "11:00 AM y 1:00 PM" },
  { label: "Reunión General", day: "Miércoles", time: "8:00 PM" },
];

export const seedSiteSettings: SiteSettings = {
  name: "Amistad Cumbres",
  shortName: "AMCU",
  tagline: "Una familia donde puedes encontrar fe, amistad y propósito.",
  instagram: "https://instagram.com/amistad.cumbres",
  facebook: "https://facebook.com/amistadcumbres",
  youtube: "",
  email: "hola@amistadcumbres.com",
  phone: "",
  address: "Cumbres, Monterrey, Nuevo León",
  serviceTimes,
};

export const seedAboutPage: AboutPage = {
  mission:
    "Existimos para acercar a las personas a Jesús y ayudarles a crecer como discípulos que aman a Dios, se aman entre sí y sirven a su ciudad.",
  story:
    "Amistad Cumbres (AMCU) es una comunidad de fe en Cumbres, Monterrey. Somos una iglesia moderna y cercana, formada por familias, jóvenes y personas de todas las edades que se reúnen para adorar, aprender de la Biblia y vivir en comunidad. Queremos que cada persona que llega encuentre un lugar al cual pertenecer.",
  values: [
    {
      title: "Amistad genuina",
      description:
        "Creemos que la fe se vive mejor acompañados. Aquí encuentras relaciones reales y una familia espiritual.",
    },
    {
      title: "Fe centrada en Jesús",
      description:
        "Jesús es el centro de todo lo que somos y hacemos. La Biblia guía nuestra vida y nuestras decisiones.",
    },
    {
      title: "Servicio a la ciudad",
      description:
        "Buscamos ser de bendición para Monterrey, sirviendo a las personas y compartiendo el amor de Dios.",
    },
  ],
  beliefs: [
    {
      title: "La Biblia",
      description:
        "Creemos que la Biblia es la Palabra inspirada de Dios y nuestra autoridad para la vida y la fe.",
    },
    {
      title: "Dios",
      description:
        "Creemos en un solo Dios que existe eternamente en tres personas: Padre, Hijo y Espíritu Santo.",
    },
    {
      title: "Jesús",
      description:
        "Creemos que Jesús es el Hijo de Dios, que murió y resucitó para darnos salvación y vida eterna.",
    },
    {
      title: "La salvación",
      description:
        "Creemos que la salvación es un regalo de la gracia de Dios, recibido por fe en Jesucristo.",
    },
    {
      title: "El Espíritu Santo",
      description:
        "Creemos que el Espíritu Santo vive en cada creyente y nos da poder para vivir y servir.",
    },
    {
      title: "La Iglesia",
      description:
        "Creemos que somos una familia llamada a reunirnos, crecer juntos y servir a los demás.",
    },
  ],
  pastors: [
    {
      name: "Nombres de los pastores",
      role: "Pastores fundadores",
      bio: "Agrega aquí una breve reseña de los pastores fundadores: cómo comenzó la iglesia, su llamado y su visión para Amistad Cumbres.",
    },
    {
      name: "Nombres de los pastores",
      role: "Pastores principales",
      bio: "Agrega aquí una breve reseña de los pastores principales: su rol actual, su corazón por la iglesia y su familia.",
    },
  ],
};

export const seedMinistries: Ministry[] = [
  {
    _id: "min-reuniones",
    name: "Reuniones Generales",
    description:
      "Nuestras reuniones para toda la familia: adoración, una palabra que transforma y un ambiente para conectar con Dios y con otros.",
    schedule: "Miércoles 8:00 PM · Domingo 11:00 AM y 1:00 PM",
    accent: "gold",
  },
  {
    _id: "min-jovenes",
    name: "Jóvenes (JVNS)",
    description:
      "Un espacio para que los jóvenes vivan su fe con energía, hagan amigos y descubran su propósito.",
    schedule: "Viernes 7:30 PM",
    ageGroup: "Jóvenes y adolescentes",
    accent: "leaf",
  },
  {
    _id: "min-hombria",
    name: "Hombría al Máximo",
    description:
      "Encuentro para hombres que buscan crecer en carácter, fe y liderazgo, viviendo la hombría al máximo.",
    schedule: "Jueves 8:00 PM",
    ageGroup: "Hombres",
    accent: "royal",
  },
  {
    _id: "min-eco",
    name: "E.C.O. — Formación de Líderes",
    description:
      "\"El liderazgo de la iglesia es el eco de la vida interior de quienes la guían.\" Formación para quienes desean servir y liderar.",
    schedule: "Lunes 8:00 PM · una vez al mes presencial",
    accent: "navy",
  },
  {
    _id: "min-crece",
    name: "CRECE",
    description:
      "Escuela de crecimiento con temas como doctrinas fundamentales y manejo del alma, además de programas para los niños.",
    schedule: "Sábados 10:00 AM - 1:00 PM · Sin costo",
    ageGroup: "Todas las edades",
    accent: "petrol",
  },
];

export const seedSmallGroups: SmallGroup[] = [
  {
    _id: "sg-matrimonios-1",
    name: "Matrimonios Cumbres",
    type: "matrimonios",
    leaders: "Carlos y Ana García",
    schedule: "Viernes 8:00 PM",
    format: "presencial",
    description:
      "Un espacio para parejas que desean fortalecer su matrimonio y crecer juntos en la fe.",
    leaderEmail: "hola@amistadcumbres.com",
    order: 1,
  },
  {
    _id: "sg-matrimonios-2",
    name: "Matrimonios Online",
    type: "matrimonios",
    leaders: "Roberto y Laura Méndez",
    schedule: "Martes 7:30 PM",
    format: "online",
    description:
      "Grupo para parejas que prefieren conectarse en línea desde cualquier lugar.",
    leaderEmail: "hola@amistadcumbres.com",
    order: 2,
  },
  {
    _id: "sg-mujeres-1",
    name: "Mujeres de Fe",
    type: "mujeres",
    leaders: "María González",
    schedule: "Miércoles 10:00 AM",
    format: "presencial",
    description:
      "Comunidad de mujeres que se reúnen para estudiar la Biblia, orar y apoyarse mutuamente.",
    leaderEmail: "hola@amistadcumbres.com",
    order: 3,
  },
  {
    _id: "sg-mujeres-2",
    name: "Mujeres Online",
    type: "mujeres",
    leaders: "Patricia Ruiz",
    schedule: "Jueves 8:00 PM",
    format: "online",
    description:
      "Grupo de mujeres en línea para quienes buscan comunidad con horarios flexibles.",
    leaderEmail: "hola@amistadcumbres.com",
    order: 4,
  },
];

export const seedSermons: Sermon[] = [
  {
    _id: "sermon-1",
    title: "Una fe que permanece",
    date: "2026-06-14",
    speaker: "Pastor Amistad Cumbres",
    scripture: "Hebreos 11",
    series: "Fundamentos",
    description:
      "Descubre lo que significa edificar una fe firme que no se mueve ante las circunstancias.",
    videoType: "youtube",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
  {
    _id: "sermon-2",
    title: "El poder de la comunidad",
    date: "2026-06-07",
    speaker: "Pastor Amistad Cumbres",
    scripture: "Hechos 2:42-47",
    series: "Familia",
    description:
      "La iglesia primitiva nos muestra el valor de hacer la vida juntos.",
    videoType: "youtube",
    videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
  {
    _id: "sermon-3",
    title: "Manejo del alma",
    date: "2026-05-31",
    speaker: "Pastor Amistad Cumbres",
    scripture: "Salmos 42",
    series: "CRECE",
    description:
      "Herramientas para cuidar tu mundo interior y vivir en paz con Dios.",
    videoType: "facebook",
    videoUrl: "https://www.facebook.com/amistadcumbres/videos/1234567890",
  },
];

export const seedPosts: Post[] = [
  {
    _id: "post-crece",
    title: "CRECE: Doctrinas Fundamentales y Manejo del Alma",
    date: "2026-06-20",
    endDate: "2026-06-27",
    type: "evento",
    location: "Auditorio AMCU",
    excerpt:
      "Sábados de 10 AM a 1 PM. Temas: Doctrinas Fundamentales (20 jun) y Manejo del Alma (27 jun). Sin costo.",
    accent: "royal",
  },
  {
    _id: "post-dai",
    title: "DAI — Defendiendo a los Inocentes",
    date: "2026-06-13",
    type: "evento",
    location: "Ministerio de niños",
    excerpt:
      "Jornada para concientizar y proteger a los niños contra el abuso infantil.",
    accent: "leaf",
  },
  {
    _id: "post-eco",
    title: "E.C.O. — Inicia la Formación de Líderes",
    date: "2026-04-27",
    type: "noticia",
    location: "Zoom",
    excerpt:
      "Comienza nuestra formación de líderes con el libro \"Sé Líder\" de Paul David Tripp. Lunes 8:00 PM.",
    accent: "navy",
  },
];

export const seedVisitInfo: VisitInfo = {
  address: "Cumbres, Monterrey, Nuevo León (dirección por confirmar)",
  mapEmbedUrl: "",
  mapLinkUrl: "https://maps.google.com/?q=Amistad+Cumbres+Monterrey",
  serviceTimes,
  whatToExpect: [
    {
      title: "Un ambiente cálido",
      description:
        "Desde que llegas, nuestro equipo te recibe con una sonrisa y te ayuda a sentirte en casa.",
    },
    {
      title: "Adoración y una palabra para ti",
      description:
        "Cantamos juntos y escuchamos un mensaje práctico de la Biblia para tu vida.",
    },
    {
      title: "Espacio para tus hijos",
      description:
        "Contamos con programas pensados para los niños para que disfruten mientras tú participas.",
    },
    {
      title: "Ven como eres",
      description:
        "No necesitas vestir de cierta forma ni saber nada de la Biblia. Solo ven tal como eres.",
    },
  ],
  parkingInfo: "Contamos con estacionamiento disponible para nuestras reuniones.",
};
