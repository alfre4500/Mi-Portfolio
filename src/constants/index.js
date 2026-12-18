const navLinks = [
  { id: 1, name: "Proyectos", type: "finder" },
  { id: 3, name: "Contacto", type: "contact" },
  { id: 4, name: "CV", type: "resume" },
];

const navIcons = [
  { id: 1, img: "/icons/wifi.svg" },
  { id: 2, img: "/icons/search.svg" },
  { id: 3, img: "/icons/user.svg" },
  { id: 4, img: "/icons/mode.svg" },
];

const dockApps = [
  { id: "finder", name: "Proyectos", tooltip: "Proyectos", icon: "finder.png", canOpen: true },
  { id: "safari", name: "Certificados", tooltip: "Certificados", icon: "safari.png", canOpen: true },
  { id: "photos", name: "Sobre mí", tooltip: "Sobre mí", icon: "photos.png", canOpen: true },
  { id: "contact", name: "Contacto", tooltip: "Contacto", icon: "contact.png", canOpen: true },
  { id: "terminal", name: "Habilidades", tooltip: "Habilidades", icon: "terminal.png", canOpen: true },
  { id: "trash", name: "Archivo", tooltip: "Archivo", icon: "trash.png", canOpen: true },
];

const certificates = [
  {
    id: 1,
    title: "Gestión de Proyectos de Google",
    titleEn: "Google Project Management Professional Certificate",
    issuer: "Coursera / Google",
    date: "3 Feb, 2025",
    dateEn: "Feb 3, 2025",
    image: "/images/cert-google-pm.jpg",
    link: "https://www.coursera.org/account/accomplishments/specialization/TSL78M9M6NVC",
    description:
      "Certificado profesional de 6 cursos enfocado en la gestión tradicional y ágil de proyectos, abarcando planificación, manejo de riesgos y ejecución con Scrum.",
    descriptionEn:
      "6-course professional certificate focused on traditional and agile project management, covering planning, risk management, and Scrum execution.",
  },
];

const techStack = [
  {
    category: "Frontend",
    categoryEn: "Frontend",
    items: ["React.js", "Next.js", "TypeScript", "GSAP", "Three.js", "React Three Fiber", "Vite"],
  },
  {
    category: "Mobile",
    categoryEn: "Mobile",
    items: ["React Native", "Expo"],
  },
  {
    category: "Estilado y Maquetación",
    categoryEn: "Styling & Layout",
    items: ["Tailwind CSS", "Sass", "CSS", "HTML", "Bootstrap", "NativeWind"],
  },
  {
    category: "Backend",
    categoryEn: "Backend",
    items: ["Node.js", "Express", "Spring"],
  },
  {
    category: "Base de datos",
    categoryEn: "Databases",
    items: ["MongoDB", "PostgreSQL", "MySQL", "Mongoose"],
  },
  {
    category: "Herramientas",
    categoryEn: "Tools",
    items: ["Git", "GitHub", "Stripe", "Figma", "Zustand", "Axios", "Clerk", "Trello", "Notion", "Cloudinary"],
  },
];

const socials = [
  { id: 1, text: "GitHub", icon: "/icons/github.svg", bg: "#24292e", link: "https://github.com/alfre4500" },
  { id: 4, text: "LinkedIn", icon: "/icons/linkedin.svg", bg: "#0a66c2", link: "https://www.linkedin.com/in/alfredoagortiz/" },
];

const photosLinks = [
  { id: 1, icon: "/icons/gicon1.svg", title: "Library" },
  { id: 2, icon: "/icons/gicon2.svg", title: "Memories" },
  { id: 3, icon: "/icons/file.svg", title: "Places" },
  { id: 4, icon: "/icons/gicon4.svg", title: "People" },
  { id: 5, icon: "/icons/gicon5.svg", title: "Favorites" },
];

export { navLinks, navIcons, dockApps, certificates, techStack, socials, photosLinks };

