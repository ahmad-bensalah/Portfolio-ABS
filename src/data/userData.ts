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
  invertDark?: boolean;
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
    role: "Data Engineer & IA – Data Platform, DataOps, MLOps et agents IA",
    roles: [
      "Data Engineer & IA",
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
    { label: "Rôle", value: "Data Engineer & IA – Data Platform, DataOps, MLOps et agents IA" },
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

const si = (slug: string) => `https://cdn.simpleicons.org/${slug}`;

// The 7 skill rows of the CV, same tools. Items without an icon show a monogram.
export const skills: SkillCategory[] = [
  {
    category: "Data Engineering",
    categoryFr: "Data Engineering",
    items: [
      { name: "Python", icon: si("python") },
      { name: "SQL", icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/png/sqlitebrowser.png", invertDark: true },
      { name: "Kafka", icon: si("apachekafka"), invertDark: true },
      { name: "Redpanda", icon: si("redpanda") },
      { name: "Flink", icon: si("apacheflink") },
      { name: "Spark", icon: si("apachespark") },
      { name: "Airflow", icon: si("apacheairflow") },
      { name: "dbt", icon: si("dbt") },
      { name: "n8n", icon: si("n8n") },
      { name: "Delta Lake" },
      { name: "Iceberg", icon: "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/apache-iceberg.svg" },
      { name: "Medallion architecture", nameFr: "Architecture médaillon" },
      { name: "OpenLineage" },
      { name: "SQLGlot" },
      { name: "Hadoop (HDFS, YARN)", icon: si("apachehadoop") },
      { name: "Hive", icon: si("apachehive") },
      { name: "HBase" },
      { name: "ZooKeeper" },
      { name: "Data quality (rules, quarantine)", nameFr: "Qualité des données (règles, quarantaine)" },
    ],
  },
  {
    category: "Storage & Analytics",
    categoryFr: "Stockage et analyse",
    items: [
      { name: "PostgreSQL", icon: si("postgresql") },
      { name: "Neo4j", icon: si("neo4j") },
      { name: "DuckDB", icon: si("duckdb") },
      { name: "Elasticsearch", icon: si("elasticsearch") },
      { name: "Redis", icon: si("redis") },
      { name: "MinIO", icon: si("minio") },
      { name: "SeaweedFS (S3)" },
      { name: "Qdrant", icon: si("qdrant") },
      { name: "ChromaDB" },
      { name: "Apache Superset", icon: si("apachesuperset") },
      { name: "Grafana", icon: si("grafana") },
      { name: "Kibana", icon: si("kibana") },
    ],
  },
  {
    category: "AI & Agents",
    categoryFr: "IA et agents",
    items: [
      { name: "LangGraph", icon: "https://registry.npmmirror.com/@lobehub/icons-static-png/latest/files/light/langgraph.png", invertDark: true },
      { name: "LiteLLM" },
      { name: "MCP", icon: si("modelcontextprotocol"), invertDark: true },
      { name: "Ollama", icon: si("ollama"), invertDark: true },
      { name: "Hybrid RAG (BM25 + vectors, reranking)", nameFr: "RAG hybride (BM25 + vecteurs, reranking)" },
      { name: "GraphRAG" },
      { name: "Evaluation (Ragas, DeepEval, Langfuse)", nameFr: "Évaluation (Ragas, DeepEval, Langfuse)" },
      { name: "LLM red teaming", nameFr: "Red teaming des LLM" },
      { name: "PyTorch", icon: si("pytorch") },
      { name: "BERT" },
      { name: "Llama 3 (LoRA)", icon: si("meta") },
      { name: "Whisper" },
      { name: "MediaPipe", icon: si("mediapipe") },
    ],
  },
  {
    category: "Data Science & MLOps",
    categoryFr: "Data science et MLOps",
    items: [
      { name: "pandas", icon: si("pandas"), invertDark: true },
      { name: "scikit-learn", icon: si("scikitlearn") },
      { name: "XGBoost" },
      { name: "SARIMAX" },
      { name: "Kubeflow", icon: "https://www.kubeflow.org/images/logo.svg" },
      { name: "MLflow", icon: si("mlflow") },
      { name: "KServe", icon: "https://avatars.githubusercontent.com/u/83512434?s=280&v=4" },
      { name: "Elyra" },
    ],
  },
  {
    category: "DevOps & Cloud",
    categoryFr: "DevOps et cloud",
    items: [
      { name: "Git", icon: si("git") },
      { name: "GitHub Actions", icon: si("githubactions") },
      { name: "Jenkins", icon: si("jenkins") },
      { name: "Maven", icon: si("apachemaven") },
      { name: "GitOps (Argo CD)", icon: si("argo") },
      { name: "Helm", icon: si("helm") },
      { name: "Docker", icon: si("docker") },
      { name: "Kubernetes", icon: si("kubernetes") },
      { name: "Istio", icon: si("istio") },
      { name: "Terraform", icon: si("terraform") },
      { name: "Ansible", icon: si("ansible") },
      { name: "Vagrant", icon: si("vagrant") },
      { name: "Proxmox VE", icon: si("proxmox") },
      { name: "Prometheus", icon: si("prometheus") },
      { name: "Loki" },
      { name: "Fluent Bit", icon: si("fluentbit") },
      { name: "Zabbix", icon: si("zabbix") },
      { name: "Vault", icon: si("vault") },
      { name: "Trivy", icon: si("trivy") },
      { name: "Semgrep", icon: si("semgrep") },
      { name: "Harbor", icon: si("harbor") },
      { name: "Kyverno", icon: "https://raw.githubusercontent.com/cncf/artwork/main/projects/kyverno/icon/color/kyverno-icon-color.svg" },
    ],
  },
  {
    category: "Development",
    categoryFr: "Développement",
    items: [
      { name: "FastAPI", icon: si("fastapi") },
      { name: "Streamlit", icon: si("streamlit") },
      { name: "React", icon: si("react") },
      { name: "TypeScript", icon: si("typescript") },
      { name: "Angular", icon: si("angular"), invertDark: true },
      { name: "Django", icon: si("django"), invertDark: true },
      { name: "Spring Boot", icon: si("springboot") },
      { name: "Microsoft Teams and Slack bots", nameFr: "Bots Microsoft Teams et Slack" },
    ],
  },
  {
    category: "Methods",
    categoryFr: "Méthodes",
    items: [
      { name: "Agile / Scrum (sprints, Jira, OpenProject, Kanban)", icon: si("jira") },
      { name: "Design thinking" },
      { name: "Teamwork", nameFr: "Travail en équipe" },
      { name: "Problem solving", nameFr: "Résolution de problèmes" },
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
  en: "/CV_Ahmad_Bensalah.pdf",
  fr: "/CV_Ahmad_Bensalah.pdf",
};
