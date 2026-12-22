import {
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { parsedProjects } from "./parseProjects";

export type Language = "en" | "fr";

export interface PersonalInfo {
  name: string;
  alias: string;
  shortAlias: string;
  location: string;
  role: string;
  roles: string[];
  college: string;
  collegeUrl: string;
  avatarUrl: string;
  avatarColorUrl: string;
  status: string;
  aboutText: string;
  aboutText1: string;
  aboutText2: string;
}

export interface FetchDataItem {
  label: string;
  value: string;
}

export interface SkillItem {
  name: string;
  nameFr?: string;    // French label, when it differs
  icon?: string;      // no icon: a monogram is shown
  tile?: boolean;     // icon is a full tile taken from the GitHub profile README
  invertDark?: boolean; // black logo: shown inverted on the dark tile
}

export interface SkillCategory {
  category: string;
  categoryFr: string;
  items: SkillItem[];
}

export interface TimelineItem {
  year: string;
  detail: string;
  more?: string;
}

export type { ProjectItem } from "./parseProjects";
import type { ProjectItem } from "./parseProjects";

export interface UiTranslations {
  nav: {
    home: string;
    about: string;
    projects: string;
    skills: string;
    contact: string;
    fetch: string;
    terminalToggle: string;
    themeToggle: string;
    langToggle: string;
  };
  hero: {
    status: string;
    selectedWorks: string;
    getInTouch: string;
  };
  about: {
    title: string;
    subtitle: string;
    timelineTitle: string;
    showLess: string;
    readInsight: string;
  };
  skills: {
    title: string;
    subtitle: string;
  };
  projects: {
    title: string;
    subtitle: string;
    featuredCategory: string;
    allCategory: string;
    viewMore: string;
    backHome: string;
    sourceCode: string;
    liveDemo: string;
  };
  contact: {
    title: string;
    subtitle: string;
    heading: string;
    headingHighlight: string;
    subheading: string;
    startConversation: string;
    resume: string;
  };
}

export const uiTranslations: Record<Language, UiTranslations> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      projects: "Projects",
      skills: "Skills",
      contact: "Contact",
      fetch: "Fetch",
      terminalToggle: "Toggle Terminal",
      themeToggle: "Toggle Theme (Dark / Light)",
      langToggle: "Switch to French",
    },
    hero: {
      status: "6-month end-of-studies internship · Feb 2027",
      selectedWorks: "Selected Works",
      getInTouch: "Get in Touch",
    },
    about: {
      title: "Who Am I",
      subtitle: "My profile, my professional experience and my education.",
      timelineTitle: "Experience & Education",
      showLess: "Show Less",
      readInsight: "Read Insight",
    },
    skills: {
      title: "My Stack",
      subtitle: "The tools I use to build data platforms, MLOps pipelines and AI agents.",
    },
    projects: {
      title: "Featured Projects",
      subtitle: "Data engineering and data science, generative AI and agents, platforms, DevOps and MLOps.",
      featuredCategory: "Featured",
      allCategory: "All",
      viewMore: "View More Projects",
      backHome: "← Back to Home",
      sourceCode: "Source",
      liveDemo: "Live Demo →",
    },
    contact: {
      title: "Get In Touch",
      subtitle: "Looking for a 6-month end-of-studies internship from February 2027. My university provides the internship agreement. Based in Sfax, Tunisia, and can relocate to Tunis.",
      heading: "Let’s build",
      headingHighlight: "better",
      subheading: "Open for interesting opportunities or just a meaningful chat.",
      startConversation: "Start a Conversation",
      resume: "Resume",
    },
  },
  fr: {
    nav: {
      home: "Accueil",
      about: "À propos",
      projects: "Projets",
      skills: "Compétences",
      contact: "Contact",
      fetch: "Infos",
      terminalToggle: "Basculer vers le Terminal",
      themeToggle: "Changer de Thème (Sombre / Clair)",
      langToggle: "Passer en Anglais",
    },
    hero: {
      status: "Stage de fin d'études de 6 mois · février 2027",
      selectedWorks: "Projets Sélectionnés",
      getInTouch: "Me Contacter",
    },
    about: {
      title: "Qui Suis-Je",
      subtitle: "Mon profil, mon expérience professionnelle et ma formation.",
      timelineTitle: "Expérience et formation",
      showLess: "Réduire",
      readInsight: "En savoir plus",
    },
    skills: {
      title: "Technologies & Stack",
      subtitle: "Les outils que j'utilise pour construire des plateformes de données, des pipelines MLOps et des agents IA.",
    },
    projects: {
      title: "Projets Réalisés",
      subtitle: "Data engineering et data science, IA générative et agents, plateformes, DevOps et MLOps.",
      featuredCategory: "À la une",
      allCategory: "Tous",
      viewMore: "Voir Plus de Projets",
      backHome: "← Retour à l'accueil",
      sourceCode: "Code Source",
      liveDemo: "Démo en direct →",
    },
    contact: {
      title: "Me Contacter",
      subtitle: "À la recherche d'un stage de fin d'études de 6 mois à partir de février 2027. Convention de stage fournie par mon université. Basé à Sfax, Tunisie, mobilité à Tunis.",
      heading: "Créons de",
      headingHighlight: "meilleurs",
      subheading: "À la recherche de défis stimulants ou d'échanges enrichissants.",
      startConversation: "Démarrer une conversation",
      resume: "CV",
    },
  },
};

