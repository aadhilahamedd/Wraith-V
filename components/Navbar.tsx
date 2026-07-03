"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/music", label: "MUSIC" },
  { href: "/#signup", label: "SIGN UP" },
  { href: "/merch", label: "MERCH" },
  { href: "/contact", label: "CONTACT" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const link of navLinks) {
        if (!link.href.includes('#')) continue;
        
        const hash = link.href.substring(link.href.indexOf('#'));
        const el = document.querySelector(hash);
        if (el) {
          const top = (el as HTMLElement).offsetTop;
          const height = (el as HTMLElement).offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.href);
            return;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className="fixed left-0 top-0 h-[100dvh] w-12 md:w-16 bg-transparent z-50 flex flex-col justify-between items-center py-4 select-none"
      style={{ backgroundColor: "transparent", backgroundImage: "none", boxShadow: "none" }}
    >
      {/* Top Links */}
      <div className="flex flex-col items-center gap-4 md:gap-5 mt-2">
        {navLinks.map((link) => {
          const isActive =
            pathname === link.href ||
            (link.href.startsWith("/#") && activeSection === link.href);

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`hover:text-white transition-colors duration-300 text-[10px] md:text-xs tracking-[0.25em] uppercase select-none font-normal rotate-180 ${
                isActive ? "text-[#e4c3a8]" : "text-white/50"
              }`}
              style={{ writingMode: "vertical-rl" }}
            >
              {link.label}
            </Link>
          );
        })}
      </div>

      {/* Bottom Brand & Logo */}
      <div className="flex flex-col items-center gap-4 mb-2">
        {/* Minimalist Soundwave Logo */}
        <div className="flex items-center space-x-[3px] opacity-85 hover:opacity-100 transition-opacity duration-300 cursor-pointer">
          <span className="w-[3px] h-5 bg-white/40 block rounded-full"></span>
          <span className="w-[3px] h-7 bg-[#e4c3a8] block rounded-full"></span>
          <span className="w-[3px] h-5 bg-white/40 block rounded-full"></span>
        </div>
        <Link
          href="/"
          className="text-[10px] md:text-xs font-normal tracking-[0.25em] uppercase text-white hover:text-[#e4c3a8] transition-colors rotate-180"
          style={{ writingMode: "vertical-rl" }}
        >
          WRAITH V
        </Link>
      </div>
    </nav>
  );
}
