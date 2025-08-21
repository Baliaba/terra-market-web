"use client";

import { motion } from "framer-motion";

const items = [
  {
    name: "Marie Nkoulou",
    role: "Agricultrice - Bafoussam",
    quote: "Avec TerraMarket, mes tomates et mes haricots verts trouvent preneur directement. Plus besoin d'attendre les bayam-sellam, je vends au prix juste !",
  },
  {
    name: "Paul Mbarga",
    role: "Transporteur - Douala",
    quote: "Les livraisons sont bien organisées et je connais mes revenus à l'avance. Le paiement Mobile Money arrive toujours à temps !",
  },
  {
    name: "Restaurant Chez Tantine",
    role: "Restaurateur - Yaoundé",
    quote: "Ndolé, légumes frais du jour... nos clients savourent l'authenticité camerounaise grâce à des produits 100% locaux !",
  },
  {
    name: "Fatima Alhadji",
    role: "Éleveuse - Maroua",
    quote: "Mes poulets de chair et mes œufs arrivent frais sur les tables de Douala. TerraMarket m'a ouvert de nouveaux marchés !",
  },
  {
    name: "Jean-Baptiste Etoa",
    role: "Planteur - Kribi",
    quote: "Du cacao au plantain, en passant par l'avocat : tout se vend facilement. C'est la révolution pour nous les petits producteurs !",
  },
];

export function Testimonials() {
  return (
    <section id="temoignages" className="py-20" aria-labelledby="testi-title">
      <div className="mx-auto max-w-7xl px-6">
        <h2 id="testi-title" className="text-3xl md:text-4xl font-semibold text-black dark:text-white mb-10">
          Témoignages
        </h2>
        <div className="overflow-x-auto overflow-y-hidden">
          <div className="flex gap-6 min-w-full">
            {items.map((t, i) => (
              <motion.figure
                key={t.name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20%" }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="min-w-[280px] md:min-w-[360px] rounded-2xl border border-black/10 dark:border-white/10 bg-white/60 dark:bg-zinc-900/50 p-6"
              >
                <div className="flex items-center gap-4">
                  <div className="size-12 rounded-full bg-black/10 dark:bg-white/10" aria-hidden />
                  <div>
                    <figcaption className="text-black dark:text-white font-medium">{t.name}</figcaption>
                    <div className="text-zinc-700 dark:text-zinc-400 text-sm">{t.role}</div>
                  </div>
                </div>
                <blockquote className="mt-4 text-zinc-700 dark:text-zinc-300">“{t.quote}”</blockquote>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