// Source of truth for all content below: the reference CV (CV_Ahmad_Bensalah_Reference).
export const personalInfoByLang: Record<Language, PersonalInfo> = {
  en: {
    name: "Ahmad Bensalah",
    alias: "Ab7",
    shortAlias: "AB",
    location: "Sfax, Tunisia (can relocate to Tunis)",
    role: "Data Engineer & AI – Data Platform, DataOps, MLOps and AI agents",
    roles: [
      "Data Engineer & AI",
      "Data Platform",
      "DataOps",
      "MLOps",
      "AI agents",
    ],
    college: "Faculty of Sciences of Sfax",
    collegeUrl: "https://fss.rnu.tn/",
    avatarUrl: "/assets/me-bw.png",
    avatarColorUrl: "/assets/me-color.png",
    status: "6-month end-of-studies internship from February 2027",
    aboutText: "Data Engineering student, graduating in 2027. I am looking for a 6-month end-of-studies internship from February 2027. My university provides the internship agreement.",
    aboutText1: "I am an engineering student in Data Engineering (5-year degree, graduating in 2027), and I am passionate about designing data and artificial intelligence platforms. I am most interested in data engineering, in putting AI models into production, and in building intelligent agents that rely on reliable, verifiable sources. I hold the Microsoft DP-700 certification. I enjoy teamwork, solving complex problems and turning technical ideas into working solutions.",
    aboutText2: "",
  },
  fr: {
    name: "Ahmad Bensalah",
    alias: "Ab7",
    shortAlias: "AB",
    location: "Sfax, Tunisie (mobilité à Tunis)",
    role: "Ingénieur Data & IA – Data Platform, DataOps, MLOps et agents IA",
    roles: [
      "Ingénieur Data & IA",
      "Data Platform",
      "DataOps",
      "MLOps",
      "Agents IA",
    ],
    college: "Faculté des Sciences de Sfax",
    collegeUrl: "https://fss.rnu.tn/",
    avatarUrl: "/assets/me-bw.png",
    avatarColorUrl: "/assets/me-color.png",
    status: "Stage de fin d'études de 6 mois à partir de février 2027",
    aboutText: "Étudiant ingénieur en Data Engineering, diplôme prévu en 2027. Je cherche un stage de fin d'études de 6 mois à partir de février 2027. Convention de stage fournie par mon université.",
    aboutText1: "Étudiant ingénieur en Data Engineering (Bac+5, diplôme prévu en 2027), passionné par la conception de plateformes de données et d'intelligence artificielle. Je m'intéresse particulièrement à l'ingénierie des données, à l'industrialisation des modèles d'IA et au développement d'agents intelligents reposant sur des sources fiables et vérifiables. Certifié Microsoft DP-700, j'apprécie le travail en équipe, la résolution de problèmes complexes et la concrétisation de solutions techniques.",
    aboutText2: "",
  },
};

// backward compatibility
export const personalInfo = personalInfoByLang.en;

export const certificationsByLang: Record<Language, string[]> = {
  en: [
    "NVIDIA Fundamentals of Deep Learning",
    "Microsoft Azure DP-700 – Fabric Data Engineer Associate",
    "Cisco CyberOps Associate",
    "CKA (in preparation)",
  ],
  fr: [
    "NVIDIA Fundamentals of Deep Learning",
    "Microsoft Azure DP-700 – Fabric Data Engineer Associate",
    "Cisco CyberOps Associate",
    "CKA (en préparation)",
  ],
};

export const languagesByLang: Record<Language, string> = {
  en: "French (C1), English (C1, Cambridge B2 First), Arabic (native)",
  fr: "Français (C1), anglais (C1, Cambridge B2 First), arabe (langue maternelle)",
};

