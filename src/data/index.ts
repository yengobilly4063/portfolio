// Navigation Data
export interface NavItem {
    label: string;
    href: string;
}

export const navigationItems: NavItem[] = [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Blog", href: "#blog" },
    { label: "Contact", href: "#contact" },
];

// Personal Information
export interface PersonalInfo {
    name: string;
    title: string;
    tagline: string;
    bio: string;
    location: string;
    availability: string;
    yearsOfExperience: number;
    initials: string;
}

export const personalInfo: PersonalInfo = {
    name: "Yengo Bill Arnold Achwe",
    title: "Senior Software Engineer",
    tagline: "Building scalable cloud-native systems with 7+ years of experience",
    bio: "Senior Software Engineer with 7+ years of experience designing and developing scalable cloud-based systems, from monolithic to microservices architectures. Proven in optimizing performance, security, and reliability while leading engineering initiatives and streamlining development workflows. Passionate about building high-performance, maintainable applications that enhance user experience and scalability.",
    location: "Douala, Littoral, Cameroon",
    availability: "Open to opportunities",
    yearsOfExperience: 7,
    initials: "YBA.",
};

// Core Competencies
export interface Competency {
    title: string;
    description: string;
    icon: string;
}

export const competencies: Competency[] = [
    {
        title: "Scalable System Design",
        description:
            "Proven expertise in architecting high-performance, cloud-native solutions, and optimizing monolithic and microservices architectures for scalability, resilience, and efficiency.",
        icon: "🏗️",
    },
    {
        title: "Full-Stack Development",
        description:
            "Proficient in modern frontend and backend technologies, delivering intuitive UIs, robust APIs, and event-driven architectures.",
        icon: "💻",
    },
    {
        title: "Performance & Optimization",
        description:
            "Skilled in profiling and enhancing system performance, reducing latency, and improving data processing efficiency for large-scale applications.",
        icon: "⚡",
    },
    {
        title: "Security & Compliance",
        description:
            "Hands-on experience implementing authentication, encryption, and regulatory compliance (financial regulations) in critical systems.",
        icon: "🔒",
    },
    {
        title: "Technical Leadership",
        description:
            "Experienced in guiding engineering teams, standardizing best practices, and mentoring junior developers to drive technical excellence.",
        icon: "👥",
    },
    {
        title: "CI/CD & DevOps",
        description:
            "Strong advocate for automation, containerization, and cloud deployments using AWS, Digital Ocean, Vercel and CI/CD pipelines to enhance development efficiency.",
        icon: "🚀",
    },
];

// Experience Data
export interface Experience {
    company: string;
    position: string;
    location: string;
    period: string;
    type: string;
    description: string;
    achievements: string[];
    technologies: string[];
}

