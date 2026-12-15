// Typescript type
// Defines information that every project must contain
//If you forget a component, TS will flag an error
//demo? means the demo property is optional


export type Project = {
  slug: string;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  github?: string;
  demo?: string;
  status: "Planned" | "In Progress" | "Completed";

  details: {
    overview: string;
    problem: string;
    objectives: string[];
    architecture: string;
    challenges: string;
    results: string;
  };
};

export const projects: Project[] = [
  {
    slug: "labtrack",
    title: "LabTrack",
    description:
      "An equipment and resource management system designed to track laboratory assets, equipment availability, reservations, maintenance and usage.",
    category: "Software Engineering",
    technologies: ["Next.js", "TypeScript", "Python", "FastAPI", "PostgreSQL"],
    github: "https://github.com/YOUR_USERNAME/LabTrack",
    status: "Planned",

    details: {
  overview:
    "LabTrack is a resource management application designed to help laboratories organise equipment, monitor availability and coordinate shared resources.",

  problem:
    "Laboratories often rely on spreadsheets or disconnected systems to manage equipment, maintenance and reservations. This can make it difficult to understand resource availability and coordinate usage.",

  objectives: [
    "Create a centralised equipment inventory.",
    "Track equipment availability and reservations.",
    "Record maintenance activities.",
    "Provide a clear interface for managing shared resources.",
  ],

  architecture:
    "The planned architecture uses a Next.js frontend, a Python FastAPI backend and a PostgreSQL database.",

  challenges:
    "Development will explore database design, resource scheduling, API development and reliable management of shared equipment.",

  results:
    "Implementation and testing results will be documented as the project progresses.",
},
  },
  {
    slug: "visionlab",
    title: "VisionLab",
    description:
      "A collection of computer vision experiments exploring image processing, object detection, image classification and visual recognition.",
    category: "Machine Learning & Computer Vision",
    technologies: ["Python", "OpenCV", "PyTorch", "NumPy"],
    github: "https://github.com/YOUR_USERNAME/VisionLab",
    status: "Planned",
    details: {
  overview:
    "LabTrack is a resource management application designed to help laboratories organise equipment, monitor availability and coordinate shared resources.",

  problem:
    "Laboratories often rely on spreadsheets or disconnected systems to manage equipment, maintenance and reservations. This can make it difficult to understand resource availability and coordinate usage.",

  objectives: [
    "Create a centralised equipment inventory.",
    "Track equipment availability and reservations.",
    "Record maintenance activities.",
    "Provide a clear interface for managing shared resources.",
  ],

  architecture:
    "The planned architecture uses a Next.js frontend, a Python FastAPI backend and a PostgreSQL database.",

  challenges:
    "Development will explore database design, resource scheduling, API development and reliable management of shared equipment.",

  results:
    "Implementation and testing results will be documented as the project progresses.",
}
  },
  {
    slug: "ml-workbench",
    title: "ML-Workbench",
    description:
      "A collection of machine learning experiments covering data preparation, model training, classification, regression and model evaluation.",
    category: "Machine Learning & Computer Vision",
    technologies: ["Python", "Scikit-learn", "Pandas", "PyTorch"],
    github: "https://github.com/YOUR_USERNAME/ML-Workbench",
    status: "Planned",
    details: {
  overview:
    "LabTrack is a resource management application designed to help laboratories organise equipment, monitor availability and coordinate shared resources.",

  problem:
    "Laboratories often rely on spreadsheets or disconnected systems to manage equipment, maintenance and reservations. This can make it difficult to understand resource availability and coordinate usage.",

  objectives: [
    "Create a centralised equipment inventory.",
    "Track equipment availability and reservations.",
    "Record maintenance activities.",
    "Provide a clear interface for managing shared resources.",
  ],

  architecture:
    "The planned architecture uses a Next.js frontend, a Python FastAPI backend and a PostgreSQL database.",

  challenges:
    "Development will explore database design, resource scheduling, API development and reliable management of shared equipment.",

  results:
    "Implementation and testing results will be documented as the project progresses.",
}
  },
  {
    slug: "netlab",
    title: "NetLab",
    description:
      "A practical networking laboratory exploring network protocols, packet analysis, network diagnostics, client-server communication and monitoring.",
    category: "Networking & Distributed Systems",
    technologies: ["Python", "Linux", "Scapy", "Wireshark"],
    github: "https://github.com/YOUR_USERNAME/NetLab",
    status: "Planned",
    details: {
  overview:
    "LabTrack is a resource management application designed to help laboratories organise equipment, monitor availability and coordinate shared resources.",

  problem:
    "Laboratories often rely on spreadsheets or disconnected systems to manage equipment, maintenance and reservations. This can make it difficult to understand resource availability and coordinate usage.",

  objectives: [
    "Create a centralised equipment inventory.",
    "Track equipment availability and reservations.",
    "Record maintenance activities.",
    "Provide a clear interface for managing shared resources.",
  ],

  architecture:
    "The planned architecture uses a Next.js frontend, a Python FastAPI backend and a PostgreSQL database.",

  challenges:
    "Development will explore database design, resource scheduling, API development and reliable management of shared equipment.",

  results:
    "Implementation and testing results will be documented as the project progresses.",
}
  },
  {
    slug: "distributedlab",
    title: "DistributedLab",
    description:
      "An experimental environment for exploring distributed computing, inter-process communication, replication, fault tolerance and consistency.",
    category: "Networking & Distributed Systems",
    technologies: ["Python", "Go", "Docker", "Redis"],
    github: "https://github.com/YOUR_USERNAME/DistributedLab",
    status: "Planned",
    details: {
  overview:
    "LabTrack is a resource management application designed to help laboratories organise equipment, monitor availability and coordinate shared resources.",

  problem:
    "Laboratories often rely on spreadsheets or disconnected systems to manage equipment, maintenance and reservations. This can make it difficult to understand resource availability and coordinate usage.",

  objectives: [
    "Create a centralised equipment inventory.",
    "Track equipment availability and reservations.",
    "Record maintenance activities.",
    "Provide a clear interface for managing shared resources.",
  ],

  architecture:
    "The planned architecture uses a Next.js frontend, a Python FastAPI backend and a PostgreSQL database.",

  challenges:
    "Development will explore database design, resource scheduling, API development and reliable management of shared equipment.",

  results:
    "Implementation and testing results will be documented as the project progresses.",
}
  },
  {
    slug: "homelab-infrastructure",
    title: "Homelab Infrastructure",
    description:
      "A documented virtualised infrastructure environment exploring Proxmox, virtual machines, containers, Kubernetes, monitoring and automation.",
    category: "Infrastructure & DevOps",
    technologies: ["Proxmox", "Linux", "Docker", "Kubernetes", "Ansible"],
    github: "https://github.com/YOUR_USERNAME/Homelab-Infrastructure",
    status: "Planned",
    details: {
  overview:
    "LabTrack is a resource management application designed to help laboratories organise equipment, monitor availability and coordinate shared resources.",

  problem:
    "Laboratories often rely on spreadsheets or disconnected systems to manage equipment, maintenance and reservations. This can make it difficult to understand resource availability and coordinate usage.",

  objectives: [
    "Create a centralised equipment inventory.",
    "Track equipment availability and reservations.",
    "Record maintenance activities.",
    "Provide a clear interface for managing shared resources.",
  ],

  architecture:
    "The planned architecture uses a Next.js frontend, a Python FastAPI backend and a PostgreSQL database.",

  challenges:
    "Development will explore database design, resource scheduling, API development and reliable management of shared equipment.",

  results:
    "Implementation and testing results will be documented as the project progresses.",
}
  },
  {
    slug: "accesshub",
    title: "AccessHub",
    description:
      "An identity and access management application exploring authentication, role-based access control, permissions and audit logging.",
    category: "Cybersecurity",
    technologies: ["Python", "FastAPI", "Keycloak", "PostgreSQL"],
    github: "https://github.com/YOUR_USERNAME/AccessHub",
    status: "Planned",
    details: {
  overview:
    "LabTrack is a resource management application designed to help laboratories organise equipment, monitor availability and coordinate shared resources.",

  problem:
    "Laboratories often rely on spreadsheets or disconnected systems to manage equipment, maintenance and reservations. This can make it difficult to understand resource availability and coordinate usage.",

  objectives: [
    "Create a centralised equipment inventory.",
    "Track equipment availability and reservations.",
    "Record maintenance activities.",
    "Provide a clear interface for managing shared resources.",
  ],

  architecture:
    "The planned architecture uses a Next.js frontend, a Python FastAPI backend and a PostgreSQL database.",

  challenges:
    "Development will explore database design, resource scheduling, API development and reliable management of shared equipment.",

  results:
    "Implementation and testing results will be documented as the project progresses.",
}
  },
  {
    slug: "labops-dashboard",
    title: "LabOps Dashboard",
    description:
      "An operational dashboard for monitoring laboratory resources, infrastructure health, equipment usage and maintenance activities.",
    category: "Software Engineering",
    technologies: ["Next.js", "TypeScript", "FastAPI", "Docker"],
    github: "https://github.com/YOUR_USERNAME/LabOps-Dashboard",
    status: "Planned",
    details: {
  overview:
    "LabTrack is a resource management application designed to help laboratories organise equipment, monitor availability and coordinate shared resources.",

  problem:
    "Laboratories often rely on spreadsheets or disconnected systems to manage equipment, maintenance and reservations. This can make it difficult to understand resource availability and coordinate usage.",

  objectives: [
    "Create a centralised equipment inventory.",
    "Track equipment availability and reservations.",
    "Record maintenance activities.",
    "Provide a clear interface for managing shared resources.",
  ],

  architecture:
    "The planned architecture uses a Next.js frontend, a Python FastAPI backend and a PostgreSQL database.",

  challenges:
    "Development will explore database design, resource scheduling, API development and reliable management of shared equipment.",

  results:
    "Implementation and testing results will be documented as the project progresses.",
}
  },
];

// Slugs are URL-friendly identifiers and allow us to find the correct project without relying on its display name
