
import { ArrowDown } from "lucide-react";

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4"
    >
      <div className="container max-w-4xl mx-auto text-center z-10">
        <div className="space-y-6">
          <p className="text-primary font-medium tracking-widest uppercase text-sm opacity-0 animate-fade-in">
            Management Associate · Digital Transformation
          </p>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            <span className="opacity-0 animate-fade-in">Hi, I'm </span>
            <span className="text-primary opacity-0 animate-fade-in-delay-1">
              Chaitanya
            </span>
            <span className="text-gradient ml-2 opacity-0 animate-fade-in-delay-2">
              Mutyala
            </span>
          </h1>

          <h2 className="text-xl md:text-2xl font-semibold opacity-0 animate-fade-in-delay-2">
            Software Engineer | Data & Technology Enthusiast
          </h2>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto opacity-0 animate-fade-in-delay-3">
            NIT Andhra Pradesh graduate working at the intersection of
            software engineering, data and automation. I enjoy solving
            challenging problems and building practical applications
            using Python, SQL, React and machine learning.
          </p>

          <div className="pt-4 opacity-0 animate-fade-in-delay-4 flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#projects" className="cosmic-button">
              Explore My Projects
            </a>

            <a
              href="https://leetcode.com/u/chaitu_mutyala/"
              target="_blank"
              rel="noopener noreferrer"
              className="cosmic-button"
            >
              LeetCode Profile
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce">
        <span className="text-sm text-muted-foreground mb-2">
          Scroll to explore
        </span>
        <ArrowDown className="h-5 w-5 text-primary" />
      </div>
    </section>
  );
};