export const experiences: Experience[] = [
    {
        company: "Zenithis",
        position: "Senior Software Engineer",
        location: "Douala, Littoral, Cameroon",
        period: "January 2025 – Present",
        type: "Hybrid",
        description:
            "Software development company focused on leveraging technology to create innovative software solutions",
        achievements: [
            "Optimized data fetching and caching strategies using react-query in Next.js, significantly reducing redundant network requests and improving frontend performance",
            "Integrated RESTful and third-party APIs across the frontend, ensuring seamless communication between client and server applications",
            "Designed and developed a full-featured user dashboard for profile, postcard, and data management, delivering a scalable and intuitive interface as a solo contributor",
            "Led the migration of frontend architecture to TypeScript, improving code maintainability, scalability, and developer onboarding efficiency",
            "Implemented advanced React Hooks and refactored state management using Zustand and custom hooks, enhancing modularity and performance",
            "Integrated Stripe payment processing, enabling secure transactions and streamlining the company's monetization model",
        ],
        technologies: [
            "React",
            "Next.js",
            "Redux",
            "Zustand",
            "Node.js",
            "Express.js",
            "TailwindCSS",
            "MySQL",
            "TypeScript",
            "AWS",
            "WebSocket",
            "OAuth2.0",
        ],
    },
    {
        company: "Games Global OU",
        position: "Full-stack Software Developer",
        location: "Tallinn, Estonia",
        period: "June 2022 – August 2024",
        type: "Hybrid",
        description:
            "Online iGaming software development company focused on creating online slot games and magical experiences for gamers",
        achievements: [
            "Developed and integrated internal tools including a real-time in-game translation system supporting 150+ languages, across 1,300+ proprietary games, enhancing global accessibility and driving user engagement across millions of players",
            "Engineered backend microservices using C#, ASP.NET, and Node.js, with a TypeScript and React-based frontend built on Next.js, enabling a seamless multi-platform gaming experience",
            "Built and consumed both RESTful and GraphQL APIs, ensuring consistent integration across teams and aligning with company-wide standards for scalable service design",
            "Led efforts in query optimization and stored procedure management in PostgreSQL, significantly improving database performance and reducing system latency",
            "Implemented advanced state management using React Context and Zustand, improving component performance and UI responsiveness",
            "Utilized WebSockets (Socket.IO) and WebRTC for real-time, event-driven communication in gameplay features and backend event systems",
            "Wrote comprehensive unit, integration, and end-to-end tests using Jest and Cypress across both frontend and backend layers",
        ],
        technologies: [
            "ASP.NET",
            "C#",
            "React",
            "Next.js",
            "Node.js",
            "PostgreSQL",
            "MongoDB",
            "TypeScript",
            "AWS",
            "GraphQL",
            "WebSocket",
            "Jest",
            "Cypress",
        ],
    },
    {
        company: "Bamboo Agile OU",
        position: "Back-End Software Engineer",
        location: "Tallinn, Estonia",
        period: "October 2021 – June 2022",
        type: "Hybrid",
        description:
            "Software development company delivering modern technology solutions across industries including real estate, healthcare, Human Resource, and automotive",
        achievements: [
            "Refactored raw SQL queries into optimized ORM-based structures, improving maintainability and increasing performance by up to 300%",
            "Spearheaded the transition to TypeScript on a core project, enhancing code safety, developer productivity, and long-term maintainability",
            "Designed, developed, and managed a dedicated expense microservice to handle financial transactions for employees within a human resource management platform",
            "Architected and implemented containerized microservices using Docker and Kubernetes, facilitating scalable deployment and inter-service communication via RabbitMQ and Redis",
            "Conducted in-depth query analysis and optimization to minimize latency and ensure accurate and efficient data retrieval",
        ],
        technologies: [
            "Node.js",
            "Express.js",
            "Nest.js",
            "TypeScript",
            "PostgreSQL",
            "MongoDB",
            "Redis",
            "RabbitMQ",
            "Docker",
            "Kubernetes",
            "Jest",
        ],
    },
    {
        company: "TenantPass OU",
        position: "Full-Stack Software Developer",
        location: "Tallinn, Estonia",
        period: "October 2019 – August 2021",
        type: "On-Site",
        description:
            "Early-stage startup developing a real estate platform to bridge the gap between tenants and homeowners",
        achievements: [
            "Collaborated with the founding team from inception to transform product concepts into actionable technical plans and scalable architecture",
            "Designed and implemented a relational database schema using PostgreSQL and TypeORM, forming the foundation of a multi-tenant platform",
            "Built and integrated RESTful and GraphQL APIs to support cross-platform functionality for both tenant-facing and administrative interfaces",
            "Integrated Stripe payments and third-party EU banking APIs to enable secure transactions and dynamically assess tenant creditworthiness",
            "Developed API integrations for two distinct frontends: a tenant application built with Next.js and an admin dashboard developed in Angular",
            "Containerized applications using Docker and deployed them using Kubernetes on AWS EC2 instances",
        ],
        technologies: [
            "React",
            "Next.js",
            "Angular",
            "Node.js",
            "Nest.js",
            "PostgreSQL",
            "TypeScript",
            "GraphQL",
            "Stripe",
            "AWS",
            "Docker",
            "Kubernetes",
        ],
    },
];

// Skills Data
export interface SkillCategory {
    category: string;
    skills: string[];
}

export const skillCategories: SkillCategory[] = [
    {
        category: "Languages",
        skills: ["JavaScript", "TypeScript", "Python", "C#"],
    },
    {
        category: "Frontend",
        skills: ["React", "Next.js", "Angular", "TailwindCSS", "Material UI", "Styled Components"],
    },
    {
        category: "Backend",
        skills: ["Node.js", "Express.js", "Nest.js", "ASP.NET", "Fastify", "Spring Boot"],
    },
    {
        category: "Database",
        skills: ["PostgreSQL", "MySQL", "MongoDB", "Oracle", "SQLite", "Prisma", "TypeORM"],
    },
    {
        category: "Cloud & DevOps",
        skills: [
            "AWS",
            "Docker",
            "Kubernetes",
            "DigitalOcean",
            "Vercel",
            "GitHub Actions",
            "Jenkins",
            "Terraform",
        ],
    },
    {
        category: "Testing",
        skills: ["Jest", "Cypress", "Mocha", "Jasmine", "Selenium", "React Testing Library"],
    },
    {
        category: "Other",
        skills: [
            "GraphQL",
            "WebSockets",
            "WebRTC",
            "Stripe",
            "OAuth2.0",
            "Redis",
            "RabbitMQ",
            "gRPC",
        ],
    },
];

// Projects Data
export interface Project {
    title: string;
    description: string;
    impact: string;
    technologies: string[];
    highlights: string[];
    liveUrl?: string;
    githubUrl?: string;
    featured: boolean;
}

