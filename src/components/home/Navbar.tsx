"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { Menu, User, ChevronDown, LogOut, Leaf } from "lucide-react";
import { DrawerMenu } from "./DrawerMenu";
import { useAuth } from "@/contexts/AuthContext";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const { user, signOut } = useAuth();
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setProfileDropdownOpen(false);
      }
    }

    if (profileDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [profileDropdownOpen]);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 border-b border-black/10 dark:border-white/10 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-black/30">
        <nav
          aria-label="Navigation principale"
          className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2 font-semibold">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-white" />
                </div>
              <span className="bg-gradient-to-r from-green-400 via-yellow-400 to-emerald-500 bg-clip-text text-transparent">TerraMarket</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-6 text-sm text-zinc-700 dark:text-zinc-300">
            <Link href="#accueil" className="hover:text-black dark:hover:text-white">Accueil</Link>
            <Link href="#services" className="hover:text-black dark:hover:text-white">Services</Link>
            <Link href="#vision" className="hover:text-black dark:hover:text-white">Vision</Link>
            <Link href="#fonctionnement" className="hover:text-black dark:hover:text-white">Comment ça marche ?</Link>
            <Link href="/marketplace" className="hover:text-black dark:hover:text-white">Marketplace</Link>
          </div>

          <div className="hidden md:flex items-center gap-3">
            {user ? (
              // Profile dropdown for logged users
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="inline-flex items-center gap-2 rounded-full border border-black/10 dark:border-white/10 px-4 py-2 hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                  aria-label="Menu du profil"
                >
                  <User className="size-5" />
                  <span>{user.user_metadata?.first_name || user.email?.split('@')[0] || 'Profil'}</span>
                  <ChevronDown className={`size-4 transition-transform ${profileDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {/* Dropdown menu */}
                {profileDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-zinc-800 rounded-lg shadow-lg border border-gray-200 dark:border-zinc-700 py-1 z-50">
                    <Link
                      href="/profil"
                      className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-zinc-700"
                      onClick={() => setProfileDropdownOpen(false)}
                    >
                      <User className="size-4" />
                      Mon Profil
                    </Link>
                    <hr className="border-gray-200 dark:border-zinc-700 my-1" />
                    <button
                      onClick={async () => {
                        await signOut();
                        setProfileDropdownOpen(false);
                      }}
                      className="flex items-center gap-3 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 w-full text-left"
                    >
                      <LogOut className="size-4" />
                      Se déconnecter
                    </button>
                  </div>
                )}
              </div>
            ) : (
              // Sign up / Sign in buttons for non-logged users
              <>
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
              </>
            )}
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