const WORK_LOCATION = {
  id: "folder-work",
  type: "work",
  name: "Proyectos",
  nameEn: "Projects",
  icon: "/icons/work.svg",
  kind: "folder",
  fileType: "folder",
  children: [
    {
      id: "project-nike",
      name: "Nike E-Commerce Clone",
      icon: "/images/folder.png",
      kind: "folder",
      fileType: "folder",
      position: "top-10 left-5",
      windowPosition: "top-4 left-5",
      summary:
        "Clon de e-commerce de alto rendimiento desarrollado con React, animaciones GSAP y Zustand para el manejo de estado. Incluye integración completa con Stripe para simulación de pagos seguros.",
      summaryEn:
        "High-performance e-commerce clone built with React, GSAP animations, and Zustand state management. Features full Stripe integration for simulated checkout flows.",
      tech: ["React", "GSAP", "Zustand", "Stripe", "Tailwind CSS"],
      demoUrl: "https://nike-ecommerce-clone-khaki.vercel.app/",
      repoUrl: "https://github.com/alfre4500/nike-ecommerce-clone",
      children: [
        {
          id: "nike-txt",
          name: "Proyecto Nike.txt",
          nameEn: "Nike Project.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "Clon de e-commerce de alto rendimiento. Desarrollado con React, animaciones GSAP y Zustand para el manejo de estado. Incluye integración completa con Stripe para simulación de pagos seguros.",
          ],
          descriptionEn: [
            "High-performance e-commerce clone built with React, GSAP animations, and Zustand for state management. Includes complete Stripe integration for simulated secure payments.",
          ],
        },
        {
          id: "nike-web",
          name: "Live Demo",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://nike-ecommerce-clone-khaki.vercel.app/",
          position: "top-10 right-20",
        },
        {
          id: "nike-github",
          name: "Repositorio",
          nameEn: "Repository",
          icon: "/icons/github-black.svg",
          kind: "file",
          fileType: "url",
          href: "https://github.com/alfre4500/nike-ecommerce-clone",
          position: "top-60 right-20",
        },
      ],
    },
    {
      id: "project-nuevo",
      name: "MacBook Pro 3D (GSAP)",
      icon: "/images/folder.png",
      kind: "folder",
      fileType: "folder",
      position: "top-10 left-32",
      windowPosition: "top-[25vh] left-20",
      summary:
        "Experiencia interactiva inspirada en Apple que combina modelos 3D con Three.js y animaciones vinculadas al scroll con GSAP para crear una landing inmersiva y responsiva.",
      summaryEn:
        "Interactive Apple-inspired showcase combining 3D models with Three.js and scroll-linked GSAP animations to deliver an immersive, responsive frontend experience.",
      tech: ["React", "Three.js", "GSAP", "Tailwind CSS"],
      demoUrl: "https://macbook-gsap-ebon.vercel.app/",
      repoUrl: "https://github.com/alfre4500/MACBOOK-GSAP",
      children: [
        {
          id: "nuevo-txt",
          name: "Descripcion.txt",
          nameEn: "Description.txt",
          icon: "/images/txt.png",
          kind: "file",
          fileType: "txt",
          position: "top-5 left-10",
          description: [
            "Este proyecto es un clon interactivo del MacBook Pro que utiliza modelos 3D y animaciones vinculadas al scroll para crear una experiencia inmersiva. Mi objetivo es demostrar habilidades en React, Three.js y desarrollo Frontend responsivo.",
          ],
          descriptionEn: [
            "An interactive MacBook Pro showcase using 3D models and scroll-linked GSAP animations to create an immersive experience, showcasing React, Three.js, and responsive Frontend skills.",
          ],
        },
        {
          id: "macbook-web",
          name: "Live Demo",
          icon: "/images/safari.png",
          kind: "file",
          fileType: "url",
          href: "https://macbook-gsap-ebon.vercel.app/",
          position: "top-40 left-20",
        },
        {
          id: "macbook-github",
          name: "Repositorio",
          nameEn: "Repository",
          icon: "/icons/github-black.svg",
          kind: "file",
          fileType: "url",
          href: "https://github.com/alfre4500/MACBOOK-GSAP",
          position: "top-10 right-20",
        },
      ],
    },
  ],
};

