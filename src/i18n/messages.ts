import type { ProjectCategory } from "~/data/projects";
import type { Locale } from "./config";

interface Messages {
  navigation: {
    home: string;
    projects: string;
    services: string;
    about: string;
    contact: string;
    menu: string;
    primary: string;
    footer: string;
    skip: string;
    languageName: string;
    linkPending: string;
  };
  home: {
    title: string;
    description: string;
    hero: {
      eyebrow: string;
      heading: string;
      description: string;
      projects: string;
      imageAlt: string;
    };
    services: {
      eyebrow: string;
      heading: string;
      introduction: string;
      cards: Record<
        "commercial" | "residential" | "remodeling" | "management",
        { title: string; description: string }
      >;
    };
    recentWork: {
      eyebrow: string;
      heading: string;
      introduction: string;
      projects: string;
      labels: Record<"kitchen" | "bathroom" | "entry" | "interior", string>;
    };
    about: {
      eyebrow: string;
      heading: string;
      description: string;
      imageAlt: string;
      values: Record<
        "craftsmanship" | "communication" | "detail" | "service",
        string
      >;
    };
    serviceAreas: {
      eyebrow: string;
      heading: string;
      description: string;
    };
  };
  estimate: {
    action: string;
    shortAction: string;
    call: string;
    phonePending: string;
    heading: string;
    description: string;
  };
  contact: {
    name: string;
    phone: string;
    email: string;
    details: string;
    required: string;
    invalidEmail: string;
    invalidPhone: string;
    invalidDetails: string;
    sending: string;
    success: string;
    failure: string;
    previewUnavailable: string;
    confirmationHeading: string;
    returnHome: string;
  };
  projects: {
    heading: string;
    introduction: string;
    imageAlt: string;
    filterLabel: string;
    filters: Record<"all" | ProjectCategory, string>;
    results: string;
  };
  copyright: (name: string, year: string) => string;
  gallery: {
    unavailable: string;
    label: (project: string) => string;
    openPhoto: (number: number, total: number) => string;
    description: (project: string) => string;
  };
  openGraphLocale: string;
}

