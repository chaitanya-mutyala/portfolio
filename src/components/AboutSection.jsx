
import { Briefcase, Code, Database, Cpu, ExternalLink } from "lucide-react";

export const AboutSection = () => {
  const highlights = [
    {
      icon: <Briefcase className="text-primary" />,
      title: "Industry Experience",
      desc: "Working on digital transformation initiatives at IndusInd Bank, focusing on SQL-based validations, data reconciliation and automation of Trade Finance audit controls."
    },
    {
      icon: <Database className="text-primary" />,
      title: "Data & Backend Engineering",
      desc: "Experience working with Python, SQL, Oracle SQL Developer, Databricks, FastAPI and data-driven application development."
    },
    {
      icon: <Cpu className="text-primary" />,
      title: "IoT & Machine Learning",
      desc: "Built an end-to-end campus energy monitoring system integrating ESP32, Modbus, Firebase, FastAPI and machine learning-based load forecasting."
    }
  ];

  return (
    <section id="about" className="py-24 px-4 relative overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">
          About <span className="text-primary text-glow">Me</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-2xl font-bold">
              Building solutions through code, data and engineering.
            </h3>

            <p className="text-muted-foreground leading-relaxed text-lg">
              I'm a B.Tech graduate in Electrical and Electronics Engineering
              from NIT Andhra Pradesh, currently working as a Management
              Associate in Digital Transformation at IndusInd Bank.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              My work involves SQL-based data validation, reconciliation,
              exception analysis and improving operational controls for
              Trade Finance processes. Alongside my professional work,
              I enjoy developing software applications and exploring
              data engineering, backend development and machine learning.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              I have also solved 1,100+ algorithmic problems, which has
              helped me develop a structured approach to problem-solving
              and writing efficient code.
            </p>

            <div className="flex flex-wrap gap-4 pt-6">
              <a href="#contact" className="cosmic-button">
                Get In Touch
              </a>

              <a
                href={import.meta.env.VITE_DRIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-2 rounded-full border border-primary/50 text-primary hover:bg-primary/10 transition-all"
              >
                Resume <ExternalLink size={16} />
              </a>

              <a
                href="https://leetcode.com/u/chaitu_mutyala/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-2 rounded-full border border-primary/50 text-primary hover:bg-primary/10 transition-all"
              >
                <Code size={16} /> LeetCode
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            {highlights.map((card, i) => (
              <div
                key={i}
                className="gradient-border p-5 bg-card/50 backdrop-blur-sm card-hover"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-primary/10">
                    {card.icon}
                  </div>

                  <div>
                    <h4 className="font-bold">{card.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      {card.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