const ABOUT_LOCATION = {
  id: "folder-about",
  type: "about",
  name: "Acerca de mí",
  nameEn: "About me",
  icon: "/icons/info.svg",
  kind: "folder",
  fileType: "folder",
  children: [
    {
      id: "about-me-png",
      name: "me.png",
      icon: "/images/image.png",
      kind: "file",
      fileType: "img",
      position: "top-10 left-5",
      imageUrl: "/images/yop.jpg",
    },
    {
      id: "about-txt",
      name: "acerca-de-mí.txt",
      nameEn: "about-me.txt",
      icon: "/images/txt.png",
      kind: "file",
      fileType: "txt",
      position: "top-60 left-5",
      subtitle: "Conoce al Desarrollador",
      subtitleEn: "Meet the Developer",
      image: "/images/alfre2.jpg",
      description: [
        "¡Hola! Soy desarrollador Frontend de San Juan, Argentina. Me especializo en construir aplicaciones web modernas, rápidas y visualmente atractivas usando React, Next.js y Tailwind CSS. Mi enfoque está en escribir código limpio y diseñar interfaces centradas en el usuario.",
      ],
      descriptionEn: [
        "Hello! I'm a Frontend developer from San Juan, Argentina. I specialize in building modern, fast, and visually engaging web applications using React, Next.js, and Tailwind CSS. My focus is on clean code and user-centered interface design.",
      ],
    },
  ],
};

const RESUME_LOCATION = {
  id: "folder-resume",
  type: "resume",
  name: "CV",
  nameEn: "Resume",
  icon: "/icons/file.svg",
  kind: "folder",
  fileType: "folder",
  children: [
    {
      id: "resume-pdf",
      name: "Alfredo-Aguero-CV.pdf",
      nameEn: "Alfredo-Aguero-Resume.pdf",
      icon: "/images/pdf.png",
      kind: "file",
      fileType: "pdf",
    },
  ],
};

const TRASH_LOCATION = {
  id: "folder-trash",
  type: "trash",
  name: "Archivo",
  nameEn: "Archive",
  icon: "/icons/trash.svg",
  kind: "folder",
  fileType: "folder",
  children: [
    {
      id: "doc-cv",
      name: "Currículum",
      nameEn: "Resume",
      icon: "/images/pdf.png",
      kind: "file",
      fileType: "pdf",
      description: ["Descarga mi CV en PDF."],
      href: "/files/Alfredo.Aguero.CV.pdf?v=2",
    },
    {
      id: "doc-certificates",
      name: "Certificados",
      nameEn: "Certificates",
      icon: "/images/safari.png",
      kind: "file",
      fileType: "safari",
      description: ["Mira mis certificaciones y cursos completados."],
    },
    {
      id: "doc-projects",
      name: "Proyectos",
      nameEn: "Projects",
      icon: "/images/folder.png",
      kind: "file",
      fileType: "work",
      description: ["Accede a una selección de proyectos reales."],
    },
    {
      id: "doc-contact",
      name: "Contacto",
      nameEn: "Contact",
      icon: "/images/contact.png",
      kind: "file",
      fileType: "contact",
      description: ["Escríbeme para cualquier propuesta o consultoría."],
    },
  ],
};

export const locations = {
  work: WORK_LOCATION,
  about: ABOUT_LOCATION,
  resume: RESUME_LOCATION,
  trash: TRASH_LOCATION,
};

const INITIAL_Z_INDEX = 1000;

const WINDOW_CONFIG = {
  finder: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null, isMaximised: false },
  contact: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null, isMaximised: false },
  resume: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null, isMaximised: false },
  safari: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null, isMaximised: false },
  photos: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null, isMaximised: false },
  terminal: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null, isMaximised: false },
  txtfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null, isMaximised: false },
  imgfile: { isOpen: false, zIndex: INITIAL_Z_INDEX, data: null, isMaximised: false },
  trash: {
    isOpen: false,
    zIndex: INITIAL_Z_INDEX,
    data: null,
    title: "Archivo",
    width: 760,
    height: 520,
    isMinimised: false,
    isMaximised: false,
  },
  about: {
    isOpen: false,
    zIndex: INITIAL_Z_INDEX,
    data: null,
    title: "Sobre mí",
    width: 800,
    height: 600,
    isMinimised: false,
    isMaximised: false,
  },
};

export { INITIAL_Z_INDEX, WINDOW_CONFIG };
