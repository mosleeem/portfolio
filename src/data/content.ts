export type Lang = "fr" | "en";

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  bullets: string[];
  tags: string[];
  links?: { demo?: string; github?: string };
};

export type Project = {
  name: string;
  period: string;
  description: string[];
  tags: string[];
};

export type FreelanceProject = {
  name: string;
  client: string;
  period: string;
  description: string[];
  tags: string[];
};

export type EducationItem = {
  degree: string;
  school: string;
  location: string;
  period: string;
  detail?: string;
};

export type SkillGroup = { label: string; skills: string[] };
export type SpokenLanguage = { name: string; level: string };

export type Content = {
  meta: { title: string; description: string };
  nav: {
    about: string;
    experience: string;
    freelance: string;
    projects: string;
    skills: string;
    contact: string;
    cta: string;
  };
  hero: {
    badge: string;
    role: string;
    tagline: string;
    cta: string;
    code: {
      role: string;
      location: string;
      currently: string;
      status: string;
    };
  };
  about: {
    eyebrow: string;
    title: string;
    locationLabel: string;
    locationValue: string;
    educationLabel: string;
    languagesLabel: string;
  };
  experience: {
    eyebrow: string;
    title: string;
    currentBadge: string;
    viewDemo: string;
    viewCode: string;
    items: Experience[];
  };
  freelance: {
    eyebrow: string;
    title: string;
    items: FreelanceProject[];
  };
  projects: {
    eyebrow: string;
    title: string;
    moreOnGithub: string;
    items: Project[];
  };
  skills: {
    eyebrow: string;
    title: string;
    softSkillsLabel: string;
    groups: SkillGroup[];
    softSkills: string[];
  };
  education: {
    eyebrow: string;
    title: string;
    items: EducationItem[];
  };
  contact: {
    eyebrow: string;
    title: string;
    intro: string;
    emailLabel: string;
    phoneLabel: string;
    linkedinLabel: string;
    githubLabel: string;
  };
  footer: {
    rights: string;
    builtWith: string;
  };
  summary: string;
  spokenLanguages: SpokenLanguage[];
};

