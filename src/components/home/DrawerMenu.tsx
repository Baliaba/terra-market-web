"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Home,
  ShoppingBag,
  Eye,
  HelpCircle,
  MessageCircle,
  User,
  LogIn,
  Settings,
  Bell,
  Star,
  ChevronRight,
  Tractor,
  Truck,
  ShoppingCart,
  ExternalLink,
} from "lucide-react";
import { useRouter } from "next/navigation";

interface DrawerMenuProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
}

export function DrawerMenu({ isOpen, onClose }: DrawerMenuProps) {
  const [mounted, setMounted] = useState(false);
  const { user, signOut } = useAuth();
  const router = useRouter();
  

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      // Sauvegarder la position de scroll actuelle
      const scrollY = window.scrollY;
      
      // Bloquer le scroll en conservant la position
      const originalOverflow = document.body.style.overflow;
      const originalPosition = document.body.style.position;
      const originalTop = document.body.style.top;
      const originalWidth = document.body.style.width;
      
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = "100%";
      
      return () => {
        // Restaurer les styles originaux
        document.body.style.overflow = originalOverflow;
        document.body.style.position = originalPosition;
        document.body.style.top = originalTop;
        document.body.style.width = originalWidth;
        
        // Restaurer la position de scroll
        window.scrollTo(0, scrollY);
      };
    }
  }, [isOpen]);

  // Données utilisateur depuis le contexte d'authentification
  const userData = {
    name: user?.user_metadata?.first_name || user?.email?.split('@')[0] || "Utilisateur",
    email: user?.email || "",
    avatar: user?.user_metadata?.avatar_url || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face&auto=format",
    isLoggedIn: !!user,
  };

  const menuSections = [
    {
      title: "Navigation",
      items: [
        { id: "accueil", label: "Accueil", href: "#accueil", icon: Home },
        { id: "services", label: "Services", href: "#services", icon: ShoppingBag },
        { id: "vision", label: "Notre Vision", href: "#vision", icon: Eye },
        { id: "fonctionnement", label: "Comment ça marche", href: "#fonctionnement", icon: HelpCircle },
        { id: "marketplace", label: "Marketplace", href: "/marketplace", icon: ExternalLink, external: true },
      ],
    },
    {
      title: "Communauté",
      items: [
        { id: "temoignages", label: "Témoignages", href: "#temoignages", icon: Star },
        { id: "faq", label: "FAQ", href: "#faq", icon: MessageCircle },
      ],
    },
  ];

  const authItems = userData.isLoggedIn
    ? [
        { id: "dashboard", label: "Mon Dashboard", href: "/dashboard", icon: User },
        { id: "notifications", label: "Notifications", href: "/notifications", icon: Bell },
        { id: "settings", label: "Paramètres", href: "/settings", icon: Settings },
      ]
    : [
        { id: "login", label: "Se connecter", href: "/signin", icon: LogIn },
      ];

  const signupItems = [
    { id: "signup-farmer", label: "Agriculteur", href: "/signup?role=FARMER", icon: Tractor },
    { id: "signup-transporter", label: "Transporteur", href: "/signup?role=TRANSPORTER", icon: Truck },
    { id: "signup-client", label: "Client", href: "/signup?role=CLIENT", icon: ShoppingCart },
  ];

  if (!mounted) return null;

  const drawerContent = (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay avec background solide */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-[9998] bg-black/90"
            style={{
              backgroundColor: "rgba(0, 0, 0, 0.9)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
            }}
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              type: "spring",
              damping: 30,
              stiffness: 300,
            }}
            className="fixed top-0 right-0 z-[9999] w-[85%] max-w-sm md:max-w-md bg-white dark:bg-zinc-900 shadow-2xl overflow-hidden"
            style={{
              height: "100dvh", // Dynamic viewport height pour mobile, fallback: 100vh
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Menu
              </h2>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
                aria-label="Fermer le menu"
              >
                <X className="size-5 text-gray-500 dark:text-gray-400" />
              </motion.button>
            </div>

            {/* Contenu avec scroll */}
            <div className="flex flex-col h-full overflow-hidden">
              <div className="flex-1 overflow-y-auto">
                {/* Section Utilisateur */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="p-6 border-b border-gray-200 dark:border-zinc-700"
                >
                  {userData.isLoggedIn ? (
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <img
                          src={userData.avatar}
                          alt={userData.name}
                          className="w-14 h-14 rounded-full object-cover border-2 border-green-500"
                        />
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white dark:border-zinc-900" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                          {userData.name}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                          {userData.email}
                        </p>
                      </div>
                      <motion.button
                      onClick={()=> router.push(`/dashboard?userId=${user?.id}`)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-full transition-colors"
                      >
                        Voir le profil
                        <ChevronRight className="size-3" />
                      </motion.button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
                        <User className="size-7 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          Bienvenue sur TerraMarket
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Connectez-vous pour accéder à votre compte
                        </p>
                      </div>
                    </div>
                  )}
                </motion.div>

                {/* Sections de Navigation */}
                {menuSections.map((section, sectionIndex) => (
                  <motion.div
                    key={section.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + sectionIndex * 0.05 }}
                    className="py-4"
                  >
                    <h4 className="px-6 mb-3 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                      {section.title}
                    </h4>
                    <div className="space-y-1">
                      {section.items.map((item, itemIndex) => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 + sectionIndex * 0.05 + itemIndex * 0.02 }}
                          whileHover={{ x: 4 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Link
                            href={item.href}
                            target={item.external ? "_blank" : undefined}
                            onClick={onClose}
                            className="group flex items-center gap-4 px-6 py-3 hover:bg-gray-50 dark:hover:bg-zinc-800 transition-all duration-200"
                          >
                            <item.icon className="size-5 text-gray-500 dark:text-gray-400 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors" />
                            <span className="font-medium text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                              {item.label}
                            </span>
                            {item.external && (
                              <ExternalLink className="size-3 text-gray-400 ml-auto" />
                            )}
                          </Link>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                ))}

                {/* Section Authentification */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="py-4 border-t border-gray-200 dark:border-zinc-700"
                >
                  <h4 className="px-6 mb-3 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                    {userData.isLoggedIn ? "Compte" : "Connexion"}
                  </h4>
                  <div className="space-y-1">
                    {authItems.map((item, itemIndex) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.35 + itemIndex * 0.02 }}
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className="group flex items-center gap-4 px-6 py-3 hover:bg-gray-50 dark:hover:bg-zinc-800 transition-all duration-200"
                        >
                          <item.icon className="size-5 text-gray-500 dark:text-gray-400 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors" />
                          <span className="font-medium text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                            {item.label}
                          </span>
                        </Link>
                      </motion.div>
                    ))}
                    
                    {/* Bouton déconnexion si connecté */}
                    {userData.isLoggedIn && (
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.35 + authItems.length * 0.02 }}
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.98 }}
                        className="mt-2 border-t border-gray-200 dark:border-zinc-700 pt-2"
                      >
                        <button
                          onClick={async () => {
                            await signOut();
                            onClose();
                          }}
                          className="group flex items-center gap-4 px-6 py-3 w-full text-left hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200 border-l-2 border-transparent hover:border-red-500"
                        >
                          <LogIn className="size-5 text-red-600 dark:text-red-400 transition-colors rotate-180" />
                          <span className="font-medium text-red-700 dark:text-red-300 group-hover:text-red-700 dark:group-hover:text-red-300 transition-colors">
                            Se déconnecter
                          </span>
                        </button>
                      </motion.div>
                    )}
                  </div>
                </motion.div>

                {/* Section Inscription - seulement si non connecté */}
                {!userData.isLoggedIn && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="py-4 border-t border-gray-200 dark:border-zinc-700"
                  >
                    <h4 className="px-6 mb-3 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                      S'inscrire en tant que
                    </h4>
                    <div className="space-y-1">
                      {signupItems.map((item, itemIndex) => (
                        <motion.div
                          key={item.id}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.45 + itemIndex * 0.02 }}
                          whileHover={{ x: 4 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Link
                            href={item.href}
                            onClick={onClose}
                            className="group flex items-center gap-4 px-6 py-3 hover:bg-green-50 dark:hover:bg-green-900/20 transition-all duration-200 border-l-2 border-transparent hover:border-green-500"
                          >
                            <item.icon className="size-5 text-green-600 dark:text-green-400 transition-colors" />
                            <span className="font-medium text-gray-700 dark:text-gray-300 group-hover:text-green-700 dark:group-hover:text-green-300 transition-colors">
                              {item.label}
                            </span>
                          </Link>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Footer */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="p-6 border-t border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800"
              >
                <div className="flex items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                  <span>TerraMarket</span>
                  <span>•</span>
                  <span>Version 1.0</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  // Utiliser un portal pour rendre le drawer au niveau du document
  return typeof window !== 'undefined' ? createPortal(drawerContent, document.body) : null;
}
