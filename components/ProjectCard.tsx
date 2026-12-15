import { motion } from "motion/react";
import type { Project } from "@/data/projects";
import Link from "next/link";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export default function ProjectCard({
  project,
  index,
}: ProjectCardProps) {
  const statusStyles = {
    Planned: "border-yellow-400/20 bg-yellow-400/5 text-yellow-400",
    "In Progress": "border-blue-400/20 bg-blue-400/5 text-blue-400",
    Completed: "border-green-400/20 bg-green-400/5 text-green-400",
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.6,
        delay: (index % 3) * 0.12,
        ease: "easeOut",
      }}
      className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.025] p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-white/[0.045]"
    >

      {/* Project number and status */}
      <div className="flex items-center justify-between">
        <span className="font-mono text-sm text-gray-600">
          PROJECT / {String(index + 1).padStart(2, "0")}
        </span>

        <span
          className={`rounded-full border px-3 py-1 text-xs ${statusStyles[project.status]}`}
        >
          {project.status}
        </span>
      </div>

      {/* Category */}
      <p className="mt-8 text-xs font-medium uppercase tracking-[0.18em] text-blue-400">
        {project.category}
      </p>

      {/* Title */}
      <Link
  href={`/projects/${project.slug}`}
  className="mt-3 inline-block"
>
  <h3 className="font-heading text-2xl font-semibold text-white transition group-hover:text-blue-300">
    {project.title}
    <span className="ml-2 text-blue-400">↗</span>
  </h3>
</Link>

      {/* Description */}
      <p className="mt-4 flex-grow text-sm leading-7 text-gray-400">
        {project.description}
      </p>

      {/* Technologies */}
      <div className="mt-7 flex flex-wrap gap-2">
        {project.technologies.map((technology) => (
          <span
            key={technology}
            className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-gray-400"
          >
            {technology}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="mt-8 flex items-center gap-5 border-t border-white/10 pt-5">
        {project.github ? (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-white transition hover:text-blue-400"
          >
            View repository ↗
          </a>
        ) : (
          <span className="text-sm text-gray-600">
            Repository coming soon
          </span>
        )}

        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-blue-400 transition hover:text-blue-300"
          >
            Live demo ↗
          </a>
        )}
      </div>

    </motion.article>
  );
}

// import type { Project } from "@/data/projects";

// // Defines information the component expects to receive
// type ProjectCardProps = {
//   project: Project;
// };

// // Receiving that information
// // or example, when we eventually display LabTrack, the component receives the LabTrack object and fills in the title, description, technologies and links.

// // This means we can reuse the same component for 20 or 50 projects without rewriting the card.
// export default function ProjectCard({ project }: ProjectCardProps) {
//   return (
//     <article className="group flex h-full flex-col rounded-xl border border-white/10 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-white/[0.05]">

//       <div className="flex items-center justify-between gap-3">

//         <span className="text-xs font-medium uppercase tracking-wider text-blue-400">
//           {project.category}
//         </span>

//         <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400">
//           {project.status}
//         </span>

//       </div>

//       <h3 className="mt-6 text-2xl font-semibold text-white transition group-hover:text-blue-300">
//         {project.title}
//       </h3>

//       <p className="mt-4 flex-grow text-sm leading-relaxed text-gray-400">
//         {project.description}
//       </p>

//       <div className="mt-6 flex flex-wrap gap-2">

//         {project.technologies.map((technology) => (
//           <span
//             key={technology}
//             className="rounded-md bg-white/[0.06] px-3 py-1.5 text-xs text-gray-300"
//           >
//             {technology}
//           </span>
//         ))}

//       </div>

//       <div className="mt-8 flex items-center gap-5 border-t border-white/10 pt-5">

//         <a
//           href={project.github}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="text-sm font-medium text-white transition hover:text-blue-400"
//         >
//           GitHub ↗
//         </a>

//         {project.demo && (
//           <a
//             href={project.demo}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="text-sm font-medium text-blue-400 transition hover:text-blue-300"
//           >
//             Live Demo ↗
//           </a>
//         )}

//       </div>

//     </article>
//   );
// }