export const projects: Project[] = [
    {
        title: "Real-Time Translation System",
        description: "Internal tool supporting 150+ languages across 1,300+ games",
        impact: "Enhanced global accessibility for millions of players",
        technologies: ["Node.js", "React", "Next.js", "WebSocket", "PostgreSQL", "Redis"],
        highlights: [
            "Real-time processing with sub-second latency",
            "Scalable architecture handling millions of requests",
            "Multi-platform support across web and mobile",
            "Automated translation pipeline with quality checks",
        ],
        featured: true,
    },
    {
        title: "Expense Microservice",
        description: "Dedicated financial transaction service for HR platform",
        impact: "Secure and accurate expense processing for enterprise clients",
        technologies: ["Node.js", "Nest.js", "PostgreSQL", "Docker", "Kubernetes", "RabbitMQ"],
        highlights: [
            "Microservices architecture with event-driven design",
            "Containerized deployment with auto-scaling",
            "Integration with multiple payment gateways",
            "Comprehensive audit logging and compliance",
        ],
        featured: true,
    },
    {
        title: "Multi-Tenant Real Estate Platform",
        description: "Platform bridging tenants and homeowners",
        impact: "Startup from inception to production",
        technologies: ["Next.js", "Angular", "Node.js", "PostgreSQL", "Stripe", "AWS"],
        highlights: [
            "Payment integration with Stripe and EU banking APIs",
            "Dynamic creditworthiness assessment system",
            "Dual frontend architecture (tenant + admin)",
            "Multi-tenant database design with row-level security",
        ],
        featured: true,
    },
    {
        title: "Performance Optimization Initiative",
        description: "Query optimization reducing latency by 300%",
        impact: "Significant database performance improvement",
        technologies: ["PostgreSQL", "TypeORM", "Node.js", "Redis"],
        highlights: [
            "SQL to ORM migration with performance gains",
            "Stored procedure optimization",
            "Query caching strategy implementation",
            "Database indexing and partitioning",
        ],
        featured: true,
    },
];

// Blog Data
export interface BlogPost {
    title: string;
    excerpt: string;
    date: string;
    readTime: string;
    tags: string[];
    slug: string;
    featured: boolean;
}

export const blogPosts: BlogPost[] = [
    {
        title: "Migrating from Monolithic to Microservices: Lessons Learned",
        excerpt:
            "A comprehensive guide on breaking down monolithic applications into scalable microservices, with real-world examples and pitfalls to avoid.",
        date: "2024-11-15",
        readTime: "8 min read",
        tags: ["Microservices", "Architecture", "Node.js", "Docker"],
        slug: "monolithic-to-microservices",
        featured: true,
    },
    {
        title: "Optimizing PostgreSQL Queries: A 300% Performance Boost",
        excerpt:
            "Deep dive into query optimization techniques that resulted in dramatic performance improvements in production systems.",
        date: "2024-10-22",
        readTime: "10 min read",
        tags: ["PostgreSQL", "Performance", "Database", "Optimization"],
        slug: "postgresql-optimization",
        featured: true,
    },
    {
        title: "Building Real-Time Translation Systems at Scale",
        excerpt:
            "How we built a translation system supporting 150+ languages across 1,300+ games with sub-second latency.",
        date: "2024-09-18",
        readTime: "12 min read",
        tags: ["Real-time", "WebSocket", "Scalability", "i18n"],
        slug: "realtime-translation-systems",
        featured: true,
    },
    {
        title: "TypeScript Migration Strategies for Large Codebases",
        excerpt:
            "Practical strategies for migrating large JavaScript codebases to TypeScript without disrupting development.",
        date: "2024-08-30",
        readTime: "7 min read",
        tags: ["TypeScript", "JavaScript", "Migration", "Best Practices"],
        slug: "typescript-migration-strategies",
        featured: false,
    },
    {
        title: "Stripe Integration Best Practices for SaaS Applications",
        excerpt:
            "Complete guide to integrating Stripe payments in SaaS applications with security and scalability in mind.",
        date: "2024-07-25",
        readTime: "9 min read",
        tags: ["Stripe", "Payments", "SaaS", "Security"],
        slug: "stripe-integration-best-practices",
        featured: false,
    },
    {
        title: "Docker & Kubernetes: Containerization for Node.js Apps",
        excerpt:
            "Step-by-step guide to containerizing Node.js applications and deploying them with Kubernetes.",
        date: "2024-06-12",
        readTime: "11 min read",
        tags: ["Docker", "Kubernetes", "Node.js", "DevOps"],
        slug: "docker-kubernetes-nodejs",
        featured: false,
    },
];

// Contact Information
export interface ContactInfo {
    email: string;
    phone: string;
    linkedin: string;
    github: string;
    youtube: string;
}

export const contactInfo: ContactInfo = {
    email: "yengobillarnold@gmail.com",
    phone: "+237 652865740",
    linkedin: "https://www.linkedin.com/in/billyengo",
    github: "https://github.com/yengobilly4063",
    youtube: "https://www.youtube.com/@xcodebill",
};

// Education
export interface Education {
    degree: string;
    field: string;
    institution: string;
    period: string;
    location: string;
}

export const education: Education = {
    degree: "Bachelor's Degree",
    field: "Computer Science and Software Development",
    institution: "EUAS – Estonian University of Applied Science",
    period: "2018 - 2021",
    location: "Tallinn, Estonia",
};
