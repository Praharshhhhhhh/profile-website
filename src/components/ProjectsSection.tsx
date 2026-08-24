import { motion } from 'motion/react';
import { CircularProjects } from './ui/circular-projects';

const projects = [
  {
    title: "RepoLens Intel",
    description: "Analyze and gain insights from GitHub repositories effortlessly.",
    tags: ["Next.js","typeScript", "AI", "Groq API"],
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop",
    demoUrl: "https://repolens-intel.vercel.app",
    sourceUrl: "https://github.com/Praharshhhhhhh/REPOLENS",
    features: [
      "Developed a comprehensive GitHub repository analysis tool using Next.js and TypeScript.",
      "Integrated Groq API to provide AI-driven insights, code summaries, and repository structure understanding.",
      "Implemented a responsive, modern UI for viewing repository metrics and architecture visualizations."
    ],
    architecture: [
      "Next.js Frontend",
      "API Routes",
      "Groq AI Integration",
      "GitHub API",
      "Data Visualization"
    ]
  },
  {
    title: "Portfolio Website",
    description: "A cinematic developer portfolio showcasing my work and experience.",
    tags: ["React", "Typescript", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1000&auto=format&fit=crop",
    demoUrl: "praharsh-tarsariya.vercel.app",
    sourceUrl: "https://github.com/Praharshhhhhhh/Profile-Website",
    features: [
      "Built a fully responsive, cinematic personal portfolio using React and Tailwind CSS.",
      "Implemented smooth scrolling, custom cursor interactions, and dynamic framer-motion animations.",
      "Designed modular React components for projects, experience, and contact sections with high code quality."
    ],
    architecture: [
      "React Client",
      "Tailwind CSS Styling",
      "Framer Motion",
      "Vercel Deployment"
    ]
  },
  {
    title: "Hand Gesture Control Robot",
    description: "Hardware-based robot controlled via hand movements using an ADXL accelerometer and nRF wireless communication.",
    tags: ["Hardware", "Embedded Systems", "C++", "Robotics"],
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?q=80&w=1000&auto=format&fit=crop",
    demoUrl: "#",
    sourceUrl: "https://github.com/Praharshhhhhhh/Hand-Geusture-Control-Car",
    features: [
      "Developed a wearable transmitter glove using an ADXL accelerometer to capture hand tilt and spatial movements.",
      "Implemented robust wireless communication between the glove and robot using nRF radio transceiver modules.",
      "Programmed microcontrollers to map analog accelerometer readings into precise motor control signals for real-time directional movement."
    ],
    architecture: [
      "ADXL Accelerometer",
      "Transmitter MCU",
      "nRF Radio Modules",
      "Receiver MCU",
      "Motor Driver & Motors"
    ]
  },
  {
    title: "Line Following Car",
    description: "An autonomous vehicle designed to follow a visual line using embedded systems and sensors.",
    tags: ["Embedded Systems", "Hardware", "C++"],
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=1000&auto=format&fit=crop",
    demoUrl: "#",
    sourceUrl: "https://github.com/Praharshhhhhhh/Line-Following-Car",
    features: [
      "Designed and assembled an autonomous vehicle capable of tracking visual lines using IR sensors.",
      "Programmed the control logic in C++ targeting an embedded microcontroller.",
      "Tuned PID control loops to ensure smooth and accurate line tracking at varying speeds."
    ],
    architecture: [
      "IR Sensor Array",
      "Signal Processing",
      "PID Controller",
      "Motor Driver",
      "DC Motors"
    ]
  },
  {
    title: "SetuLink — Secure Remote Access Platform",
    description: "A secure multi-tenant remote-access platform that connects users to remote LAN networks through an embedded WireGuard client, gateway routing, and ZeroTier-connected edge routers.",
    tags: ["Python", "FastAPI", "PyQt6", "PostgreSQL", "WireGuard", "ZeroTier", "VPN Networking"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
    demoUrl: "#",
    sourceUrl: "https://github.com/Praharshhhhhhh/ProjectX-FB",
    features: [
      "Engineered a FastAPI backend with SQLAlchemy and PostgreSQL for authentication, tenant management, router provisioning, device registration, and remote-access workflows.",
      "Built a PyQt6 desktop client with an integrated WireGuard lifecycle for secure user-to-gateway connectivity without requiring users to manually configure VPN software.",
      "Implemented a gateway networking layer using WireGuard, ZeroTier, and policy-based routing to connect desktop clients to remote edge-router LANs.",
      "Implemented router claiming and activation workflows using serial numbers, activation keys, tenant ownership, and role-based access.",
      "Added Email OTP authentication, JWT-based authorization, database migrations with Alembic, provisioning state management, retry handling, and offline synchronization workflows."
    ],
    architecture: [
      "Desktop Client",
      "WireGuard Tunnel",
      "SetuLink Gateway",
      "Policy-Based Routing",
      "ZeroTier Overlay",
      "Edge Router",
      "Remote LAN"
    ]
  },
  {
    title: "Knee MRI Abnormality Detection",
    description: "A machine learning model designed to analyze and detect abnormalities in knee MRI scans.",
    tags: ["Machine Learning", "Deep Learning", "Python"],
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1000&auto=format&fit=crop",
    demoUrl: "#",
    sourceUrl: "https://github.com/Praharshhhhhhh/Knee-MRI-Abnormality-detection",
    features: [
      "Trained a deep learning model to classify and localize abnormalities in knee MRI scans.",
      "Preprocessed and augmented medical imaging datasets to improve model generalization.",
      "Evaluated model performance using precision, recall, and confusion matrices to ensure clinical viability."
    ],
    architecture: [
      "MRI Dataset",
      "Data Preprocessing",
      "CNN Architecture",
      "Model Training",
      "Abnormality Classification"
    ]
  }
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-32 relative z-10 w-full flex justify-center">
      <div className="w-full max-w-6xl px-6">
        <div className="mb-16 space-y-4">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white font-display">
            Selected <span className="text-blue-500">Works</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full" />
        </div>

        <CircularProjects projects={projects} autoplay={true} />
      </div>
    </section>
  );
}
