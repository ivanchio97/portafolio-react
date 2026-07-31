import React, { useMemo, memo } from "react";
import { GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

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

// ---------- Card ----------
const EducationCard = memo(({ education }) => {
  const { logo, alt, title, link, program, year } = education;

  return (
    <motion.div
      variants={itemVariants}
      className="bg-white/90 dark:bg-neutral-900/80 border border-neutral-200 dark:border-neutral-700 rounded-2xl shadow p-6 flex items-center gap-6"
    >
      <div className="w-16 h-16 flex-shrink-0 bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center shadow rounded-xl p-1 overflow-hidden">
        <img
          src={logo}
          alt={alt}
          className="w-full h-full object-contain rounded-lg"
          loading="lazy"
          decoding="async"
          width={64}
          height={64}
        />
      </div>

      <div className="flex flex-col text-left gap-1">
        <h3 className="text-lg sm:text-xl font-semibold text-foreground">
          {title}
        </h3>

        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-primary hover:underline hover:text-foreground dark:hover:text-primary-foreground/70 font-medium transition-colors duration-200"
        >
          {program}
        </a>

        <div className="text-sm text-muted-foreground mt-2">
          <p>
            <span className="font-medium text-foreground/80">
              Periodo:
            </span>{" "}
            {year}
          </p>
        </div>
      </div>
    </motion.div>
  );
});

EducationCard.displayName = "EducationCard";

// ---------- Datos ----------

const ACADEMICS_DATA = [
  {
    logo: "/assets/logos/ut.jfif",
    alt: "UT Logo",
    title: "Universidad Tecnológica de Altamira",
    link: "https://www.utaltamira.edu.mx/ingenieria-en-mecatronica/",
    program: "Ingeniería en Mecatrónica",
    year: "2016 - 2020",
  },
];

const COURSES_DATA = [
  {
    logo: "/assets/logos/codecademy.jpg",
    alt: "Codecademy",
    title: "Codecademy",
    link: "https://www.codecademy.com/profiles/py6323438118/certificates/2682884a0719474f96407efe432fdd87",
    program: "Frontend Engineer Professional Certification",
    year: "2026",
  },
  {
    logo: "/assets/logos/scrimba.png",
    alt: "Scrimba",
    title: "Scrimba",
    link: "https://scrimba.com/@ivanchio97:certs;cert2JbLs3qgBCQrDeYKXfuhZpQyyjfQB2swnfaS4D",
    program: "Advanced React",
    year: "2025",
  },
    {
    logo: "/assets/logos/coderfy.jfif",
    alt: "Coderfy",
    title: "Coderfy",
    link: "#",
    program: "Diplomado en Fullstack",
    year: "2024",
  },
];

// ---------- Componente ----------

const AcademicsComponent = memo(function Academics() {
  const educationCards = useMemo(
    () =>
      ACADEMICS_DATA.map((education, index) => (
        <EducationCard
          key={`${education.title}-${index}`}
          education={education}
        />
      )),
    []
  );

  const courseCards = useMemo(
    () =>
      COURSES_DATA.map((course, index) => (
        <EducationCard
          key={`${course.title}-${index}`}
          education={course}
        />
      )),
    []
  );

  return (
    <div className="w-full min-h-[80vh] flex flex-col items-center justify-center px-4 py-12">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col items-center w-full"
      >
        {/* Título principal */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col items-center text-center"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-12 flex items-center gap-4 text-foreground">
            <GraduationCap className="w-8 h-8 sm:w-11 sm:h-11 text-primary drop-shadow-sm" />
            Formación
          </h2>
        </motion.div>

        <div className="w-full max-w-2xl flex flex-col gap-8">

          {/* Formación académica */}
          <motion.h3
            variants={itemVariants}
            className="text-2xl font-semibold text-foreground"
          >
            Formación académica
          </motion.h3>

          <motion.div
            variants={containerVariants}
            className="flex flex-col gap-6"
          >
            {educationCards}
          </motion.div>

          {/* Formación complementaria */}
          <motion.h3
            variants={itemVariants}
            className="text-2xl font-semibold text-foreground mt-8"
          >
            Formación complementaria
          </motion.h3>

          <motion.div
            variants={containerVariants}
            className="flex flex-col gap-6"
          >
            {courseCards}
          </motion.div>

        </div>
      </motion.div>
    </div>
  );
});

AcademicsComponent.displayName = "Academics";

export default AcademicsComponent;