export const awardsByLang: Record<Language, string[]> = {
  en: [
    "IEEE IECON26 accepted paper's author",
    "1st prize, CSTAM 3.0 technical challenge",
    "1st prize, IEEE WIEACT 4.0",
    "2nd prize, IEEE PESTGM 7.0",
    "IEEEXtreme",
    "TCPC",
  ],
  fr: [
    "IEEE IECON26 Accepted paper's author",
    "1er prix du challenge technique CSTAM 3.0",
    "1er prix IEEE WIEACT 4.0",
    "2e prix IEEE PESTGM 7.0",
    "IEEEXtreme",
    "TCPC",
  ],
};

export const fetchDataByLang: Record<Language, FetchDataItem[]> = {
  en: [
    { label: "User", value: "ab@fssfax" },
    { label: "OS", value: "Linux x86_64" },
    { label: "Shell", value: "bash" },
    { label: "Role", value: "Data Engineer & AI – Data Platform, DataOps, MLOps and AI agents" },
    { label: "Education", value: "National Engineering Diploma in Data Engineering, FSS (2027, expected)" },
    { label: "Location", value: "Sfax, Tunisia (can relocate to Tunis)" },
    { label: "Email", value: "ahmad.bensalah.contact@gmail.com" },
    { label: "GitHub", value: "github.com/ahmad-bensalah" },
    { label: "LinkedIn", value: "linkedin.com/in/ahmad-bensalah" },
    { label: "Certs", value: certificationsByLang.en.join(", ") },
    { label: "Languages", value: languagesByLang.en },
    { label: "Awards", value: awardsByLang.en.join(", ") },
    { label: "Status", value: "6-month internship from Feb 2027" },
  ],
  fr: [
    { label: "Utilisateur", value: "ab@fssfax" },
    { label: "OS", value: "Linux x86_64" },
    { label: "Shell", value: "bash" },
    { label: "Rôle", value: "Ingénieur Data & IA – Data Platform, DataOps, MLOps et agents IA" },
    { label: "Formation", value: "Diplôme national d'ingénieur en Data Engineering, FSS (2027, prévu)" },
    { label: "Localisation", value: "Sfax, Tunisie (mobilité à Tunis)" },
    { label: "Email", value: "ahmad.bensalah.contact@gmail.com" },
    { label: "GitHub", value: "github.com/ahmad-bensalah" },
    { label: "LinkedIn", value: "linkedin.com/in/ahmad-bensalah" },
    { label: "Certifications", value: certificationsByLang.fr.join(", ") },
    { label: "Langues", value: languagesByLang.fr },
    { label: "Distinctions", value: awardsByLang.fr.join(", ") },
    { label: "Statut", value: "Stage de 6 mois dès février 2027" },
  ],
};

export const fetchData = fetchDataByLang.en;

