"use client";

import { useCallback, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Frequency } from "@/components/sections/Frequency";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { Stack } from "@/components/sections/Stack";
import { Work } from "@/components/sections/Work";
import { Loader } from "@/components/ui/Loader";
import { OWNER } from "@/lib/projects";

export default function Home() {
  const [loaderDone, setLoaderDone] = useState(false);

  const handleLoaderComplete = useCallback((): void => {
    setLoaderDone(true);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">{!loaderDone && <Loader onComplete={handleLoaderComplete} />}</AnimatePresence>
      <main>
        <Hero />
        <div className="divider" />
        <Manifesto />
        <div className="divider" />
        <Work />
        <div className="divider" />
        <Stack />
        <div className="divider" />
        <Frequency />
        <div className="divider" />
        <About />
        <div className="divider" />
        <Contact />
        <footer className="flex flex-col gap-3 border-t border-s2 bg-void px-6 py-6 font-mono text-[10px] uppercase tracking-widest text-t2 md:flex-row md:items-center md:justify-between md:px-10">
          <span>(c) 2026 {OWNER.name} - Built with Next.js, R3F, and GSAP</span>
          <span className="font-display text-sm font-bold tracking-widest text-t1">{OWNER.initials}</span>
          <span>Lighthouse target 90+ - reduced-motion aware</span>
        </footer>
      </main>
    </>
  );
}
