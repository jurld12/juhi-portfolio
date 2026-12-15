"use client";

import { motion } from "motion/react";
const skillCategories = [
  {
    title: "Programming & Software Development",
    description: "Building applications, APIs and software systems.",
    skills: ["Python", "JavaScript", "TypeScript", "React", "Next.js", "SQL", "Git"],
  },
  {
    title: "Cybersecurity",
    description: "Security analysis, investigation and system protection.",
    skills: ["Linux", "Kali Linux", "Wireshark", "Cryptography", "Network Security", "Digital Forensics"],
  },
  {
    title: "Machine Learning & Computer Vision",
    description: "Exploring intelligent systems and visual data processing.",
    skills: ["PyTorch", "OpenCV", "Scikit-learn", "NumPy", "Pandas"],
  },
  {
    title: "Infrastructure & Cloud",
    description: "Building, deploying and maintaining technical environments.",
    skills: ["Docker", "Kubernetes", "Proxmox", "Linux Administration", "Networking", "Ansible"],
  },
  {
    title: "Development Tools",
    description: "Tools for development, collaboration and deployment.",
    skills: ["VS Code", "GitHub", "Postman", "Bash", "PowerShell"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="border-t border-white/10 px-6 py-28">

      <div className="mx-auto max-w-7xl">

        <motion.div
          className="mb-16 max-w-2xl"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-blue-400">
            Technical Skills
          </p>

          <h2 className="font-heading text-4xl font-bold tracking-tight text-white md:text-5xl">
            Technologies and tools
            <span className="text-gray-500"> I work with.</span>
          </h2>

          <p className="mt-6 leading-relaxed text-gray-400">
            A growing collection of technologies and tools across
            software development, cybersecurity, machine learning
            and infrastructure.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: (index % 3) * 0.12,
                ease: "easeOut",
              }}
              className="rounded-xl border border-white/10 bg-white/[0.03] p-7 transition hover:border-blue-400/40"
            >

              <h3 className="text-lg font-semibold text-white">
                {category.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-gray-500">
                {category.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">

                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-gray-300"
                  >
                    {skill}
                  </span>
                ))}

              </div>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}