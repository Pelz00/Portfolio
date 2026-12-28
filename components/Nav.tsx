"use client";
import { useEffect, useState } from "react";
import { sections } from "@/lib/data";
import { CodeXml } from "lucide-react"

export default function Nav() {
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const onScroll = () => {
      let current: string = sections[0];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = id;
      }
      const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
      setActive(atEnd ? sections[sections.length - 1] : current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-20 animate-rise border-b border-line bg-paper/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-2 px-5 py-4">
        <a href="#home" className="font-display text-xl font-extrabold transition-transform hover:-rotate-3">
          <CodeXml />
        </a>
        <nav aria-label="Page sections" className="flex gap-5 overflow-x-auto">
          {sections.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
              className="relative pb-1 capitalize after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-blue after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current]:text-blue aria-[current]:after:scale-x-100"
            >
              {id}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
