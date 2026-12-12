
import { useState } from "react";
import { cn } from "@/lib/utils";

const skills = [
  // Programming
  { name: "C++", category: "programming" },
  { name: "Python", category: "programming" },
  { name: "JavaScript", category: "programming" },

  // Data
  { name: "SQL", category: "data" },
  { name: "Oracle SQL", category: "data" },
  { name: "Databricks", category: "data" },
  { name: "Machine Learning", category: "data" },

  // Development
  { name: "ReactJS", category: "development" },
  { name: "FastAPI", category: "development" },
  { name: "Tailwind CSS", category: "development" },
  { name: "Appwrite", category: "development" },

  // Systems & Tools
  { name: "Firebase", category: "systems" },
  { name: "ESP32 / IoT", category: "systems" },
  { name: "Git / GitHub", category: "systems" },
];

const categories = [
  { label: "All", value: "all" },
  { label: "Programming", value: "programming" },
  { label: "Data & ML", value: "data" },
  { label: "Development", value: "development" },
  { label: "Systems & Tools", value: "systems" },
];

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSkills = skills.filter(
    (skill) =>
      activeCategory === "all" ||
      skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Technical <span className="text-primary">Skills</span>
        </h2>

        <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
          Technologies and tools I have worked with across
          professional responsibilities and personal projects.
        </p>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.value}
              onClick={() => setActiveCategory(category.value)}
              className={cn(
                "px-5 py-2 rounded-full transition-all text-sm",
                activeCategory === category.value
                  ? "bg-primary text-primary-foreground"
                  : "bg-background border border-border text-muted-foreground hover:border-primary"
              )}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="bg-card p-5 rounded-xl border border-border text-center card-hover transition-all"
            >
              <span className="font-semibold">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