export const messages = {
  en: {
    navigation: {
      home: "Home",
      projects: "Projects",
      services: "Services",
      about: "About Us",
      contact: "Contact",
      menu: "Menu",
      primary: "Main navigation",
      footer: "Footer navigation",
      skip: "Skip to content",
      languageName: "English",
      linkPending: "Profile URL pending",
    },
    home: {
      title: "General Contractor in Orange County",
      description:
        "Construction and renovation for homes and businesses throughout Orange County.",
      hero: {
        eyebrow: "General Contractor • Orange County",
        heading: "Construction and Remodeling You Can Trust.",
        description:
          "Quality construction and renovation for homes and businesses throughout Orange County.",
        projects: "View Our Projects",
        imageAlt: "Collage of DATOX construction and remodeling projects",
      },
      services: {
        eyebrow: "Our Services",
        heading: "Construction and Remodeling Services",
        introduction: "For homeowners and businesses throughout Orange County.",
        cards: {
          commercial: {
            title: "Commercial Construction",
            description:
              "We build and renovate commercial spaces, including offices, retail stores, and other business facilities.",
          },
          residential: {
            title: "Residential Construction",
            description:
              "We build new living spaces and improve existing homes with practical layouts and carefully finished work.",
          },
          remodeling: {
            title: "Remodeling & Renovations",
            description:
              "We remodel kitchens, bathrooms, and other interiors, including cabinetry, tile, drywall, and painting.",
          },
          management: {
            title: "Project Management",
            description:
              "We coordinate schedules, materials, and trades, keeping you informed throughout construction.",
          },
        },
      },
      recentWork: {
        eyebrow: "Our Projects",
        heading: "Recent Work",
        introduction:
          "See our construction and remodeling work in Orange County.",
        projects: "View All Projects",
        labels: {
          kitchen: "Kitchen Remodel",
          bathroom: "Bathroom Renovation",
          entry: "Entry Update",
          interior: "Interior Renovation",
        },
      },
      about: {
        eyebrow: "About DATOX",
        heading: "Local Expertise. Quality Craftsmanship.",
        description:
          "is an Orange County-based general contracting company focused on quality, reliability, and attention to detail. We work closely with our clients to bring their vision to life, whether it is a remodel, renovation, or a new construction project.",
        imageAlt: "Remodeled kitchen with wood cabinets in a DATOX project",
        values: {
          craftsmanship: "Quality\nCraftsmanship",
          communication: "Honest\nCommunication",
          detail: "Attention\nto Detail",
          service: "Personal\nService",
        },
      },
      serviceAreas: {
        eyebrow: "Service Areas",
        heading: "Proudly Serving Orange County",
        description:
          "We work with homeowners and businesses throughout Orange County, from updating a single room to coordinating a full renovation.",
      },
    },
    estimate: {
      action: "Request an Estimate",
      shortAction: "Get Estimate",
      call: "Call Us",
      phonePending: "Business phone number pending",
      heading: "Let’s Build Your Project",
      description: "Have a project in mind? Get in touch to discuss it.",
    },
    contact: {
      name: "Name",
      phone: "Phone",
      email: "Email",
      details: "Project Details",
      required: "Please fill in this field.",
      invalidEmail: "Enter a valid email address.",
      invalidPhone:
        "Enter a phone number with 7 to 15 digits, including the area code.",
      invalidDetails: "Enter at least 10 characters about your project.",
      sending: "Sending your request…",
      success: "Your estimate request was submitted. Thank you!",
      failure:
        "We couldn’t submit your request. Your details are still here. Please try again.",
      previewUnavailable:
        "Estimate submissions are unavailable during this preview.",
      confirmationHeading: "Estimate request received",
      returnHome: "Back to homepage",
    },
    projects: {
      heading: "Our Projects",
      introduction:
        "A look at some of our recent construction and remodeling projects throughout Orange County.",
      imageAlt: "Remodeled kitchen in the Laguna Hills House Remodel project",
      filterLabel: "Filter projects by type",
      filters: {
        all: "All Projects",
        kitchens: "Kitchens",
        bathrooms: "Bathrooms",
        "home-renovations": "Home Renovations",
        "exterior-work": "Exterior Work",
      },
      results: "{count} projects shown",
    },
    copyright: (name, year) => `© ${year} ${name}`,
    gallery: {
      unavailable: "Project photos are temporarily unavailable.",
      label: (project) => `${project} photo gallery`,
      openPhoto: (number, total) => `Open photo ${number} of ${total}`,
      description: (project) =>
        `View the DATOX Construction photo gallery for ${project}.`,
    },
    openGraphLocale: "en_US",
  },
  es: {
    navigation: {
      home: "Inicio",
      projects: "Proyectos",
      services: "Servicios",
      about: "Nosotros",
      contact: "Contacto",
      menu: "Menú",
      primary: "Navegación principal",
      footer: "Navegación del pie de página",
      skip: "Saltar al contenido",
      languageName: "Español",
      linkPending: "Enlace del perfil pendiente",
    },
    home: {
      title: "Contratista general en el condado de Orange",
      description:
        "Servicios de construcción y renovación para hogares y negocios en el condado de Orange.",
      hero: {
        eyebrow: "Contratista general • Condado de Orange",
        heading: "Construcción y remodelación en las que puedes confiar.",
        description:
          "Construcción y renovación de calidad para hogares y negocios en todo el condado de Orange.",
        projects: "Ver nuestros proyectos",
        imageAlt:
          "Collage de proyectos de construcción y remodelación de DATOX",
      },
      services: {
        eyebrow: "Nuestros servicios",
        heading: "Servicios de construcción y remodelación",
        introduction:
          "Para propietarios de viviendas y negocios en todo el condado de Orange.",
        cards: {
          commercial: {
            title: "Construcción comercial",
            description:
              "Construimos y renovamos espacios comerciales, como oficinas, tiendas y otras instalaciones.",
          },
          residential: {
            title: "Construcción residencial",
            description:
              "Construimos y mejoramos viviendas con distribuciones prácticas y acabados bien ejecutados.",
          },
          remodeling: {
            title: "Remodelación y renovaciones",
            description:
              "Remodelamos cocinas, baños y otros interiores, con trabajos de gabinetes, azulejos, paneles de yeso y pintura.",
          },
          management: {
            title: "Gestión de proyectos",
            description:
              "Coordinamos los plazos, los materiales y los equipos de trabajo, y te mantenemos al tanto de los avances.",
          },
        },
      },
      recentWork: {
        eyebrow: "Nuestros proyectos",
        heading: "Trabajos recientes",
        introduction:
          "Conoce nuestros proyectos de construcción y remodelación en el condado de Orange.",
        projects: "Ver todos los proyectos",
        labels: {
          kitchen: "Remodelación de cocina",
          bathroom: "Renovación de baño",
          entry: "Renovación de entrada",
          interior: "Renovación de interiores",
        },
      },
      about: {
        eyebrow: "Sobre DATOX",
        heading: "Experiencia local. Trabajo de calidad.",
        description:
          "es una empresa de contratación general con sede en el condado de Orange que se enfoca en la calidad, la confiabilidad y la atención a los detalles. Colaboramos de cerca con nuestros clientes para hacer realidad su visión, ya sea una remodelación, una renovación o una obra nueva.",
        imageAlt:
          "Cocina remodelada con gabinetes de madera en un proyecto de DATOX",
        values: {
          craftsmanship: "Trabajo\nde calidad",
          communication: "Comunicación\nhonesta",
          detail: "Atención\na los detalles",
          service: "Servicio\npersonalizado",
        },
      },
      serviceAreas: {
        eyebrow: "Zona de servicio",
        heading: "Al servicio del condado de Orange",
        description:
          "Atendemos a propietarios y negocios en todo el condado de Orange, desde remodelaciones de una habitación hasta renovaciones completas.",
      },
    },
    estimate: {
      action: "Solicitar un presupuesto",
      shortAction: "Presupuesto",
      call: "Llámanos",
      phonePending: "Número de teléfono pendiente",
      heading: "Construyamos tu proyecto",
      description: "¿Tienes un proyecto en mente? Contáctanos para conversar.",
    },
    contact: {
      name: "Nombre",
      phone: "Teléfono",
      email: "Correo electrónico",
      details: "Detalles del proyecto",
      required: "Completa este campo.",
      invalidEmail: "Ingresa un correo electrónico válido.",
      invalidPhone:
        "Ingresa un teléfono con 7 a 15 dígitos, incluido el código de área.",
      invalidDetails: "Escribe al menos 10 caracteres sobre tu proyecto.",
      sending: "Enviando tu solicitud…",
      success: "Tu solicitud de presupuesto fue enviada. ¡Gracias!",
      failure:
        "No pudimos enviar tu solicitud. Tus datos siguen en el formulario. Vuelve a intentarlo.",
      previewUnavailable:
        "Las solicitudes de presupuesto no están disponibles durante esta vista previa.",
      confirmationHeading: "Solicitud de presupuesto recibida",
      returnHome: "Volver a la página principal",
    },
    projects: {
      heading: "Nuestros proyectos",
      introduction:
        "Conoce algunos de nuestros proyectos recientes de construcción y remodelación en todo el condado de Orange.",
      imageAlt:
        "Cocina renovada en el proyecto de remodelación de Laguna Hills",
      filterLabel: "Filtrar proyectos por tipo",
      filters: {
        all: "Todos los proyectos",
        kitchens: "Cocinas",
        bathrooms: "Baños",
        "home-renovations": "Renovaciones de viviendas",
        "exterior-work": "Trabajos exteriores",
      },
      results: "Se muestran {count} proyectos",
    },
    copyright: (name, year) => `© ${year} ${name}`,
    gallery: {
      unavailable:
        "Las fotos del proyecto no están disponibles por el momento.",
      label: (project) => `Galería de fotos de ${project}`,
      openPhoto: (number, total) => `Abrir foto ${number} de ${total}`,
      description: (project) =>
        `Consulta la galería de fotos del proyecto ${project} de DATOX Construction.`,
    },
    openGraphLocale: "es_US",
  },
} satisfies Record<Locale, Messages>;
