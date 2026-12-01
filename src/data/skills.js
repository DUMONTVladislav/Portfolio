/**
 * Liste des compétences affichées dans `Skills.vue` (`cursus` ou `autodidacte`).
 * Les descriptions anglaises sont résolues via `en.skills.descriptions[name]`.
 */
export const skills = [
  {
    name: "Linux terminals",
    category: "Infrastructure & Réseaux",
    origin: "cursus",
    description: "Maîtrise des commandes, administration et gestion des scripts shell.",
    icon: "🐧",
    projects: ["Tous les projets"],
    rating: 4
  },
  {
    name: "Git",
    category: "Outils & Versioning",
    origin: "cursus",
    description: "Gestion de versions, branches, fusion et travail collaboratif.",
    icon: "🌿",
    projects: ["Tous les projets"],
    rating: 4
  },
  {
    name: "Python",
    category: "Développement & Programmation",
    origin: "cursus",
    description: "Développement de scripts, automatisation, traitement de données (Faker) et PageRank.",
    icon: "🐍",
    projects: ["PageRank", "Les Tenracs"],
    rating: 3.5
  },
  {
    name: "Java & JavaFX",
    category: "Développement & Programmation",
    origin: "cursus",
    description: "Programmation orientée objet, conception d'interfaces graphiques et robustesse.",
    icon: "☕",
    projects: ["VigieChiro"],
    rating: 3
  },
  {
    name: "C++",
    category: "Développement & Programmation",
    origin: "cursus",
    description: "Gestion de la mémoire, performance, algorithmique avancée et tests Oracle.",
    icon: "⚙️",
    projects: ["Systèmes de vote", "Candy Crush"],
    rating: 3.5
  },
  {
    name: "MIPS",
    category: "Développement & Programmation",
    origin: "cursus",
    description: "Architecture des ordinateurs, programmation assembleur et bas niveau.",
    icon: "💻",
    projects: [],
    rating: 2.5
  },
  {
    name: "PHP",
    category: "Développement & Programmation",
    origin: "cursus",
    description: "Développement backend, scripts serveur et interaction dynamique avec les bases de données.",
    icon: "🐘",
    projects: ["DataLab"],
    rating: 2.5
  },
  {
    name: "PostgreSQL & SQL",
    category: "Bases de Données",
    origin: "cursus",
    description: "Conception de schémas relationnels, modélisation, requêtes complexes et optimisation.",
    icon: "🐘",
    projects: ["Les Tenracs", "DataLab"],
    rating: 4
  },
  {
    name: "DNS servers",
    category: "Infrastructure & Réseaux",
    origin: "cursus",
    description: "Configuration, résolution de noms et architecture des serveurs DNS.",
    icon: "🌐",
    projects: ["Serveurs Apache/DNS/MX"],
    rating: 3.5
  },
  {
    name: "Apache servers",
    category: "Infrastructure & Réseaux",
    origin: "cursus",
    description: "Déploiement, configuration de virtual hosts et sécurisation web.",
    icon: "🪶",
    projects: ["Serveurs Apache/DNS/MX"],
    rating: 2.5
  },
  {
    name: "MX servers",
    category: "Infrastructure & Réseaux",
    origin: "cursus",
    description: "Gestion de serveurs de messagerie et protocoles de routage d'e-mails.",
    icon: "✉️",
    projects: ["Serveurs Apache/DNS/MX"],
    rating: 2.5
  },
  {
    name: "HTML",
    category: "Web & Frontend",
    origin: "cursus",
    description: "Sémantique, structure de documents et accessibilité de base.",
    icon: "📄",
    projects: ["Rock O' Rama", "DataLab"],
    rating: 3.5
  },
  {
    name: "CSS",
    category: "Web & Frontend",
    origin: "cursus",
    description: "Mise en page, variables, animations et design responsive.",
    icon: "🎨",
    projects: ["Rock O' Rama", "DataLab"],
    rating: 3
  },
  {
    name: "JavaScript",
    category: "Développement & Programmation",
    origin: "autodidacte",
    description: "Dynamisme, manipulation du DOM et programmation asynchrone.",
    icon: "⚡",
    projects: ["Portfolio", "DataLab"],
    rating: 2.5
  },
  {
    name: "Vue.js",
    category: "Web & Frontend",
    origin: "autodidacte",
    description: "Composants réactifs, composition API et architecture SPA.",
    icon: "🟢",
    projects: ["Portfolio"],
    rating: 3.5
  },
  {
    name: "Node.js",
    category: "Développement & Programmation",
    origin: "autodidacte",
    description: "Environnement d'exécution JavaScript coté serveur et API.",
    icon: "🟢",
    projects: ["Portfolio"],
    rating: 3
  }
]

export const projectLinks = {
  "Systèmes de vote": "#project-systemes-de-vote",
  "Candy Crush": "#project-candy-crush",
  "Rock O' Rama": "#project-rock-o-rama",
  "Les Tenracs": "#project-les-tenracs",
  "PageRank": "#project-pagerank",
  "Serveurs Apache/DNS/MX": "#project-serveurs-apache-dns-mx",
  "VigieChiro": "#project-vigiechiro",
  "DataLab": "#project-datalab",
  "Flexarion": "#project-flexarion",
  "Portfolio": "#project-portfolio",
  "Tous les projets": "#projects"
}
