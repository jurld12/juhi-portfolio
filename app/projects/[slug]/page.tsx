import Link from "next/link";
import { notFound } from "next/navigation";
// For error 404 if someone visits a project that doesn't exist
import { projects } from "@/data/projects";
import { Suspense } from "react";

type ProjectPageProps = {
  params: Promise<{
    // retrieves the slug from the URL
    slug: string;
  }>;
};

export function generateStaticParams() {
    // Tells next.js which project URLs to generate
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default function ProjectPage({ params }: ProjectPageProps) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#111318] px-6 py-32 text-center text-gray-400">
          Loading project...
        </main>
      }
    >
      <ProjectContent params={params} />
    </Suspense>
  );
}

async function ProjectContent({ params }: ProjectPageProps) {
  const { slug } = await params;
  
  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#111318] px-6 py-16">

      <div className="mx-auto max-w-5xl">

        {/* Back navigation */}
        <Link
          href="/#projects"
          className="text-sm text-gray-400 transition hover:text-blue-400"
        >
          ← Back to projects
        </Link>

        {/* Project heading */}
        <div className="mt-20">

          <p className="font-mono text-sm uppercase tracking-widest text-blue-400">
            {project.category}
          </p>

          <h1 className="mt-5 font-heading text-5xl font-bold text-white md:text-7xl">
            {project.title}
            <span className="text-blue-400">.</span>
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-gray-400">
            {project.description}
          </p>

          <div className="mt-8">
            <span className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300">
              {project.status}
            </span>
          </div>

        </div>

        {/* Technologies */}
        <section className="mt-20 border-t border-white/10 pt-10">

          <h2 className="font-heading text-2xl font-semibold text-white">
            Technologies
          </h2>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-sm text-gray-300"
              >
                {technology}
              </span>
            ))}
          </div>

        </section>

        {/* Project information */}
        {/* Project details */}
<section className="mt-20 border-t border-white/10 pt-10">

  <div className="mb-12">
    <p className="mb-3 font-mono text-xs uppercase tracking-widest text-blue-400">
      Project documentation
    </p>

    <h2 className="font-heading text-3xl font-semibold text-white">
      Understanding the project.
    </h2>
  </div>

  <div className="space-y-12">

    {/* Overview */}
    <div>
      <h3 className="text-xl font-semibold text-white">
        01. Overview
      </h3>
      <p className="mt-4 max-w-3xl leading-8 text-gray-400">
        {project.details.overview}
      </p>
    </div>

    {/* Problem */}
    <div>
      <h3 className="text-xl font-semibold text-white">
        02. Problem
      </h3>
      <p className="mt-4 max-w-3xl leading-8 text-gray-400">
        {project.details.problem}
      </p>
    </div>

    {/* Objectives */}
    <div>
      <h3 className="text-xl font-semibold text-white">
        03. Objectives
      </h3>

      <ul className="mt-4 space-y-3">
        {project.details.objectives.map((objective) => (
          <li
            key={objective}
            className="flex gap-3 text-gray-400"
          >
            <span className="text-blue-400">→</span>
            {objective}
          </li>
        ))}
      </ul>
    </div>

    {/* Architecture */}
    <div>
      <h3 className="text-xl font-semibold text-white">
        04. Architecture
      </h3>
      <p className="mt-4 max-w-3xl leading-8 text-gray-400">
        {project.details.architecture}
      </p>
      {project.slug === "labtrack" && (
  <div className="mt-10 overflow-hidden rounded-xl border border-white/10 bg-white/[0.025] p-6">

    <p className="mb-5 font-mono text-xs uppercase tracking-widest text-gray-500">
      System architecture
    </p>

    <div className="grid gap-4 text-center sm:grid-cols-2">

      <div className="rounded-lg border border-blue-400/30 bg-blue-400/5 p-5">
        <p className="text-sm font-semibold text-blue-300">
          Next.js Frontend
        </p>
        <p className="mt-2 text-xs text-gray-500">
          User interface
        </p>
      </div>

      <div className="rounded-lg border border-blue-400/30 bg-blue-400/5 p-5">
        <p className="text-sm font-semibold text-blue-300">
          FastAPI Backend
        </p>
        <p className="mt-2 text-xs text-gray-500">
          API and business logic
        </p>
      </div>

      <div className="rounded-lg border border-white/10 bg-white/[0.03] p-5 sm:col-span-2">
        <p className="text-sm font-semibold text-white">
          PostgreSQL Database
        </p>
        <p className="mt-2 text-xs text-gray-500">
          Equipment · Reservations · Maintenance
        </p>
      </div>

    </div>

  </div>
)}
    </div>

    {/* Challenges */}
    <div>
      <h3 className="text-xl font-semibold text-white">
        05. Challenges and technical decisions
      </h3>
      <p className="mt-4 max-w-3xl leading-8 text-gray-400">
        {project.details.challenges}
      </p>
    </div>

    {/* Results */}
    <div>
      <h3 className="text-xl font-semibold text-white">
        06. Results
      </h3>
      <p className="mt-4 max-w-3xl leading-8 text-gray-400">
        {project.details.results}
      </p>
    </div>

  </div>
</section>

        {/* Repository */}
        {project.github && (
          <section className="mt-20 border-t border-white/10 pt-10">

            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full bg-blue-500 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-400"
            >
              View GitHub repository ↗
            </a>

          </section>
        )}

        {/* Return navigation */}
        <div className="mt-20 border-t border-white/10 pt-8">
          <Link
            href="/#projects"
            className="text-sm text-gray-400 transition hover:text-white"
          >
            ← Return to all projects
          </Link>
        </div>

      </div>

    </main>
  );
}