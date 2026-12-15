const experiences = [
  {
    type: "Education",
    title: "Master of Cybersecurity",
    organisation: "Monash University",
    period: "2026 – Expected July 2028",
    description:
      "Postgraduate study exploring cybersecurity, information security, cryptography and the protection of digital systems.",
  },
  {
    type: "Education",
    title: "Bachelor of Science in Computer Science",
    organisation: "Heriot-Watt University Dubai",
    period: "September 2023 – July 2026",
    description:
      "Undergraduate study covering computer science fundamentals, software development, computing systems and technical problem-solving.",
  },
  {
    type: "Experience",
    title: "Technical Writing Intern",
    organisation: "JetFX Trading",
    period: "August 2025",
    description:
      "Developed technical writing experience by communicating technical information clearly and producing written content.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-white/10 px-6 py-28"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mb-16 max-w-2xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-blue-400">
            Background
          </p>

          <h2 className="font-heading text-4xl font-bold tracking-tight text-white md:text-5xl">
            Experience and
            <span className="text-gray-500"> education.</span>
          </h2>

          <p className="mt-6 leading-relaxed text-gray-400">
            My academic background and professional experiences
            have helped shape my interests across technology and engineering.
          </p>
        </div>

        <div className="relative ml-3 border-l border-white/10">

          {experiences.map((item, index) => (
            <div key={index} className="relative pb-12 pl-10 last:pb-0">

              {/* Timeline marker */}
              <div className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-blue-400 ring-4 ring-[#111318]" />

              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-7 transition hover:border-blue-400/30">

                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-medium uppercase tracking-wider text-blue-400">
                    {item.type}
                  </span>

                  <span className="text-sm text-gray-500">
                    {item.period}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-white">
                  {item.title}
                </h3>

                <p className="mt-1 text-sm text-gray-400">
                  {item.organisation}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-gray-400">
                  {item.description}
                </p>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}