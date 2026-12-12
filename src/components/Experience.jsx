
import { BriefcaseBusiness, MapPin } from "lucide-react";

export const ExperienceSection = () => {
  const responsibilities = [
  "Collaborate with internal auditors and IT teams to gather audit checkpoint requirements, understand business rules and coordinate access to relevant data sources.",
  "Write and execute SQL queries across Oracle and Databricks to retrieve data from multiple banking systems, perform cross-source comparisons and identify audit exceptions.",
  "Develop reusable Python scripts to automate data processing, implement checkpoint-specific validation logic and generate period-wise Excel/CSV reports for auditor review.",
  "Coordinate with auditors and technology teams to validate requirements, resolve data-related issues and deliver outputs aligned with audit needs.",
];

  const technologies = [
    "SQL",
    "Oracle SQL Developer",
    "Databricks",
    "Trade Finance",
    "Data Reconciliation"
  ];

  return (
    <section id="experience" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">

        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Professional <span className="text-primary">Experience</span>
        </h2>

        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-16">
          My professional journey in digital transformation,
          data validation and banking technology.
        </p>

        <div className="relative border-l border-primary/30 ml-3 md:ml-6">

          <div className="relative pl-8 md:pl-12">

            <div className="absolute -left-[17px] top-1 w-8 h-8 rounded-full bg-background border border-primary/50 flex items-center justify-center">
              <BriefcaseBusiness className="text-primary" size={18} />
            </div>

            <div className="gradient-border bg-card/50 backdrop-blur-sm rounded-xl p-6 md:p-8 card-hover">

              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-5">

                <div>
                  <span className="text-xs uppercase tracking-wider text-primary font-semibold">
                    Full-time
                  </span>

                  <h3 className="text-xl md:text-2xl font-bold mt-2">
                    Management Associate
                  </h3>

                  <p className="text-muted-foreground mt-1">
                    IndusInd Bank
                  </p>

                  <p className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
                    <MapPin size={15} />
                    Mumbai, India
                  </p>
                </div>

                <span className="text-sm text-muted-foreground bg-secondary px-3 py-2 rounded-full w-fit">
                  2026 – Present
                </span>

              </div>

              <p className="text-muted-foreground leading-relaxed mb-6">
                Working on Digital Transformation initiatives focused
                on automating internal audit checkpoints and improving
                data-driven controls for Trade Finance operations.
              </p>

              <h4 className="font-semibold mb-4">
                Key Responsibilities
              </h4>

              <ul className="space-y-3 mb-6">
                {responsibilities.map((point, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-sm text-muted-foreground"
                  >
                    <span className="text-primary mt-1">▹</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-5 border-t border-border/50">
                <h4 className="text-sm font-semibold mb-3">
                  Tools & Domain
                </h4>

                <div className="flex flex-wrap gap-2">
                  {technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
