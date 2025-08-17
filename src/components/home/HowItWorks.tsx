"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";

type RoleKey = "farmer" | "transporter" | "client";

const stepsByRole: Record<RoleKey, { title: string; steps: Array<{ number: number; title: string; description: string; icon: string; }> }> = {
  farmer: {
    title: "Agriculteur",
    steps: [
      {
        number: 1,
        title: "Créez votre profil producteur",
        description: "Inscrivez-vous et ajoutez vos informations agricoles.\nCertifiez vos pratiques et zones de production.",
        icon: "👨‍🌾"
      },
      {
        number: 2,
        title: "Publiez vos récoltes",
        description: "Mettez en ligne vos produits avec photos et prix.\nDéfinissez vos disponibilités et modalités de collecte.",
        icon: "📱"
      },
      {
        number: 3,
        title: "Vendez et livrez",
        description: "Recevez des commandes directement des consommateurs.\nCoordonnez avec nos transporteurs pour la livraison.",
        icon: "💰"
      }
    ]
  },
  transporter: {
    title: "Transporteur",
    steps: [
      {
        number: 1,
        title: "Rejoignez notre réseau",
        description: "Inscrivez-vous et ajoutez vos véhicules.\nValidez vos documents et zones de service.",
        icon: "🚛"
      },
      {
        number: 2,
        title: "Recevez des missions",
        description: "Acceptez les livraisons compatibles avec votre planning.\nOptimisez vos trajets et maximisez vos revenus.",
        icon: "📋"
      },
      {
        number: 3,
        title: "Livrez et encaissez",
        description: "Assurez la livraison fraîche et sécurisée.\nRecevez vos paiements rapidement après chaque mission.",
        icon: "✅"
      }
    ]
  },
  client: {
    title: "Client",
    steps: [
      {
        number: 1,
        title: "Explorez les produits locaux",
        description: "Découvrez les récoltes fraîches de votre région.\nChoisissez parmi une variété de fruits, légumes et produits fermiers.",
        icon: "🌱"
      },
      {
        number: 2,
        title: "Commandez facilement",
        description: "Passez commande en quelques clics depuis chez vous.\nChoisissez votre créneau de livraison préféré.",
        icon: "🛒"
      },
      {
        number: 3,
        title: "Recevez chez vous",
        description: "Nos transporteurs livrent vos produits frais.\nSuivez votre commande en temps réel jusqu'à réception.",
        icon: "🏠"
      }
    ]
  }
};

export function HowItWorks() {
  const [selectedRole, setSelectedRole] = useState<RoleKey>("client");
  const currentSteps = stepsByRole[selectedRole];

  // Couleurs différentes selon le rôle
  const roleColors = {
    farmer: { 
      bg: "from-green-600 to-green-500", 
      glow: "shadow-green-500/20"
    },
    transporter: { 
      bg: "from-blue-600 to-blue-500", 
      glow: "shadow-blue-500/20"
    },
    client: { 
      bg: "from-yellow-600 to-yellow-500", 
      glow: "shadow-yellow-500/20"
    },
  };

  return (
    <section 
      id="fonctionnement" 
      className="py-32 bg-gradient-to-b " 
      aria-labelledby="how-title"
    >

      {/* Content */}
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, margin: "-10%" }}
          className="text-center mb-12"
        >
          <h2 
            id="how-title" 
            className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight"
          >
            Comment ça marche ?
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed mb-8">
            Découvrez comment TerraMarket facilite les échanges selon votre profil.
          </p>

          {/* Role Selector */}
          <div className="flex justify-center">
            <div className="inline-flex rounded-2xl border border-white/20 p-1 bg-black/30 backdrop-blur-md">
              {(
                [
                  { key: "farmer", label: "👨‍🌾 Agriculteur", color: "from-green-600 to-green-500" },
                  { key: "transporter", label: "🚛 Transporteur", color: "from-blue-600 to-blue-500" },
                  { key: "client", label: "🛒 Client", color: "from-yellow-600 to-yellow-500" },
                ] as Array<{ key: RoleKey; label: string; color: string }>
              ).map(({ key, label, color }) => (
                <button
                  key={key}
                  onClick={() => setSelectedRole(key)}
                  className={`px-6 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                    selectedRole === key 
                      ? `bg-gradient-to-r ${color} text-white shadow-lg` 
                      : "text-gray-300 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Current Role Title */}
        <motion.div
          key={selectedRole}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h3 className="text-2xl font-semibold text-white mb-2">
            Parcours {currentSteps.title}
          </h3>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {currentSteps.steps.map((step, index) => {
            const colors = roleColors[selectedRole];

            return (
              <motion.div
                key={`${selectedRole}-${step.number}`}
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ 
                  y: -12,
                  transition: { duration: 0.3, ease: "easeOut" }
                }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.15,
                  ease: "easeOut"
                }}
                className="group relative"
              >
                <div className="relative bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 hover:bg-white/15 hover:border-white/30 transition-all duration-300">
                  {/* Step number circle avec couleur du rôle */}
                  <div className="relative mb-6">
                    <div className={`w-16 h-16 mx-auto bg-gradient-to-br ${colors.bg} rounded-full flex items-center justify-center shadow-lg ${colors.glow}`}>
                      <span className="text-2xl font-bold text-white">
                        {step.number}
                      </span>
                    </div>
                    <div className="absolute -top-2 -right-2 text-3xl opacity-80 group-hover:scale-110 transition-transform duration-300">
                      {step.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="text-center">
                    <h4 className="text-xl font-semibold text-white mb-4 group-hover:text-gray-100 transition-colors duration-300">
                      {step.title}
                    </h4>
                    <div className="space-y-2">
                      {step.description.split('\n').map((line) => (
                        <p 
                          key={line}
                          className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300"
                        >
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>

                  {/* Connection line (hidden on mobile) */}
                  {index < currentSteps.steps.length - 1 && (
                    <div className={`hidden lg:block absolute top-8 -right-6 w-12 h-0.5 bg-gradient-to-r ${colors.bg}/50 to-transparent`} />
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Link href={`/signup?role=${selectedRole.toUpperCase()}`}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`inline-flex items-center gap-3 bg-gradient-to-r ${roleColors[selectedRole].bg} text-white font-semibold px-8 py-4 rounded-full shadow-lg ${roleColors[selectedRole].glow} transition-all duration-300 cursor-pointer`}
            >
              <span>Rejoindre en tant que {currentSteps.title}</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}


