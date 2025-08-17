"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, User } from "lucide-react";
import { DrawerMenu } from "./DrawerMenu";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 border-b border-black/10 dark:border-white/10 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-black/30">
        <nav
          aria-label="Navigation principale"
          className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <span className="inline-block h-8 w-8 rounded bg-green-500" aria-hidden />
              <span>TerraMarket</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-6 text-sm text-zinc-700 dark:text-zinc-300">
            <Link href="#accueil" className="hover:text-black dark:hover:text-white">Accueil</Link>
            <Link href="#services" className="hover:text-black dark:hover:text-white">Services</Link>
            <Link href="#vision" className="hover:text-black dark:hover:text-white">Vision</Link>
            <Link href="#fonctionnement" className="hover:text-black dark:hover:text-white">Comment ça marche ?</Link>
            <Link href="/marketplace" target="_blank" className="hover:text-black dark:hover:text-white">Marketplace ↗</Link>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 rounded-full bg-green-600 hover:bg-green-500 text-white px-4 py-2 transition-transform active:scale-[0.98]"
            >
              S&apos;inscrire
            </Link>
            <Link
              href="/signin"
              aria-label="Aller à la page de connexion"
              className="inline-flex items-center gap-2 rounded-full border border-black/10 dark:border-white/10 px-4 py-2 hover:bg-black/5 dark:hover:bg-white/5"
            >
              <User className="size-5" />
              <span>Connexion</span>
            </Link>
          </div>

          <button
            className="md:hidden rounded-full border border-white/10 p-2 hover:bg-white/5 transition-colors"
            aria-label="Ouvrir le menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <Menu className="size-5" />
          </button>
        </nav>
      </header>

      {/* Drawer Menu Moderne - En dehors du header */}
      <DrawerMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}


