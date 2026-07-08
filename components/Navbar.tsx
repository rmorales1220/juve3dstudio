"use client";

import { useEffect, useState } from "react";
import Container from "./ui/Container";
import { navItems, site } from "@/lib/site";
import { InstagramIcon } from "./icons";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-ink-line bg-ink/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <Container>
        <nav className="flex h-16 items-center justify-between lg:h-20">
          <a
            href="#top"
            className="font-serif text-lg tracking-tight text-bone transition-colors hover:text-terracotta-soft"
          >
            juve<span className="text-terracotta">3d</span>studio
          </a>

          <ul className="hidden items-center gap-9 lg:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm text-bone-soft transition-colors hover:text-bone"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-4 lg:flex">
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-bone-soft transition-colors hover:text-terracotta-soft"
            >
              <InstagramIcon className="h-5 w-5" />
            </a>
            <a
              href="#contacto"
              className="rounded-full border border-ink-line px-5 py-2 text-sm text-bone transition-colors hover:border-terracotta hover:text-terracotta-soft"
            >
              Contacto
            </a>
          </div>

          <button
            type="button"
            aria-label="Abrir menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex flex-col gap-1.5 p-2 lg:hidden"
          >
            <span
              className={`block h-px w-6 bg-bone transition-transform duration-300 ${
                open ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-px w-6 bg-bone transition-opacity duration-300 ${
                open ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`block h-px w-6 bg-bone transition-transform duration-300 ${
                open ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </button>
        </nav>
      </Container>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-t border-ink-line bg-ink/95 backdrop-blur-md transition-[max-height] duration-500 lg:hidden ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <Container>
          <ul className="flex flex-col gap-1 py-4">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-base text-bone-soft transition-colors hover:text-terracotta-soft"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 py-3 text-base text-bone-soft transition-colors hover:text-terracotta-soft"
              >
                <InstagramIcon className="h-5 w-5" /> {site.instagram.handle}
              </a>
            </li>
          </ul>
        </Container>
      </div>
    </header>
  );
}
