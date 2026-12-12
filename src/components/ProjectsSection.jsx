
import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Smart Campus Energy Monitoring & Load Forecasting",
    featured: true,
    description:
      "An IoT-based energy monitoring system developed as a case study at NIT Andhra Pradesh. Integrates Selec smart energy meters, ESP32 and Modbus RTU with Firebase for real-time data collection. Includes a React dashboard and a Random Forest model served through FastAPI for short-term load forecasting.",
    image: "/projects/project1.png",
    tags: ["ESP32", "Modbus RTU", "Firebase", "FastAPI", "React", "Random Forest"],
    demoUrl: "https://energy-meter-realtime-visualization.vercel.app/",
    githubUrl:
      "https://github.com/chaitanya-mutyala/energy-meter-realtime-visualization",
  },

  {
    id: 2,
    title: "SplitCalsi",
    description:
      "A full-stack expense-sharing application inspired by Splitwise. Supports group-based expense tracking, balance calculations and expense management, using Supabase and PostgreSQL with Row Level Security for data access control.",
    image: "/projects/project2.png",
    tags: ["React", "JavaScript", "Supabase", "PostgreSQL", "RLS"],
    demoUrl: "https://splitcalsi.vercel.app",
    githubUrl: "https://github.com/chaitanya-mutyala/splitcalsi",
  },

  {
    id: 3,
    title: "PassTheTorch",
    description:
      "A student community platform for sharing placement and GATE preparation experiences. Includes structured student stories, content discovery and an AI-powered chatbot to help aspirants explore preparation-related information.",
    image: "/projects/project5.png",
    tags: ["React", "Appwrite", "Redux", "Tailwind CSS", "Gemini API"],
    demoUrl: "https://pass-the-torch.vercel.app/",
    githubUrl: "https://github.com/chaitanya-mutyala/PassTheTorch",
  },

  {
    id: 4,
    title: "Battery SoH & RUL Prediction",
    description:
      "A machine learning project focused on estimating Battery State of Health (SoH) and Remaining Useful Life (RUL) using NASA battery degradation data. Explores neural network and sequence-based approaches for battery performance analysis and degradation prediction.",
    image: "/projects/project4.png",
    tags: ["Python", "MLP", "LSTM", "Transformer", "Time Series"],
    demoUrl: null,
    githubUrl:
      "https://github.com/chaitanya-mutyala/EE363/tree/main/25/08_209/code",
  },

  {
    id: 5,
    title: "Mini RAG Chatbot",
    description:
      "A document-based question-answering application using Retrieval-Augmented Generation. Uses Sentence Transformers for text embeddings, FAISS for vector similarity search and OpenRouter-hosted language models to generate responses based on retrieved document content.",
    image: "/projects/project3.png",
    tags: ["Python", "RAG", "FAISS", "MiniLM", "LLM"],
    demoUrl: "https://rag-chatbot-chai.streamlit.app/",
    githubUrl: "https://github.com/chaitanya-mutyala/rag",
  },

  {
    id: 6,
    title: "Ambati Vari Tea Podi",
    description:
      "An e-commerce web application for tea powder products, featuring product browsing, Firebase authentication, guest checkout, order management and an admin dashboard for managing products and inventory.",
    image: "/projects/project6.png",
    tags: ["React", "Firebase", "Authentication", "E-Commerce", "Tailwind CSS"],
    demoUrl: "https://tea-powder-eight.vercel.app/",
    githubUrl: "https://github.com/chaitanya-mutyala/tea-powder",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-6xl">

        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-3xl mx-auto">
          A selection of projects I've built across software development,
          data engineering, IoT and machine learning, combining practical
          problem-solving with hands-on implementation.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-card rounded-xl overflow-hidden border border-border/50 shadow-sm hover:shadow-lg hover:border-primary/40 transition-all duration-300 flex flex-col"
            >
              {/* Project Image */}
              <div className="h-52 overflow-hidden bg-secondary">
                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Project Details */}
              <div className="p-6 flex flex-col flex-grow">

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                <p className="text-muted-foreground text-sm leading-relaxed flex-grow">
                  {project.description}
                </p>

                {/* Project Links */}
                <div className="flex items-center gap-5 mt-6 pt-4 border-t border-border/50">

                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} live demo`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/70 transition-colors"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  )}

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} source code`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
                  >
                    <Github size={17} />
                    Source Code
                  </a>

                </div>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="text-center mt-14">
          <a
            href="https://github.com/chaitanya-mutyala"
            target="_blank"
            rel="noopener noreferrer"
            className="cosmic-button inline-flex items-center gap-2"
          >
            Explore More on GitHub
            <ArrowRight size={16} />
          </a>
        </div>

      </div>
    </section>
  );
};
