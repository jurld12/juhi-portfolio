"use client";

import Link from "next/link";
import { useState } from "react";

const navigation = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#111318]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* Logo */}
        <Link
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="font-heading text-lg font-bold tracking-tight text-white"
        >
          Juhi Malhotra<span className="text-blue-400">.</span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm text-gray-400 transition hover:text-white"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white transition hover:bg-white/5 md:hidden"
        >
          <span className="text-xl">
            {menuOpen ? "✕" : "☰"}
          </span>
        </button>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <div className="border-t border-white/10 bg-[#111318] px-6 py-5 md:hidden">
          <div className="flex flex-col gap-5">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm text-gray-300 transition hover:text-blue-400"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

// // Handling internal navigation
// import Link from "next/link";

// const navigation = [
//   { name: "About", href: "#about" },
//   { name: "Projects", href: "#projects" },
//   { name: "Skills", href: "#skills" },
//   { name: "Experience", href: "#experience" },
//   { name: "Contact", href: "#contact" },
// ];

// // React component Navbar
// export default function Navbar() {
//   return (
//     // Tailwind CSS styling, fixed top-0 keeps navigation at the top of the screen
//     <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#111318]/90 backdrop-blur-md">
//       <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

//         <Link
//           href="/"
//           className="text-xl font-semibold tracking-tight text-white"
//         >
//           Juhi Malhotra<span className="text-blue-400">.</span>
//         </Link>

//         <div className="hidden items-center gap-8 md:flex">
//           {/* Looping through navigation items */}
//           {navigation.map((item) => (
//             <Link
//             // React can identify individual elements
//               key={item.name}
//               href={item.href}
//               className="text-sm text-gray-400 transition hover:text-white"
//             >
//               {item.name}
//             </Link>
//           ))}
//         </div>

//         <a
//           href="mailto:malhotrajuhi45@gmail.com"
//           className="rounded-lg border border-blue-400/40 px-4 py-2 text-sm text-blue-300 transition hover:bg-blue-400/10"
//         >
//           Get in touch
//         </a>

//       </div>
//     </nav>
//   );
// }