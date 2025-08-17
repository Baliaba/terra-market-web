"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

export function Vision() {
  const ref = useRef(null);
  const router = useRouter();
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="vision" ref={ref} className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background Image with Enhanced Overlay */}
      <div className="absolute inset-0">
        <Image
          src="/vision-bg.jpg"
          alt="Vision TerraMarket - Agriculture durable"
          fill
          className="object-cover"
          priority={false}
        />
        {/* Multiple overlay layers for better text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/75 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/40" />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Main Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">
              Notre{" "}
              <span className="bg-gradient-to-r  from-green-400 via-yellow-400 to-emerald-500 bg-clip-text text-transparent">
                Vision
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-green-400 via-yellow-400 to-emerald-500 mx-auto rounded-full" />
          </motion.div>

          {/* Vision Cards Layout */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            
            {/* Left Column - Main Vision */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="relative"
            >
              <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 lg:p-10 border border-white/20 shadow-2xl">
                <div className="mb-6">
                  <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-300 text-sm font-medium rounded-full border border-blue-400/30">
                    🌍 Notre Mission
                  </span>
                </div>
                <h3 className="text-2xl lg:text-3xl font-bold text-white mb-6 leading-tight">
                  Créer le plus grand réseau digital africain
                </h3>
                <p className="text-lg text-gray-200 leading-relaxed">
                  Connecter producteurs, transporteurs et consommateurs pour bâtir une agriculture
                  <span className="text-blue-300 font-semibold"> plus juste et durable</span>.
                </p>
              </div>
            </motion.div>

            {/* Right Column - Vision Details */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="space-y-6"
            >
              {/* Vision Point 1 */}
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">🚀</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-white mb-3">
                      Économie Numérique Inclusive
                    </h4>
                    <p className="text-gray-300 leading-relaxed">
                      Chaque producteur local trouve sa place dans l&apos;économie numérique, 
                      avec des outils adaptés à ses besoins.
                    </p>
                  </div>
                </div>
              </div>

              {/* Vision Point 2 */}
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">🌉</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-white mb-3">
                      Logistique Intelligente
                    </h4>
                    <p className="text-gray-300 leading-relaxed">
                      La logistique devient un pont plutôt qu&apos;un obstacle, 
                      optimisée pour tous les acteurs de la chaîne.
                    </p>
                  </div>
                </div>
              </div>

              {/* Vision Point 3 */}
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-red-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">🍅</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold text-white mb-3">
                      Fraîcheur Directe
                    </h4>
                    <p className="text-gray-300 leading-relaxed">
                      Chaque consommateur accède directement aux produits 
                      les plus frais de sa région, sans intermédiaire.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
            className="text-center mt-16"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/20 max-w-md mx-auto">
              <h3 className="text-xl font-semibold text-white mb-4">
                Prêt à faire partie du changement ?
              </h3>
              <p className="text-gray-300 mb-6 text-sm">
                Rejoignez des milliers de producteurs et consommateurs qui transforment l&apos;agriculture africaine.
              </p>
              <button 
                onClick={() => router.push("/signin")} 
                className="group w-full inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-500 
                hover:from-green-500 hover:via-yellow-500 hover:to-emerald-600 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-blue-500/25"
              >
                Rejoindre le mouvement
                <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 via-yellow-400 to-emerald-500" />
    </section>
  );
}