// Same 6 groups and 48 tools as the GitHub profile README (Tech Stack),
// with the same logo tiles (public/assets/skills/, cut from the profile's assets/icons/*.svg).
export const skills: SkillCategory[] = [
  {
    category: "Data Engineering & DataOps",
    categoryFr: "Data Engineering et DataOps",
    items: [
      { name: "Kafka", icon: "/assets/skills/apache-kafka.svg", tile: true },
      { name: "Spark", icon: "/assets/skills/apache-spark.svg", tile: true },
      { name: "Iceberg", icon: "/assets/skills/apache-iceberg.svg", tile: true },
      { name: "Trino", icon: "/assets/skills/trino.svg", tile: true },
      { name: "Hive", icon: "/assets/skills/apache-hive.svg", tile: true },
      { name: "NiFi", icon: "/assets/skills/apache-nifi.svg", tile: true },
      { name: "Airflow", icon: "/assets/skills/apache-airflow.svg", tile: true },
      { name: "Superset", icon: "/assets/skills/apache-superset.svg", tile: true },
    ],
  },
  {
    category: "Cloud & Infrastructure",
    categoryFr: "Cloud et infrastructure",
    items: [
      { name: "AWS", icon: "/assets/skills/aws.svg", tile: true },
      { name: "Azure", icon: "/assets/skills/azure.svg", tile: true },
      { name: "GCP", icon: "/assets/skills/google-cloud.svg", tile: true },
      { name: "Kubernetes", icon: "/assets/skills/kubernetes.svg", tile: true },
      { name: "Docker", icon: "/assets/skills/docker.svg", tile: true },
      { name: "Proxmox", icon: "/assets/skills/proxmox.svg", tile: true },
      { name: "Longhorn", icon: "/assets/skills/longhorn.svg", tile: true },
      { name: "MinIO", icon: "/assets/skills/minio.svg", tile: true },
    ],
  },
  {
    category: "DevOps & IaC",
    categoryFr: "DevOps et IaC",
    items: [
      { name: "Terraform", icon: "/assets/skills/terraform.svg", tile: true },
      { name: "OpenTofu", icon: "/assets/skills/opentofu.svg", tile: true },
      { name: "Ansible", icon: "/assets/skills/ansible.svg", tile: true },
      { name: "Helm", icon: "/assets/skills/helm.svg", tile: true },
      { name: "ArgoCD", icon: "/assets/skills/argo.svg", tile: true },
      { name: "GitHub Actions", icon: "/assets/skills/github-actions.svg", tile: true },
      { name: "Jenkins", icon: "/assets/skills/jenkins.svg", tile: true },
      { name: "GitLab CI", icon: "/assets/skills/gitlab.svg", tile: true },
    ],
  },
  {
    category: "MLOps & AI",
    categoryFr: "MLOps et IA",
    items: [
      { name: "Kubeflow", icon: "/assets/skills/kubeflow.svg", tile: true },
      { name: "KServe", icon: "/assets/skills/kserve.svg", tile: true },
      { name: "MLflow", icon: "/assets/skills/mlflow.svg", tile: true },
      { name: "PyTorch", icon: "/assets/skills/pytorch.svg", tile: true },
      { name: "TensorFlow", icon: "/assets/skills/tensorflow.svg", tile: true },
      { name: "LangChain", icon: "/assets/skills/langchain.svg", tile: true },
      { name: "LangGraph", icon: "/assets/skills/langgraph.svg", tile: true },
      { name: "MCP", icon: "/assets/skills/model-context-protocol.svg", tile: true },
    ],
  },
  {
    category: "Observability & Security",
    categoryFr: "Observabilité et sécurité",
    items: [
      { name: "Prometheus", icon: "/assets/skills/prometheus.svg", tile: true },
      { name: "Grafana", icon: "/assets/skills/grafana.svg", tile: true },
      { name: "OpenTelemetry", icon: "/assets/skills/opentelemetry.svg", tile: true },
      { name: "Trivy", icon: "/assets/skills/trivy.svg", tile: true },
      { name: "SonarQube", icon: "/assets/skills/sonarqube-server.svg", tile: true },
      { name: "Vault", icon: "/assets/skills/vault.svg", tile: true },
      { name: "Kyverno", icon: "/assets/skills/kyverno.svg", tile: true },
      { name: "Istio", icon: "/assets/skills/istio.svg", tile: true },
    ],
  },
  {
    category: "Languages & Frameworks",
    categoryFr: "Langages et frameworks",
    items: [
      { name: "Python", icon: "/assets/skills/python.svg", tile: true },
      { name: "SQL", icon: "/assets/skills/sql.svg", tile: true },
      { name: "Bash", icon: "/assets/skills/gnu-bash.svg", tile: true },
      { name: "Java", icon: "/assets/skills/java.svg", tile: true },
      { name: "FastAPI", icon: "/assets/skills/fastapi.svg", tile: true },
      { name: "Django", icon: "/assets/skills/django.svg", tile: true },
      { name: "Spring Boot", icon: "/assets/skills/spring-boot.svg", tile: true },
      { name: "Angular", icon: "/assets/skills/angular.svg", tile: true },
    ],
  },
];

export const factsByLang: Record<Language, string[]> = {
  en: [
    "Data Engineering student",
    "Microsoft DP-700 certified",
    "IEEE IECON26 paper author",
    "1st prize CSTAM 3.0",
    "1st prize IEEE WIEACT 4.0",
    "2nd prize IEEE PESTGM 7.0",
    "IEEEXtreme",
    "TCPC",
  ],
  fr: [
    "Étudiant ingénieur Data Engineering",
    "Certifié Microsoft DP-700",
    "Auteur d'un papier IEEE IECON26",
    "1er prix CSTAM 3.0",
    "1er prix IEEE WIEACT 4.0",
    "2e prix IEEE PESTGM 7.0",
    "IEEEXtreme",
    "TCPC",
  ],
};

export const facts = factsByLang.en;

