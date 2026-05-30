export const portfolioData = {
  hero: {
    name: "Shreya",
    role: "Software Engineer",
    specialty: "Backend & Distributed Systems",
    tagline: "Building scalable systems that serve millions.",
    description: "Currently scaling communication platforms at Airtel Digital. I specialize in Java, Golang, and building robust microservices architectures."
  },
  about: {
    title: "Engineering at Scale",
    description: "I'm a Software Engineer with a passion for building high-performance backend systems. My experience ranges from crafting microservices for fintech giants to optimizing high-throughput communication gateways that handle tens of millions of daily requests.",
    highlights: [
      "Top 10 finalist at American Express Makeathon (4000+ participants)",
      "1000+ DSA problems solved, including 650+ on LeetCode",
      "Deep expertise in observability and system monitoring"
    ]
  },
  experience: [
    {
      id: "airtel",
      role: "Software Engineer",
      company: "Airtel Digital",
      period: "July 2024 – Present",
      description: "Building and scaling the Airtel IQ platform. Orchestrating high-throughput backend services handling millions of concurrent requests.",
      achievements: [
        "Scaled systems to handle 10M+ SMS/day reliably.",
        "Architected and maintained microservices using Java, Spring Boot, and Kafka.",
        "Implemented comprehensive observability using Grafana, Kibana, and the ELK stack."
      ],
      skills: ["Java", "Spring Boot", "Kafka", "Microservices", "Grafana", "ELK"]
    },
    {
      id: "amex",
      role: "Software Engineer Intern",
      company: "American Express",
      period: "Prior to July 2024",
      description: "Contributed to enterprise-level fintech systems with a focus on reliability, security, and performance.",
      achievements: [
        "Top 10 finalist at American Express Makeathon out of 4000+ participants.",
        "Developed features for core backend services.",
        "Collaborated with cross-functional teams in an agile environment."
      ],
      skills: ["Backend Development", "Fintech Systems", "Agile"]
    }
  ],
  projects: [
    {
      id: "mudrakosh",
      title: "MudraKosh",
      category: "AI + Fintech",
      description: "An AI-powered fintech platform providing intelligent financial insights and portfolio management.",
      tech: ["Python", "Machine Learning", "FastAPI", "React"],
      link: "#"
    },
    {
      id: "coworknet",
      title: "CoWorkNet",
      category: "Platform",
      description: "A distributed system for managing and optimizing co-working space resources and bookings.",
      tech: ["Golang", "PostgreSQL", "Docker", "Redis"],
      link: "#"
    },
    {
      id: "admissionbot",
      title: "Admission Smart Bot",
      category: "AI Assistant",
      description: "An intelligent chatbot automating university admission queries, reducing manual support tickets by 80%.",
      tech: ["Node.js", "NLP", "MongoDB"],
      link: "#"
    }
  ],
  skills: {
    languages: ["Java", "Golang", "TypeScript", "Python", "SQL"],
    frameworks: ["Spring Boot", "React", "Node.js", "FastAPI"],
    infrastructure: ["Kafka", "Docker", "Microservices", "REST APIs"],
    observability: ["Grafana", "Kibana", "Elasticsearch", "Logstash"]
  },
  social: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    email: "mailto:shreya@example.com"
  }
}
