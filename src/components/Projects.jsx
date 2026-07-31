import React, { memo, useMemo } from "react";
import { Code, ExternalLink, FolderKanban } from "lucide-react";
import { motion } from "framer-motion";

// --- Animation Variants (The "Staggered Entrance" Pattern) ---
// This container will orchestrate the animation for the whole page
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15, // Time delay between each child animating in
    },
  },
};

// This variant will be used by each item in the container
const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};


// --- Child Component (No changes needed) ---
const ProjectCard = memo(({ project }) => {
  return (
    // This card is now an item in the grid's stagger animation
    <motion.div
      variants={itemVariants}
      className="bg-white/90 dark:bg-neutral-900/80 border border-neutral-200 dark:border-neutral-700 rounded-2xl shadow p-6 flex flex-col h-full"
    >
      <h3 className="text-xl font-bold text-foreground mb-3 leading-tight">
        {project.title}
      </h3>
      <p className="text-base text-muted-foreground mb-4 flex-grow">
        {project.desc}
      </p>
      <div className="flex flex-wrap gap-2 mb-5 mt-auto">
        {project.tags.map((tag, tagIndex) => (
          <span
            key={tagIndex}
            className="px-3 py-1 rounded-full text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 border border-neutral-300 dark:border-neutral-600"
          >
            {tag}
          </span>
        ))}
      </div>
      <div className="flex gap-4 flex-wrap">
        {project.links.map((link, linkIndex) => (
          <a
            key={linkIndex}
            href={link.href}
            className="flex items-center gap-2 text-primary font-semibold text-sm hover:underline hover:text-foreground dark:hover:text-primary-foreground/60 transition-colors duration-200"
            target="_blank"
            rel="noopener noreferrer"
          >
            {link.type === "code" ? (
              <Code className="w-4 h-4" />
            ) : (
              <ExternalLink className="w-4 h-4" />
            )}
            {link.type === "code" ? "Code" : "Demo"}
          </a>
        ))}
      </div>
    </motion.div>
  );
});
ProjectCard.displayName = "ProjectCard";


// --- Main Projects Component ---
function ProjectsComponent() {
  const projectsData = useMemo(
    () => [
  {
    title: "Sistema de gestión para óptica",
    desc: "Aplicación de escritorio desarrollada para la gestión de expedientes clínicos en una óptica. Permite registrar, consultar, editar y eliminar pacientes, además de crear respaldos locales de la base de datos para trabajar completamente sin conexión.",
    tags: [
      "React",
      "Electron",
      "SQLite",
      "Node.js",
      "IPC"
    ],
    links: [
      // { type: "demo", href: "" },
      // { type: "code", href: "" }
    ]
  },

  {
    title: "Sistema de asistencia",
    desc: "Aplicación web para registrar y consultar asistencias por grupo y fecha. Incluye autenticación mediante JWT, manejo de sesiones y almacenamiento de la información en MySQL a través de una API desarrollada con Express.",
    tags: [
      "React",
      "Node.js",
      "Express",
      "MySQL",
      "JWT"
    ],
    links: [
      // { type: "demo", href: "" },
      // { type: "code", href: "" }
    ]
  },

  {
    title: "Study Tracker",
    desc: "Aplicación para organizar y dar seguimiento al aprendizaje de diferentes temas. Permite registrar el progreso del usuario en tiempo real utilizando Firebase y facilita la planificación del estudio mediante una interfaz intuitiva.",
    tags: [
      "React",
      "Firebase",
      "Firestore"
    ],
    links: [
      // { type: "demo", href: "" },
      // { type: "code", href: "" }
    ]
  },

  {
    title: "DungeonCode",
    desc: "Aplicación educativa gamificada para practicar conceptos de programación mediante niveles, preguntas y desafíos interactivos. Diseñada para hacer el aprendizaje más dinámico y motivador.",
    tags: [
      "React",
      "JavaScript",
      "CSS"
    ],
    links: [
      // { type: "demo", href: "" },
      // { type: "code", href: "" }
    ]
  },

  {
    title: "Uber Eats Clone",
    desc: "Clon funcional de la interfaz de Uber Eats desarrollado para practicar el consumo de APIs, componentes reutilizables y diseño responsive. Permite explorar restaurantes y simular la experiencia de navegación de la plataforma.",
    tags: [
      "React",
      "JavaScript",
      "CSS",
      "API"
    ],
    links: [
      {
        type: "demo",
        href: "https://uber-eats-clon.netlify.app/"
      },
      // { type: "code", href: "" }
    ]
  },

  {
    title: "Biblia Quizz",
    desc: "Juego web de preguntas y respuestas sobre la Biblia. Incluye sistema de puntuación y retroalimentación inmediata para reforzar el aprendizaje de forma entretenida.",
    tags: [
      "React",
      "JavaScript",
      "CSS"
    ],
    links: [
      {
        type: "demo",
        href: "https://biblia-quizz.netlify.app/"
      },
      // { type: "code", href: "" }
    ]
  }
],
    []
  );

  return (
    <div className="w-full min-h-[80vh] flex flex-col items-center justify-center px-4 py-12">
      {/* 1. This is the SINGLE animation container for the whole page. */}
      {/* It uses `animate`, not `whileInView`, for guaranteed execution. */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col items-center w-full"
      >
        {/* Item 1: The header text block */}
        <motion.div variants={itemVariants} className="flex flex-col items-center text-center">
            <h2 className="text-4xl sm:text-5xl font-bold text-center mb-4 flex items-center gap-4 text-foreground">
                <FolderKanban className="w-8 h-8 sm:w-11 sm:h-11 text-primary drop-shadow-sm" />
                Proyectos
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-center mb-10">
                Aquí encontrarás una selección de los proyectos en los que he trabajado. Cada uno representa un reto diferente y demuestra mis conocimientos en desarrollo frontend, backend y aplicaciones de escritorio.
            </p>
        </motion.div>

        {/* Item 2: The entire project card grid animates in as one block... */}
        <motion.div
          // It is ALSO a container for its own children (the cards)
          variants={containerVariants}
          className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projectsData.map((project, index) => (
            <ProjectCard key={index} project={project} />
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}

// Export the memoized component in a standard way
export default memo(ProjectsComponent);