// Professional experience (the 4 jobs of the CV) followed by education.
export const timelineByLang: Record<Language, TimelineItem[]> = {
  en: [
    {
      year: "Jun 2026 – Aug 2026",
      detail: "MLOps & Data Intern – OLIVESOFT, Sfax, Tunisia",
      more: "Kubeflow and MLflow platform on a private cloud (Proxmox, Terraform, Ansible, Kubernetes) for several research teams, with GitLab OIDC. I managed MinIO object storage and S3 buckets isolated per user, and tracked pipeline lineage in Elyra. A scheduler based on Kubernetes Jobs cut GPU idle time by 80%.",
    },
    {
      year: "Aug 2025 – Jan 2026",
      detail: "Kubernetes Operations Apprentice – LambdaLab and HPC Computing Centre, Faculty of Sciences of Sfax",
      more: "Kubernetes as a SaaS offer for data platforms and AI infrastructure: Proxmox VE, Kubeflow (GPU), Zabbix/Grafana monitoring.",
    },
    {
      year: "Jul 2025 – Aug 2025",
      detail: "DevOps Intern – SIFAST, Sfax, Tunisia",
      more: "Jenkins CI/CD pipeline for a Java Spring Boot (Maven) application, in an agile team: security scanning, GitOps deployment and monitoring. An AI agent watches the builds and analyses the causes of failures.",
    },
    {
      year: "Jul 2024",
      detail: "Full Stack Developer Intern – Orange Djagora Fablab, Tunisia",
      more: "Tour circuit recommendation web app (Angular, Django, REST API), built as a team, in sprints.",
    },
    {
      year: "2022 – 2027 (expected)",
      detail: "National Engineering Diploma in Data Engineering (Master's level) – Faculty of Sciences of Sfax",
    },
    {
      year: "2022",
      detail: "Baccalaureate in Mathematics, with honours (mention Bien) – Lycée Mahmoud Megdiche, Sfax, Tunisia",
    },
  ],
  fr: [
    {
      year: "juin 2026 – août 2026",
      detail: "Stagiaire MLOps & Data – OLIVESOFT, Sfax, Tunisie",
      more: "Plateforme Kubeflow et MLflow en cloud privé (Proxmox, Terraform, Ansible, Kubernetes) pour plusieurs équipes de recherche, avec GitLab OIDC ; gestion du stockage objet MinIO et des buckets S3 isolés par utilisateur ; suivi du lignage des pipelines dans Elyra ; un ordonnanceur à base de Jobs Kubernetes a réduit l'inactivité des GPU de 80 %.",
    },
    {
      year: "août 2025 – janv. 2026",
      detail: "Apprenti Kubernetes Operations – LambdaLab et Centre de calcul HPC, Faculté des Sciences de Sfax",
      more: "Offre Kubernetes en SaaS pour les plateformes de données et l'infrastructure IA : Proxmox VE, Kubeflow (GPU), supervision Zabbix/Grafana.",
    },
    {
      year: "juil. 2025 – août 2025",
      detail: "Stagiaire DevOps – SIFAST, Sfax, Tunisie",
      more: "Chaîne CI/CD Jenkins pour une application Java Spring Boot (Maven), au sein d'une équipe agile : analyse de sécurité, déploiement GitOps et monitoring ; agent IA de surveillance des builds qui analyse les causes d'échec.",
    },
    {
      year: "juil. 2024",
      detail: "Stagiaire Développeur Full Stack – Orange Djagora Fablab, Tunisie",
      more: "Application web de recommandation de circuits (Angular, Django, API REST), réalisée en équipe, en sprints.",
    },
    {
      year: "2022 – 2027 (prévu)",
      detail: "Diplôme national d'ingénieur en Data Engineering (niveau Master) – Faculté des Sciences de Sfax",
    },
    {
      year: "2022",
      detail: "Baccalauréat Mathématiques, mention Bien – Lycée Mahmoud Megdiche, Sfax, Tunisie",
    },
  ],
};

export const timeline = timelineByLang.en;

export const contactItems = [
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/ahmad-bensalah",
    href: "https://github.com/ahmad-bensalah",
    color: "text-foreground",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/ahmad-bensalah",
    href: "https://www.linkedin.com/in/ahmad-bensalah",
    color: "text-blue-600",
  },
  {
    icon: Mail,
    label: "Email",
    value: "ahmad.bensalah.contact@gmail.com",
    href: "mailto:ahmad.bensalah.contact@gmail.com",
    color: "text-zinc-400",
  },
];

// Project data is sourced entirely from src/data/projects.txt via parseProjects.ts.
// To add, edit, or remove projects, edit projects.txt — no code changes needed.
export const projectDataByLang: Record<Language, ProjectItem[]> = parsedProjects as Record<Language, ProjectItem[]>;

// Legacy alias kept for any file that still imports projectData directly
export const projectData = parsedProjects.en;


// Reference CV (French). Same file for both languages.
export const resume = {
  en: "/CV_Ahmad_Bensalah_EN.pdf",
  fr: "/CV_Ahmad_Bensalah.pdf",
};
