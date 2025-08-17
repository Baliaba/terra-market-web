"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Comment fonctionne TerraMarket ?",
    a: "Nous connectons les agriculteurs, transporteurs et clients pour faciliter la vente et la livraison de produits locaux.",
  },
  { q: "Comment s’inscrire ?", a: "Cliquez sur S’inscrire et choisissez votre rôle." },
  { q: "Quels moyens de paiement ?", a: "Mobile Money et cartes (MVP: mock)." },
  { q: "Est-ce disponible hors ligne ?", a: "Oui, la PWA garde les pages consultées en cache." },
  { q: "Comment devenir transporteur ?", a: "Créez un compte, ajoutez vos documents et véhicules." },
  { q: "Quels frais ?", a: "Une commission de 3-5% s’applique sur les ventes." },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-20" aria-labelledby="faq-title">
      <div className="mx-auto max-w-7xl px-6">
        <h2 id="faq-title" className="text-3xl md:text-4xl font-semibold text-black dark:text-white mb-6">
          FAQ
        </h2>
        <div className="divide-y divide-black/10 dark:divide-white/10 rounded-2xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-zinc-900/50">
          {faqs.map((item, idx) => (
            <div key={idx} className="p-4">
              <button
                className="w-full text-left text-black dark:text-white font-medium flex items-center justify-between"
                aria-expanded={open === idx}
                onClick={() => setOpen((o) => (o === idx ? null : idx))}
              >
                <span>{item.q}</span>
                <span className="text-zinc-700 dark:text-zinc-400">{open === idx ? "−" : "+"}</span>
              </button>
              {open === idx && (
                <div className="mt-2 text-zinc-700 dark:text-zinc-300">{item.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