export const content: Record<Lang, Content> = {
  fr: {
    meta: {
      title: "Mohamed Moslem — Développeur Full Stack & IA",
      description:
        "Mohamed Moslem — Développeur Web Full Stack & IA. Portfolio, projets et expérience professionnelle.",
    },
    nav: {
      about: "À propos",
      experience: "Expérience",
      freelance: "Freelance",
      projects: "Projets",
      skills: "Compétences",
      contact: "Contact",
      cta: "Me contacter",
    },
    hero: {
      badge: "Disponible pour de nouvelles opportunités",
      role: "Développeur Web Full Stack & IA",
      tagline:
        "Je conçois des architectures backend et des workflows d'IA agentique, avec une expérience concrète en fintech et secteur bancaire.",
      cta: "Me contacter",
      code: {
        role: "Ingénieur Full-Stack & IA",
        location: "Tunisie",
        currently: "Auvelisse — Fintech",
        status: "disponible",
      },
    },
    about: {
      eyebrow: "À propos",
      title: "Qui suis-je",
      locationLabel: "Localisation",
      locationValue: "Tunisie",
      educationLabel: "Formation",
      languagesLabel: "Langues",
    },
    experience: {
      eyebrow: "Parcours",
      title: "Expérience professionnelle",
      currentBadge: "actuel",
      viewDemo: "Voir le site",
      viewCode: "Voir le code",
      items: [
        {
          role: "Ingénieur Backend Java",
          company: "Auvelisse — Startup Fintech",
          location: "Télétravail · Lisbonne, Portugal",
          period: "Avril 2026 — Présent",
          current: true,
          bullets: [
            "Développement d'APIs REST sécurisées pour une plateforme fintech de paiement en ligne (Spring Boot, PostgreSQL, Docker)",
            "Conception d'une architecture microservices conteneurisée garantissant la scalabilité et la fiabilité des transactions financières",
            "Participation aux décisions d'architecture et aux revues de code au sein d'une équipe internationale agile",
          ],
          tags: ["Spring Boot", "PostgreSQL", "Docker", "Microservices"],
        },
        {
          role: "Ingénieur IA Agentique (Stage)",
          company: "Talan Consulting",
          location: "Tunis, Tunisie",
          period: "Février 2026 — Juin 2026",
          bullets: [
            "Développement d'un pipeline multi-agents (LangGraph) pour automatiser la migration d'applications Angular monolithiques vers une architecture MicroFrontend, réduisant l'effort manuel de ~85%",
          ],
          tags: ["LangGraph", "IA Agentique", "Angular", "MicroFrontend"],
        },
        {
          role: "Ingénieur Logiciel (Stage)",
          company: "GTI — Générale Tunisienne de l'Informatique",
          location: "Tunis, Tunisie",
          period: "Juin 2025 — Août 2025",
          bullets: [
            "Amélioration d'une plateforme de virement bancaire en microservices (Spring Boot, Angular), réduisant le temps de réponse de ~30%",
            "Implémentation de services de reporting, d'audit et de notification avec Kafka et déploiement Docker",
          ],
          tags: ["Spring Boot", "Angular", "Kafka", "Docker"],
        },
        {
          role: "Développement d'une application bancaire",
          company: "STB Bank",
          location: "Tunis, Tunisie",
          period: "Mai 2025 — Juin 2025",
          bullets: [
            "Conception d'une application web bancaire complète (Angular, Spring Boot, PostgreSQL) avec système de prise de rendez-vous et carte interactive OpenStreetMap",
          ],
          tags: ["Angular", "Spring Boot", "PostgreSQL", "OpenStreetMap"],
          links: {
            demo: "https://elaborate-otter-5e6a66.netlify.app/",
            github: "https://github.com/mosleeem/STB_BankingApp_Frontend",
          },
        },
        {
          role: "Ingénieur Logiciel (Stage)",
          company: "Tunisair",
          location: "Tunis, Tunisie",
          period: "Juin 2024 — Juillet 2024",
          bullets: [
            "Migration et optimisation de données Oracle (+10 millions de lignes) via solution BULK, améliorant la vitesse de récupération de ~60%",
          ],
          tags: ["Oracle", "Data Migration", "SQL"],
        },
      ],
    },
    freelance: {
      eyebrow: "Freelance",
      title: "Missions freelance",
      items: [
        {
          name: "Application de Gestion des Vidanges",
          client: "Kiosque Agil — Sidi Bou Saïd",
          period: "Juin — Juillet 2026",
          description: [
            "Application desktop pour la gestion des vidanges : planification des interventions, suivi par véhicule et historique complet",
            "Interface pensée pour un usage rapide au quotidien par les opérateurs du kiosque",
          ],
          tags: ["Java", "JavaFX", "PostgreSQL", "Desktop"],
        },
        {
          name: "Application de Gestion de Stock",
          client: "Kiosque Agil — Sidi Bou Saïd",
          period: "Juin — Juillet 2026",
          description: [
            "Application desktop de gestion de stock : suivi des entrées/sorties, alertes de réapprovisionnement et inventaire en temps réel",
          ],
          tags: ["Java", "JavaFX", "PostgreSQL", "Desktop"],
        },
        {
          name: "Application de Gestion des Index",
          client: "Kiosque StarOil — Carthage",
          period: "Juin — Juillet 2026",
          description: [
            "Application desktop de gestion des index de pompes à carburant : saisie des relevés, suivi des écarts et historique par pompe",
          ],
          tags: ["Java", "JavaFX", "PostgreSQL", "Desktop"],
        },
      ],
    },
    projects: {
      eyebrow: "Projets",
      title: "Projets académiques",
      moreOnGithub: "Plus de projets sur",
      items: [
        {
          name: "Application Mobile de Dépannage Routier",
          period: "Septembre 2024 — Mai 2025",
          description: [
            "Application mobile Flutter avec Firebase et backend Spring Boot — géolocalisation, demandes en temps réel, authentification",
            "Projet d'équipe sur 7 mois avec gestion agile et intégration continue",
          ],
          tags: ["Flutter", "Firebase", "Spring Boot"],
        },
        {
          name: "Plateforme Web de Gestion de Films et Réservations Cinéma",
          period: "Décembre 2024 — Janvier 2025",
          description: [
            "Plateforme web complète en Jakarta EE pour la gestion des films, séances, réservations et utilisateurs avec interface d'administration",
          ],
          tags: ["Jakarta EE", "Java", "Web", "MySQL"],
        },
        {
          name: "Moteur de Recherche Java à Index Inversé",
          period: "Mars 2024 — Avril 2024",
          description: [
            "Moteur de recherche basé sur un index inversé, réduisant le temps de requête de ~50% sur de larges jeux de données textuelles",
            "Interface de requêtes pour le traitement de millions d'enregistrements, réduisant le temps de réponse de ~40%",
          ],
          tags: ["Java", "Algorithmes", "Data Structures"],
        },
      ],
    },
    skills: {
      eyebrow: "Compétences",
      title: "Ma boîte à outils",
      softSkillsLabel: "Soft Skills",
      groups: [
        { label: "Langages", skills: ["Java", "Python", "JavaScript", "TypeScript", "C/C++", "C#"] },
        { label: "Frontend", skills: ["Angular", "TypeScript", "HTML/CSS", "Flutter"] },
        { label: "Backend", skills: ["Spring Boot", ".NET", "REST APIs", "Microservices", "Kafka"] },
        { label: "Bases de données", skills: ["PostgreSQL", "MySQL", "MongoDB", "Oracle", "Firebase"] },
        { label: "DevOps & Outils", skills: ["Docker", "Git", "Maven", "Kafka"] },
        { label: "IA Agentique", skills: ["LangGraph", "OpenAI API", "RAG", "ChromaDB"] },
      ],
      softSkills: ["Travail d'équipe", "Résolution de problèmes", "Gestion du temps"],
    },
    education: {
      eyebrow: "Formation",
      title: "Parcours académique",
      items: [
        {
          degree: "Diplôme d'Ingénieur en Génie Logiciel",
          school: "École Nationale d'Ingénieurs de Tunis (ENIT)",
          location: "Tunis, Tunisie",
          period: "Septembre 2023 — Juin 2026",
          detail:
            "Diplômé Juin 2026 — Développement logiciel, systèmes distribués et intelligence artificielle",
        },
        {
          degree: "Cycle Préparatoire Scientifique",
          school: "Institut Préparatoire aux Études d'Ingénieur de Tunis (IPEIT)",
          location: "Tunis, Tunisie",
          period: "Septembre 2021 — Juillet 2023",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Travaillons ensemble",
      intro:
        "Actuellement en poste chez Auvelisse et diplômé de l'ENIT en juin 2026, je reste ouvert aux échanges autour de nouvelles opportunités, collaborations ou projets techniques. N'hésitez pas à me contacter.",
      emailLabel: "Email",
      phoneLabel: "Téléphone",
      linkedinLabel: "LinkedIn",
      githubLabel: "GitHub",
    },
    footer: {
      rights: "Tous droits réservés.",
      builtWith: "Construit avec React, TypeScript & Tailwind CSS",
    },
    summary:
      "Ingénieur logiciel en formation à l'ENIT (promotion 2026), spécialisé en développement backend et architectures distribuées. Expérience concrète en secteur bancaire et fintech (GTI, STB Bank, Talan Consulting). À l'aise sur Java/Spring Boot, Angular, et l'intégration d'IA agentique. Orienté impact : chaque projet livré avec des gains mesurables en performance et en automatisation.",
    spokenLanguages: [
      { name: "Français", level: "Courant" },
      { name: "Anglais", level: "Professionnel" },
    ],
  },
  en: {
    meta: {
      title: "Mohamed Moslem — Full-Stack & AI Developer",
      description:
        "Mohamed Moslem — Full-Stack & AI Web Developer. Portfolio, projects, and professional experience.",
    },
    nav: {
      about: "About",
      experience: "Experience",
      freelance: "Freelance",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
      cta: "Get in touch",
    },
    hero: {
      badge: "Available for new opportunities",
      role: "Full-Stack & AI Web Developer",
      tagline:
        "I design backend architectures and agentic AI workflows, with hands-on experience in fintech and banking.",
      cta: "Get in touch",
      code: {
        role: "Full-Stack & AI Engineer",
        location: "Tunisia",
        currently: "Auvelisse — Fintech",
        status: "available_for_hire",
      },
    },
    about: {
      eyebrow: "About",
      title: "Who I am",
      locationLabel: "Location",
      locationValue: "Tunisia",
      educationLabel: "Education",
      languagesLabel: "Languages",
    },
    experience: {
      eyebrow: "Journey",
      title: "Professional Experience",
      currentBadge: "current",
      viewDemo: "View site",
      viewCode: "View code",
      items: [
        {
          role: "Backend Java Engineer",
          company: "Auvelisse — Fintech Startup",
          location: "Remote · Lisbon, Portugal",
          period: "April 2026 — Present",
          current: true,
          bullets: [
            "Built secure REST APIs for an online payment fintech platform (Spring Boot, PostgreSQL, Docker)",
            "Designed a containerized microservices architecture ensuring the scalability and reliability of financial transactions",
            "Contributed to architecture decisions and code reviews within an international agile team",
          ],
          tags: ["Spring Boot", "PostgreSQL", "Docker", "Microservices"],
        },
        {
          role: "Agentic AI Engineer (Internship)",
          company: "Talan Consulting",
          location: "Tunis, Tunisia",
          period: "February 2026 — June 2026",
          bullets: [
            "Built a multi-agent pipeline (LangGraph) to automate the migration of monolithic Angular applications to a MicroFrontend architecture, cutting manual effort by ~85%",
          ],
          tags: ["LangGraph", "Agentic AI", "Angular", "MicroFrontend"],
        },
        {
          role: "Software Engineer (Internship)",
          company: "GTI — Générale Tunisienne de l'Informatique",
          location: "Tunis, Tunisia",
          period: "June 2025 — August 2025",
          bullets: [
            "Improved a microservices-based bank transfer platform (Spring Boot, Angular), reducing response time by ~30%",
            "Implemented reporting, audit, and notification services with Kafka and Docker deployment",
          ],
          tags: ["Spring Boot", "Angular", "Kafka", "Docker"],
        },
        {
          role: "Banking Application Development",
          company: "STB Bank",
          location: "Tunis, Tunisia",
          period: "May 2025 — June 2025",
          bullets: [
            "Designed a full banking web application (Angular, Spring Boot, PostgreSQL) with an appointment booking system and an interactive OpenStreetMap map",
          ],
          tags: ["Angular", "Spring Boot", "PostgreSQL", "OpenStreetMap"],
          links: {
            demo: "https://elaborate-otter-5e6a66.netlify.app/",
            github: "https://github.com/mosleeem/STB_BankingApp_Frontend",
          },
        },
        {
          role: "Software Engineer (Internship)",
          company: "Tunisair",
          location: "Tunis, Tunisia",
          period: "June 2024 — July 2024",
          bullets: [
            "Migrated and optimized Oracle data (10M+ rows) via a BULK solution, improving retrieval speed by ~60%",
          ],
          tags: ["Oracle", "Data Migration", "SQL"],
        },
      ],
    },
    freelance: {
      eyebrow: "Freelance",
      title: "Freelance Work",
      items: [
        {
          name: "Oil Change Management App",
          client: "Agil Gas Station — Sidi Bou Saïd",
          period: "June — July 2026",
          description: [
            "Desktop application for oil change management: service scheduling, per-vehicle tracking, and full history",
            "Interface designed for fast daily use by station operators",
          ],
          tags: ["Java", "JavaFX", "PostgreSQL", "Desktop"],
        },
        {
          name: "Inventory Management App",
          client: "Agil Gas Station — Sidi Bou Saïd",
          period: "June — July 2026",
          description: [
            "Desktop inventory management application: stock in/out tracking, reorder alerts, and real-time inventory",
          ],
          tags: ["Java", "JavaFX", "PostgreSQL", "Desktop"],
        },
        {
          name: "Fuel Pump Index Management App",
          client: "StarOil Gas Station — Carthage",
          period: "June — July 2026",
          description: [
            "Desktop application for fuel pump index management: reading entry, discrepancy tracking, and per-pump history",
          ],
          tags: ["Java", "JavaFX", "PostgreSQL", "Desktop"],
        },
      ],
    },
    projects: {
      eyebrow: "Projects",
      title: "Academic Projects",
      moreOnGithub: "More projects on",
      items: [
        {
          name: "Roadside Assistance Mobile App",
          period: "September 2024 — May 2025",
          description: [
            "Flutter mobile app with Firebase and a Spring Boot backend — geolocation, real-time requests, authentication",
            "7-month team project with agile management and continuous integration",
          ],
          tags: ["Flutter", "Firebase", "Spring Boot"],
        },
        {
          name: "Movie & Cinema Booking Management Platform",
          period: "December 2024 — January 2025",
          description: [
            "Full web platform built with Jakarta EE for managing movies, showtimes, bookings, and users, with an admin interface",
          ],
          tags: ["Jakarta EE", "Java", "Web", "MySQL"],
        },
        {
          name: "Java Inverted-Index Search Engine",
          period: "March 2024 — April 2024",
          description: [
            "Search engine based on an inverted index, cutting query time by ~50% on large text datasets",
            "Query interface for processing millions of records, reducing response time by ~40%",
          ],
          tags: ["Java", "Algorithms", "Data Structures"],
        },
      ],
    },
    skills: {
      eyebrow: "Skills",
      title: "My Toolkit",
      softSkillsLabel: "Soft Skills",
      groups: [
        { label: "Languages", skills: ["Java", "Python", "JavaScript", "TypeScript", "C/C++", "C#"] },
        { label: "Frontend", skills: ["Angular", "TypeScript", "HTML/CSS", "Flutter"] },
        { label: "Backend", skills: ["Spring Boot", ".NET", "REST APIs", "Microservices", "Kafka"] },
        { label: "Databases", skills: ["PostgreSQL", "MySQL", "MongoDB", "Oracle", "Firebase"] },
        { label: "DevOps & Tools", skills: ["Docker", "Git", "Maven", "Kafka"] },
        { label: "Agentic AI", skills: ["LangGraph", "OpenAI API", "RAG", "ChromaDB"] },
      ],
      softSkills: ["Teamwork", "Problem-solving", "Time management"],
    },
    education: {
      eyebrow: "Education",
      title: "Academic Background",
      items: [
        {
          degree: "Engineering Degree in Software Engineering",
          school: "École Nationale d'Ingénieurs de Tunis (ENIT)",
          location: "Tunis, Tunisia",
          period: "September 2023 — June 2026",
          detail:
            "Graduating June 2026 — Software development, distributed systems, and artificial intelligence",
        },
        {
          degree: "Preparatory Science Cycle",
          school: "Institut Préparatoire aux Études d'Ingénieur de Tunis (IPEIT)",
          location: "Tunis, Tunisia",
          period: "September 2021 — July 2023",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's work together",
      intro:
        "Currently working at Auvelisse and graduating from ENIT in June 2026, I'm always open to discussing new opportunities, collaborations, or technical projects. Feel free to reach out.",
      emailLabel: "Email",
      phoneLabel: "Phone",
      linkedinLabel: "LinkedIn",
      githubLabel: "GitHub",
    },
    footer: {
      rights: "All rights reserved.",
      builtWith: "Built with React, TypeScript & Tailwind CSS",
    },
    summary:
      "Software engineering student at ENIT (Class of 2026), specialized in backend development and distributed architectures. Hands-on experience in banking and fintech (GTI, STB Bank, Talan Consulting). Comfortable with Java/Spring Boot, Angular, and agentic AI integration. Impact-driven: every project shipped with measurable gains in performance and automation.",
    spokenLanguages: [
      { name: "French", level: "Native" },
      { name: "English", level: "Professional" },
    ],
  },
};
