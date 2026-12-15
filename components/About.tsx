"use client";

import { motion } from "motion/react";
export default function About() {
  return (
    // id and href must match using { name: "About", href: "#about" }
    <section id="about" className="border-t border-white/10 px-6 py-28">
        {/* Divides the section into two columns on medium screens and larger
        Column 1 contants heading
        Column 2 contains my biography
        Smaller screens = columns stack vertically */}
      <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-2">

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-blue-400">
            About Me
          </p>

          <h2 className="font-heading text-4xl font-bold tracking-tight text-white md:text-5xl">
            Curious about technology.
            <span className="text-gray-500"> Driven by building.</span>
          </h2>
        </motion.div>

        <motion.div
          className="space-y-6 text-lg leading-relaxed text-gray-400"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
        >

          <p>
            I'm a Computer Science graduate currently pursuing postgraduate
            studies in Cybersecurity at Monash University.
          </p>

          <p>
            My interests span software engineering, cybersecurity,
            computer vision, machine learning, networking and distributed
            systems. I enjoy exploring how technologies work beneath
            the surface and understanding how individual components
            come together to form larger systems.
          </p>

          <p>
            I'm particularly interested in building practical applications,
            experimenting with infrastructure and developing solutions
            that combine technical problem-solving with real-world
            applications.
          </p>

          <p>
            This portfolio documents my projects, experiments and
            continued learning across different areas of computing.
          </p>

        </motion.div>

      </div>
    </section>
  );
}