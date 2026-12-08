import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

export const translations = {
  en: {
    language: "Language",
    main: {
      title: "Hey, I'm Raisa Guayasamin",
      subtitle: "FrontEnd Developer",
      description:
        "Hi, I'm a frontend developer who loves creating beautiful and user-friendly web interfaces with HTML, CSS, React, Tailwind and JavaScript.",
    },
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      contact: "Contact",
    },
    about: {
      title: "About",
      paragraphs: [
        "I am a developer with over two years of experience in generating code for personal and business projects. I focus on implementing web interfaces that are attractive, functional and accessible, using the best practices and tools of HTML, CSS and JavaScript. I am passionate about web design and continuous learning of new technologies and trends.",
        "In my free time, I enjoy spending time with my husky, who is very playful and loyal. I also like to assemble jigsaw puzzles, which challenge my logic and creativity.",
      ],
    },
    experience: {
      title: "Experience",
      items: [
        {
          position: "Software Developer",
          description:
            "Frontend development using NextJs framework and Tailwind CSS",
        },
        {
          position: "Frontend Developer",
          description:
            "Implementation of the single page application for Alfabelectric using React, redux, typescript and tailwind css",
        },
        {
          position: "Frontend Developer",
          description:
            "Create frontend, SPA using React and deploy to Firebase hosting",
        },
        {
          position: "Frontend Developer",
          description:
            "Development of the SPA prototype for the hospital HCAM inventory control system. It includes user and role control, staff management, hospital equipment maintenance, equipment records and report generation.",
        },
      ],
    },
    projects: {
      title: "Projects",
      descriptions: [
        "E-commerce app with authentication for users and administrators. Management of categories, products and shopping cart.",
        "Web application linked to an electronic device anchored to a garbage can for a solid waste remote management project.",
      ],
    },
    contact: {
      title: "Contact",
      name: "Your name:",
      email: "Your email:",
      message: "Your message:",
      submit: "Submit",
    },
    footer:
      "Built by yours truly. Built with React.js and Tailwind CSS, deployed with Firebase.",
  },
  es: {
    language: "Idioma",
    main: {
      title: "Hola, soy Raisa Guayasamin",
      subtitle: "Desarrolladora Frontend",
      description:
        "Hola, soy desarrolladora frontend y me encanta crear interfaces web atractivas y fáciles de usar con HTML, CSS, React, Tailwind y JavaScript.",
    },
    nav: {
      about: "Sobre mí",
      experience: "Experiencia",
      projects: "Proyectos",
      contact: "Contacto",
    },
    about: {
      title: "Sobre mí",
      paragraphs: [
        "Soy desarrolladora con más de dos años de experiencia creando código para proyectos personales y empresariales. Me enfoco en implementar interfaces web atractivas, funcionales y accesibles, aplicando buenas prácticas y herramientas de HTML, CSS y JavaScript. Me apasiona el diseño web y aprender continuamente sobre nuevas tecnologías y tendencias.",
        "En mi tiempo libre disfruto pasar tiempo con mi husky, que es muy juguetón y leal. También me gusta armar rompecabezas, que ponen a prueba mi lógica y creatividad.",
      ],
    },
    experience: {
      title: "Experiencia",
      items: [
        {
          position: "Desarrolladora de software",
          description:
            "Desarrollo frontend con el framework Next.js y Tailwind CSS.",
        },
        {
          position: "Desarrolladora frontend",
          description:
            "Implementación de la aplicación de página única de Alfabelectric con React, Redux, TypeScript y Tailwind CSS.",
        },
        {
          position: "Desarrolladora frontend",
          description:
            "Desarrollo de una aplicación de página única con React y despliegue en Firebase Hosting.",
        },
        {
          position: "Desarrolladora frontend",
          description:
            "Desarrollo del prototipo de una aplicación de página única para el sistema de control de inventario del hospital HCAM. Incluye control de usuarios y roles, gestión de personal, mantenimiento y hojas de vida de equipos, y generación de informes.",
        },
      ],
    },
    projects: {
      title: "Proyectos",
      descriptions: [
        "Aplicación de comercio electrónico con autenticación para usuarios y administradores. Gestión de categorías, productos y carrito de compras.",
        "Aplicación web conectada a un dispositivo electrónico instalado en un contenedor de basura para gestionar residuos sólidos de forma remota.",
      ],
    },
    contact: {
      title: "Contacto",
      name: "Tu nombre:",
      email: "Tu correo electrónico:",
      message: "Tu mensaje:",
      submit: "Enviar",
    },
    footer:
      "Hecho por Raisa Guayasamin con React.js y Tailwind CSS, desplegado en Firebase.",
  },
} as const;

export type Language = keyof typeof translations;

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>("es");

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }

  return { ...context, copy: translations[context.language] };
};
