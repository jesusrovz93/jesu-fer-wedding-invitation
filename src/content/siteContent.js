const MEMORIES_GALLERY_DIRECTORY = "/img/gallery";
const MEMORIES_GALLERY_FILENAMES = Object.freeze([
  "cumple-jesu.jpg",
  "novios.jpg",
  "CumpleFer-73.jpg",
  "IMG_0012.jpg",
  "IMG_1721.jpg",
  "IMG_3867.jpg",
  "IMG_3868.jpg",
  "IMG_4399.jpg",
  "IMG_4882.jpg",
  "IMG_6300.jpg",
  "IMG_7426.jpg",
  "IMG_9091.jpg",
  "IMG_9099.jpg",
  "IMG_9123.jpg",
  "IMG_9133.jpg",
  "Tezza-2947.jpg",
]);

const createMemoryPhoto = (filename, index) => ({
  src: `${MEMORIES_GALLERY_DIRECTORY}/${filename}`,
  label: `Recuerdo ${String(index + 1).padStart(2, "0")}`,
  title: `Momento ${String(index + 1).padStart(2, "0")}`,
  alt: `Recuerdo ${index + 1} de la relacion de Jesu y Fer`,
});

export const siteContent = {
  meta: {
    title: "Jesu & Fer | Invitacion de boda",
    description: "Una invitacion digital para celebrar la boda de Jesu y Fer.",
    socialImage: "/img/photos/cover1 0.jpg",
    structuredDataImages: [
      "/img/photos/cover1 0.jpg",
      "/img/photos/cover1 8.PNG",
    ],
  },
  intro: {
    envelopeTitle: "¡Tenemos una invitación para ti!",
    envelopeHint: "Toca el sello para conocer más detalles.",
  },
  couple: {
    names: "Jesu & Fer",
    eyebrow: "Invitación",
    dateLabel: "Viernes, 12 de junio de 2026",
    locationLabel: "Guasca, Cundinamarca",
    monogram: "J & F",
  },
  music: {
    url: "/audio/you_are_still_the_one.mp3",
    label: "Nuestra cancion",
  },
  hero: {
    kicker: "Queremos contarte que",
    title: "¡Nos casamos!",
    date: "Viernes, 12 de Junio 2026",
    meta: ["Chi-Guaia", "Guasca, Cundinamarca"],
    copy: "Queremos compartir este comienzo contigo, ya que haces parte de nuestra historia.",
    scrollHint: "Explora la invitacion a través del menú",
  },
  countdown: {
    targetDate: "2026-06-12T14:00:00-05:00",
    eyebrow: "Cuenta regresiva",
    titlePrimary: "La cuenta regresiva",
    titleAccent: "Ya comenzó!",
    subtitle: "Cada segundo nos acerca al momento de decir sí para siempre.",
  },
  story: {
    leadEyebrow:
      "Una puerta que Dios abrió permitió que nos conocieramos para crear",
    titlePrimary: "Nuestras",
    titleAccent: "Memorias",
    leadCopy: "",
    verse: {
      text: "Nosotros amamos porque Él nos amó primero.",
      reference: "1 Juan 4:19",
    },
    featureImage: {
      src: `${MEMORIES_GALLERY_DIRECTORY}/${MEMORIES_GALLERY_FILENAMES[0]}`,
      alt: "Un poco de nuestros días juntos",
    },
    gallery: {
      eyebrow: "Antesala del album",
      title: "Una pasarela de recuerdos",
      description:
        "Fotos que pasan una a una, con calma, para contar lo que Dios ha venido escribiendo en nuestra historia antes de llegar al gran día.",
      note: "Una mirada lenta al album antes de descubrir la galeria completa.",
      photos: MEMORIES_GALLERY_FILENAMES.map(createMemoryPhoto),
    },
  },
  events: {
    eyebrow: "Lugar y fecha",
    title: "Dónde y cuándo celebrar",
    list: [
      {
        label: "Ceremonia y recepción",
        date: "12 de junio de 2026",
        time: "2:00 p. m.",
        venue: "Chi Guaia",
        address: "Guasca, Cundinamarca",
        mapsUrl: "https://maps.app.goo.gl/YzBJoCKNvXfUgB1i9",
        mapsLabel: "Ver ubicación",
        note: {
          title: "📍 Cómo llegar",
          location: "Chi Guaia – Guasca, Cundinamarca",
          routes: [
            {
              summary: "Bogotá: vía La Calera → 1 peaje ($14.800)",
            },
            {
              summary: "Sabana: vía Sopó → Guasca",
              items: [
                "1 peaje (cobro principalmente de regreso sur → norte)",
                "Pago con tarjeta disponible",
              ],
            },
          ],
        },
        image: {
          src: "/portrail/chi_guaia.JPG",
          alt: "Lugar de ceremonia y celebración",
        },
      },
    ],
  },
  timeline: {
    eyebrow: "Viernes 12 de junio · 2026",
    title: "Itinerario del día",
    ariaLabel: "Itinerario del día",
    items: [
      {
        icon: "pin",
        time: "2:00 PM",
        title: "Llegada de invitados",
        text: "Te recomendamos llegar puntual. Iniciaremos en punto, por favor planifica tu llegada con anticipación.",
      },
      {
        icon: "rings",
        time: "3:00 PM",
        title: "Inicio de ceremonia",
        text: "¡Vivamos este momento juntos! Te pedimos no usar celular ni tomar fotos o videos durante la ceremonia.",
      },
      {
        icon: "camera",
        time: "4:00 PM",
        title: "Sesion de fotos",
        text: "Acompáñanos con tu mejor actitud y sonrisa para crear recuerdos inolvidables.",
      },
      {
        icon: "dinner",
        time: "5:00 PM",
        title: "Recepción y cena",
        text: "Por favor completa el formulario más abajo para elegir tu menú con anticipación.",
      },
      {
        icon: "hourglass",
        time: "8:30 PM",
        title: "Fin del evento",
        text: "Gracias por acompañarnos en este día tan especial.",
      },
    ],
  },
  dressCode: {
    eyebrow: "Dress code",
    title: "Vestimenta",
    description:
      "Nos encantaría verte en una propuesta formal y sofisticada. Tonos sobrios, cortes limpios y texturas elegantes seran perfectos para la atmosfera de la celebración.",
    sectionTag: "Código de vestimenta",
    visual: {
      src: "/portrail/colors.jpeg",
      alt: "Referencia visual de colores para el dress code",
    },
    cardTitle: "Una presencia elegante y sobria",
    reservedColors: "Colores reservados: Blanco, Beige, Café",
    items: ["Hombres: Formal", "Mujeres: Vestido"],
  },
  gallerySection: {
    eyebrow: "Momentos",
    title: "Nuestra galería",
    description: "",
    items: [
      {
        className: "gallery-card gallery-card--tall",
        src: "/portrail/photos/CumpleFer-29.JPG",
        alt: "Jesu y Fer en un retrato al aire libre",
      },
      {
        className: "gallery-card",
        src: "/portrail/photos/CumpleFer-40.JPG",
        alt: "Detalle fotografico de Jesu y Fer",
      },
      {
        className: "gallery-card gallery-card--focus-center-mobile",
        src: "/portrail/photos/IMG_5859.PNG",
        alt: "Instante espontaneo de la pareja",
      },
      {
        className: "gallery-card gallery-card--wide",
        src: "/portrail/photos/IMG_5857.PNG",
        alt: "Jesu y Fer compartiendo un abrazo",
      },
      {
        className: "gallery-card gallery-card--full",
        src: "/portrail/photos/CumpleFer-42.JPG",
        alt: "Retrato editorial de Jesu y Fer",
      },
    ],
  },
  rsvp: {
    eyebrow: "RSVP",
    title: "Confírmanos tu asistencia",
    nameLabel: "Nombre y apellido",
    namePlaceholder: "Escribe tu nombre",
    attendanceLegend: "Podras acompanarnos?",
    attendingYesLabel: "Sí, con gusto",
    attendingNoLabel: "No podre asistir",
    foodLabel: "Plato principal",
    foodPlaceholder: "Selecciona una opción",
    foodOptions: [
      {
        value: "FILETE NEW YORK",
        label:
          "NEW YORK: Corte de chatas de res maduracion con gran sabor y textura",
      },
      {
        value: "FILETE DE SALMON",
        label:
          "FILETE DE SALMON: Asado al carbón con salsa de ajillo, zuquini verde y amarillo asados, pure de papa criolla",
      },
    ],
    drinkPrimaryLabel: "Bebida 1",
    drinkSecondaryLabel: "Bebida 2",
    drinkPlaceholder: "Selecciona una opción",
    drinkPrimaryOptions: [
      {
        value: "Gaseosa",
        label: "Gaseosa(1): Coca Cola zero, coca cola, ginger ale",
      },
      {
        value: "Botella de agua",
        label: "Botella de agua",
      },
    ],
    drinkSecondaryOptions: [
      {
        value: "Jugo Natural de temporada",
        label: "Jugo Natural de temporada",
      },
      {
        value: "Soda Artesanal",
        label:
          "Soda Artesanal(1): Frutos rojos, Maracuya, Gulupa, Citrica, Lulo",
      },
      {
        value: "Gaseosa",
        label: "Gaseosa(1): Coca Cola zero, coca cola, ginger ale",
      },
      {
        value: "Botella de agua",
        label: "Botella de agua",
      },
    ],
    declineMessage:
      "Gracias por avisarnos. Aunque te vamos a extranar, valoramos mucho que nos lo confirmes con tiempo.",
    notesLabel: "Restricciones alimentarias o mensaje",
    notesPlaceholder: "Cuentanos cualquier detalle importante",
    submitLabel: "Confirmar asistencia",
    loadingLabel: "Enviando...",
  },
  footer: {
    eyebrow: "Viernes, 12 de junio de 2026",
    names: "Jesu & Fer",
    meta: "Hecho con amor · Gracias por acompanarnos",
  },
  faq: {
    eyebrow: "Preguntas frecuentes",
    title: "Detalles importantes",
    items: [
      {
        question: "Habra niños en el evento?",
        answer:
          "Para conservar la dinamica de la celebración, esta invitacion esta pensada para adultos.",
      },
      {
        question: "Tienen mesa de regalos?",
        answer: "Lo mas importante para nosotros es compartir contigo.",
      },
      {
        question: "Hasta cuándo puedo confirmar?",
        answer:
          "Agradecemos confirmar antes del 20 de mayo de 2026 para coordinar cada detalle.",
      },
    ],
  },
};
