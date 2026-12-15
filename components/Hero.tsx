"use client";

import { motion } from "motion/react";
import Link from "next/link";

const disciplines = [
  "Software Engineering",
  "Machine Learning",
  "Computer Vision",
  "Cybersecurity",
  "Networking",
  "Infrastructure",
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-32"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute right-0 top-20 h-[500px] w-[500px] rounded-full bg-blue-500/[0.07] blur-[130px]" />

      <div className="relative mx-auto grid w-full max-w-7xl gap-16 lg:grid-cols-[1.4fr_0.8fr] lg:items-center">

        {/* Introduction */}
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
>
          <div className="mb-8 flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-blue-400" />
            <p className="text-sm font-medium uppercase tracking-[0.25em] text-gray-400">
              Computer Science · Engineering · Technology
            </p>
          </div>

          <h1 className="font-heading text-6xl font-bold leading-[1.05] tracking-tight text-white sm:text-7xl lg:text-8xl">
            Juhi
            <br />
            <span className="text-blue-400">Malhotra.</span>
          </h1>

          <h2 className="mt-8 max-w-2xl text-xl font-medium leading-relaxed text-gray-200 sm:text-2xl">
            Building, exploring and understanding technology.
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-gray-400">
            I'm a Computer Science graduate pursuing postgraduate
            studies in Cybersecurity. My interests span software
            engineering, machine learning, computer vision,
            cybersecurity and infrastructure.
          </p>

          <p className="mt-4 max-w-xl text-base leading-8 text-gray-400">
            I enjoy understanding how complex systems work,
            experimenting with new technologies and building
            practical solutions to real-world problems.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="#projects"
              className="rounded-full bg-blue-500 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-400"
            >
              Explore my work →
            </Link>

            <a
              href="https://github.com/YOUR_USERNAME"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white/40 hover:bg-white/5"
            >
              GitHub ↗
            </a>
          </div>
        </motion.div>

        {/* Technical disciplines panel */}
        <motion.div
          className="relative"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
        >
          <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-8 backdrop-blur-sm sm:p-10">

            <div className="mb-8 flex items-center justify-between">
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-gray-400">
                Areas of exploration
              </p>

              <span className="font-mono text-xs text-blue-400">
                01 — 06
              </span>
            </div>

            <div className="space-y-0">
              {disciplines.map((discipline, index) => (
                <motion.div
                  key={discipline}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.6 + index * 0.1,
                    ease: "easeOut",
                  }}
                  className="group flex items-center justify-between border-t border-white/10 py-5 transition hover:pl-2"
                >
                  <div className="flex items-center gap-5">
                    <span className="font-mono text-xs text-gray-600">
                      0{index + 1}
                    </span>

                    <span className="text-base font-medium text-gray-300 transition group-hover:text-white">
                      {discipline}
                    </span>
                  </div>

                  <span className="text-gray-600 transition group-hover:translate-x-1 group-hover:text-blue-400">
                    →
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="font-mono text-xs leading-relaxed text-gray-500">
                Continuously learning.
                <br />
                Building through experimentation.
              </p>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

// import Link from "next/link";

// export default function Hero() {
//   return (
//     // Defining a section of the webpage, min-h-screen makes the section the height of the screen
//     <section className="flex min-h-screen items-center px-6 pt-24">
//         {/* max-w-7xl restricts the maximum content width */}
//       <div className="mx-auto w-full max-w-7xl">

//         <p className="mb-6 text-sm font-medium uppercase tracking-[0.3em] text-blue-400">
//           Computer Science · Engineering · Technology
//         </p>
//         {/* md: text-7xl changes heading size on medium-sized screens and larger */}
//         {/* text-5xl is for smaller screens and 7xl for medium screens and larger (Responsive design) */}
//         <h1 className="font-heading max-w-4xl text-5xl font-bold leading-tight tracking-tight text-white md:text-7xl">
//           Building, exploring and understanding
//           <span className="text-blue-400"> technology.</span>
//         </h1>

//         <p className="mt-8 max-w-2xl text-lg leading-relaxed text-gray-400">
//           I'm Juhi Malhotra, a computer science graduate and cybersecurity
//           postgraduate student interested in software engineering, machine
//           learning, computer vision, cybersecurity and infrastructure.
//           I enjoy understanding how systems work, building practical
//           solutions and exploring technology from the ground up.
//         </p>
//         {/* flex flex-wrap arranges elements and allows them to wrap */}
//         <div className="mt-10 flex flex-wrap gap-4">

//           <Link
//         //   Link provides internal navigation
//             href="#projects"
//             // Changes background when someone hovers over a button
//             className="rounded-lg bg-blue-500 px-6 py-3 font-medium text-white transition hover:bg-blue-600"
//           >
//             Explore my projects →
//           </Link>

//           <a
//             href="https://github.com/jurld12"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="rounded-lg border border-white/20 px-6 py-3 font-medium text-white transition hover:bg-white/10"
//           >
//             GitHub ↗
//           </a>

//         </div>

//         <div className="mt-20 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-8 text-sm text-gray-500">
//           <span>Software Development</span>
//           <span>Machine Learning</span>
//           <span>Computer Vision</span>
//           <span>Cybersecurity</span>
//           <span>Infrastructure</span>
//         </div>

//       </div>
//     </section>
//   );
// }