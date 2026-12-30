// Chronology and impact statements from Natalia's updated CV.
export const incomingRole = {
  title: "Software Development Engineer, AI/ML",
  company: "Genesys Cloud · WEM",
  period: "Starts January 1, 2027",
  status: "Incoming",
  description: "Accepted an internal offer to transition into the AI/ML engineering team within Workforce Engagement Management (WEM).",
  bullets: [],
};

export const experiences = [
  incomingRole,
  {
    title: "Software Engineer",
    company: "Genesys Cloud",
    period: "May 2024 – December 2026",
    description: "Built distributed telephony infrastructure, partner-facing systems, and developer tools for a cloud communications platform supporting more than two million users.",
    bullets: [
      "Engineered disaster recovery and phone number rerouting across three telecommunications carriers and 15 AWS regions using DynamoDB global tables, Lambda, and Kafka events (Java, Python, YAML).",
      "Developed an internal operations-tracking table for traffic rerouting. Adopted by 10+ teams, the tooling reduced incident resolution time by 80% and replaced manual SumoLogic log searches (Java, Ember.js).",
      "Consolidated seven legacy services into a global call management platform, building six Spring Boot microservices, a React interface, multi-region CloudFormation infrastructure, Route 53 DNS latency configurations, and CI/CD pipelines in Jenkins and GrandCentral.",
      "Led a partner-facing Microsoft Teams authentication integration that automated trunk domain verification using temporary DNS TXT/A records, reducing manual configuration and accelerating onboarding.",
      "Implemented a telephony event-processing and metrics pipeline with approximately 20 ms latency using Redis/Lua and multithreaded Kafka consumers. Supported production systems through monitoring and on-call incident response.",
    ],
  },
  {
    title: "Software Engineer Intern",
    company: "Genesys Cloud",
    period: "May–August 2023 · January–May 2024",
    description: "Developed full-stack debugging tools and REST APIs for internal telephony operations.",
    bullets: [
      "Built a table-based interface for phone number trunk data, improving troubleshooting speed by 30% (Spring Boot, Ember.js).",
      "Developed REST APIs to retrieve and transform DynamoDB data for internal tooling and dashboards.",
    ],
  },
];

export const earlierExperiences = [
  {
    title: "Service Desk Technical Assistant",
    company: "Grinnell College · Information Technology Services",
    period: "February–May 2023",
    description: "Responded to software and hardware service requests from students, faculty, and staff through ServiceNow.",
    bullets: [],
  },
  {
    title: "Service Leadership Work-Study Fellow",
    company: "Blank Park Zoo · Des Moines, Iowa",
    period: "February–June 2023",
    description: "Selected through Grinnell College’s Service Leadership Work-Study program to support the Plant.Grow.Fly pollinator conservation initiative.",
    bullets: ["Created educational social media content and newsletter articles promoting native plants, pollinator protection, and community engagement."],
  },
  {
    title: "Computer Science Tutor",
    company: "Grinnell College · Computer Science Department",
    period: "August–December 2022",
    description: "Helped students debug coursework in Scheme, C, and Java and improve algorithmic design and efficiency.",
    bullets: [],
  },
  {
    title: "Technical Advisor",
    company: "Grinnell College · Student Government Association",
    period: "September 2021 – May 2022",
    description: "Maintained student government websites, servers, and applications, working on web development and user experience.",
    bullets: ["Coordinated with campus IT on student needs."],
  },
  {
    title: "Administrative Manager",
    company: "ITPro Services · Querétaro, Mexico",
    period: "August 2019 – June 2020",
    description: "Managed supplier payment schedules and tax documents; coordinated Scrum teams, meetings, and staff training.",
    bullets: [],
  },
];
