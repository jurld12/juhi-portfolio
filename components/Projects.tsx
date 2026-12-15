// Allows this component to use interactive browser features
"use client";

import { useState } from "react";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

const categories = [
  "All",
  "Software Engineering",
  "Machine Learning & Computer Vision",
  "Cybersecurity",
  "Networking & Distributed Systems",
  "Infrastructure & DevOps",
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <section id="projects" className="border-t border-white/10 px-6 py-28">
      <div className="mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mb-12 max-w-2xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-blue-400">
            Selected Work
          </p>

          <h2 className="font-heading text-4xl font-bold tracking-tight text-white md:text-5xl">
            Projects and
            <span className="text-gray-500"> experiments.</span>
          </h2>

          <p className="mt-6 leading-relaxed text-gray-400">
            A collection of engineering projects, practical experiments
            and technical explorations across different areas of computing.
          </p>
        </div>

        {/* Category filters */}
        <div className="mb-10 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
            //   Remembering which category the visitor selected
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                activeCategory === category
                  ? "border-blue-400 bg-blue-400/10 text-blue-300"
                  : "border-white/10 text-gray-400 hover:border-white/30 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Project cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
  <ProjectCard
    key={project.title}
    project={project}
    index={projects.indexOf(project)}
  />
))}
        </div>

        {/* Empty state */}
        {filteredProjects.length === 0 && (
          <p className="py-12 text-center text-gray-400">
            No projects in this category yet.
          </p>
        )}

      </div>
    </section>
  );
}