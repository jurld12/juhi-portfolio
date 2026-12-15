const contactLinks = [
  {
    name: "GitHub",
    description: "Explore my projects and code.",
    url: "https://github.com/jurld12",
  },
  {
    name: "LinkedIn",
    description: "Connect with me professionally.",
    url: "https://www.linkedin.com/in/juhi-malhotra-47b034360/",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-white/10 px-6 py-28"
    >
      <div className="mx-auto max-w-7xl">

        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-blue-400">
            Get in Touch
          </p>

          <h2 className="font-heading text-4xl font-bold tracking-tight text-white md:text-6xl">
            Let's build
            <span className="text-gray-500"> something together.</span>
          </h2>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-gray-400">
            I'm always interested in exploring new technologies,
            working on interesting projects and connecting with
            people across the technology community.
          </p>

          <a
            href="mailto:malhotrajuhi45@gmail.com"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-blue-500 px-7 py-4 text-sm font-semibold text-white transition hover:bg-blue-400"
          >
            Get in touch
            <span>↗</span>
          </a>
        </div>

        <div className="mt-20 grid gap-5 md:grid-cols-2">
          {contactLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/10 bg-white/[0.03] p-7 transition hover:border-blue-400/40 hover:bg-white/[0.05]"
            >
              <h3 className="text-xl font-semibold text-white">
                {link.name} ↗
              </h3>

              <p className="mt-2 text-sm text-gray-400">
                {link.description}
              </p>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}