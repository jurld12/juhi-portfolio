export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-gray-500 md:flex-row">

        <p>
          © 2027 Juhi Malhotra. All rights reserved.
        </p>

        <p>
          Designed and developed by Juhi Malhotra.
        </p>

        <a
          href="#top"
          className="transition hover:text-white"
        >
          Back to top ↑
        </a>

      </div>
    </footer>
  );
}