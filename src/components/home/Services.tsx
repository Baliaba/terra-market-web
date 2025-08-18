"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    title: "Vendez vos récoltes sans effort",
    description:
      "Mettez en ligne vos produits en quelques clics et atteignez directement vos acheteurs, sans intermédiaire.",
    img: "/illustrations/sell.svg",
    alt: "Illustration mise en vente des récoltes",
  },
  {
    title: "Livrez en toute confiance", 
    description:
      "Transporteurs vérifiés pour garantir que vos produits arrivent frais et en parfait état, peut importe l'endroit où vous êtes.",
    img: "/illustrations/deliver.svg",
    alt: "Illustration livraison sécurisée",
  },
  {
    title: "Achetez à la source",
    description:
      "Accédez aux récoltes locales, fraîches et authentiques, directement des mains qui les cultivent.",
    img: "/illustrations/buy.svg",
    alt: "Illustration achat à la source",
  },
];

export function Services() {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <section id="services" className="py-20 " aria-labelledby="services-title">
      <div className="mx-auto max-w-7xl px-6">
        <h2 id="services-title" className=" text-center text-4xl md:text-6xl font-bold text-black dark:text-white tracking-tight mb-6">
          Services
        </h2>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed mb-8 text-center">
        Produits locaux, échanges directs, livraisons fiables.
          </p>
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map(({ title, description, img, alt }, idx) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: idx * 0.1 + 0.1, duration: 0.5 }}
            >
              <Card
                className=" border-none p-6 bg-[radial-gradient(80%_120%_at_0%_0%,rgba(0,0,0,0.7),transparent_60%)] dark:bg-[radial-gradient(80%_120%_at_0%_0%,rgba(12,12,12,0.7),transparent_60%)] backdrop-blur-sm hover:shadow-xl hover:-translate-y-1 transition-all"
                role="group"
                aria-label={title}
              >
                <CardContent>
                  <div className="flex flex-col items-center gap-4 text-center">
                    <div className="relative h-36 w-36 shrink-0 rounded-xl overflow-hidden  ">
                      <Image
                        src={img}
                        alt={alt}
                        fill
                        sizes="64px"
                        className="object-contain"
                        priority={idx === 0}
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{title}</h3>
                      <p className="mt-2 text-sm leading-6 text-zinc-300">
                        {description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


