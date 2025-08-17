"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

export function Hero() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref });
  const y = useTransform(scrollYProgress, [0, 1], [0, 40]);

  return (
    <section
      id="accueil"
      ref={ref}
      className="relative overflow-hidden pt-32"
      aria-labelledby="hero-title"
    >
      {/* Background image with gradient overlay */}
      <div aria-hidden className="absolute inset-0">
        <Image
          src="/hero-farmer.jpg"
          alt="Agriculteur africain présentant ses récoltes"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(34,197,94,0.25)_0%,transparent_60%)]" />
      </div>
      <div className="relative mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="space-y-6">
          <h1 id="hero-title" className="text-4xl md:text-6xl font-bold tracking-tight text-white">
            Les récoltes locales, livrées directement chez vous
          </h1>
          <p className="text-zinc-300 text-lg max-w-xl">
            Commandez local, soutenez vos producteurs et recevez des produits frais, cultivés avec passion.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="/signup"
              className="relative inline-flex items-center justify-center rounded-full bg-green-500 px-6 py-3 text-white font-medium transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              S’inscrire
            </Link>
            <Link
              href="#services"
              className="relative inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-3 text-white font-medium hover:bg-white/5"
            >
              Découvrir la plateforme
            </Link>
          </div>
        </div>
        <motion.div style={{ y }} className="relative aspect-[4/3] lg:aspect-[5/4]" />
      </div>
    </section>
  );
}


