import Link from "next/link";
import { 
  Twitter, 
  Instagram, 
  Linkedin, 
  Facebook, 
  Mail, 
  Phone,
  MapPin,
  Leaf
} from "lucide-react";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-black via-gray-950 to-black" aria-labelledby="footer-title">
      {/* Decorative background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-green-500/40 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_30%_0%,rgba(34,197,94,0.08)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(40%_60%_at_70%_0%,rgba(34,197,94,0.04)_0%,transparent_60%)]" />
        {/* Subtle texture overlay matching dashboard theme */}
        <div className="absolute iLeafnset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
      </div>
      
      <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-white" />
                </div>
                <h2 id="footer-title" className="text-2xl font-bold bg-gradient-to-r from-green-400 via-yellow-400 to-emerald-500 bg-clip-text text-transparent">
                  TerraMarket
                </h2>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-6 max-w-sm">
              La plateforme qui révolutionne l&apos;agriculture locale en connectant producteurs, 
              transporteurs et consommateurs pour un avenir plus durable.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3 text-gray-400">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>contact@terramarket.com</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>+33 6 05 50 41 56</span>
              </div>
              <div className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>12 Avenue De la Liberté<br />Douala, Cameroun</span>
              </div>
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">
              Navigation
            </h3>
            <ul className="space-y-4">
              <li>
                <Link 
                  href="#accueil" 
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm hover:translate-x-1 inline-block transform"
                >
                  Accueil
                </Link>
              </li>
              <li>
                <Link 
                  href="#services" 
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm hover:translate-x-1 inline-block transform"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link 
                  href="#vision" 
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm hover:translate-x-1 inline-block transform"
                >
                  Notre Vision
                </Link>
              </li>
              <li>
                <Link 
                  href="#fonctionnement" 
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm hover:translate-x-1 inline-block transform"
                >
                  Comment ça marche
                </Link>
              </li>
              <li>
                <Link 
                  href="#faq" 
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm hover:translate-x-1 inline-block transform"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link 
                  href="/marketplace" 
                  className="text-gray-300 hover:text-green-400 transition-colors duration-200 text-sm hover:translate-x-1 inline-block transform"
                >
                  Marketplace
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources & Support Column */}
          <div>
            <h3 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">
              Ressources & Support
            </h3>
            <ul className="space-y-4">
              <li>
                <Link 
                  href="/signup" 
                  className="text-gray-300 hover:text-green-400 transition-colors duration-200 text-sm hover:translate-x-1 inline-block transform"
                >
                  Créer un compte
                </Link>
              </li>
              <li>
                <Link 
                  href="/signin" 
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm hover:translate-x-1 inline-block transform"
                >
                  Se connecter
                </Link>
              </li>
              <li>
                <Link 
                  href="#" 
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm hover:translate-x-1 inline-block transform"
                >
                  Centre d&apos;aide
                </Link>
              </li>
              <li>
                <Link 
                  href="#" 
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm hover:translate-x-1 inline-block transform"
                >
                  Documentation API
                </Link>
              </li>
              <li>
                <Link 
                  href="#" 
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm hover:translate-x-1 inline-block transform"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link 
                  href="#" 
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm hover:translate-x-1 inline-block transform"
                >
                  Nous contacter
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media & Legal Column */}
          <div>
            <h3 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider">
              Suivez-nous
            </h3>
            
            {/* Social Media Icons */}
            <div className="flex gap-4 mb-8">
              <a 
                href="#" 
                aria-label="Twitter"
                className="group w-10 h-10 bg-gray-900/60 hover:bg-gray-800/70 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/25 border border-gray-800/50 hover:border-gray-700/70"
              >
                <Twitter className="w-5 h-5 text-gray-400 group-hover:text-blue-400 transition-colors" />
              </a>
              <a 
                href="#" 
                aria-label="Instagram"
                className="group w-10 h-10 bg-gray-900/60 hover:bg-gray-800/70 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-pink-500/25 border border-gray-800/50 hover:border-gray-700/70"
              >
                <Instagram className="w-5 h-5 text-gray-400 group-hover:text-pink-400 transition-colors" />
              </a>
              <a 
                href="#" 
                aria-label="LinkedIn"
                className="group w-10 h-10 bg-gray-900/60 hover:bg-gray-800/70 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-600/25 border border-gray-800/50 hover:border-gray-700/70"
              >
                <Linkedin className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transition-colors" />
              </a>
              <a 
                href="#" 
                aria-label="Facebook"
                className="group w-10 h-10 bg-gray-900/60 hover:bg-gray-800/70 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-700/25 border border-gray-800/50 hover:border-gray-700/70"
              >
                <Facebook className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
              </a>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className="text-white font-medium mb-4 text-sm">Légal</h4>
              <ul className="space-y-3">
                <li>
                  <Link 
                    href="#" 
                    className="text-gray-400 hover:text-white transition-colors duration-200 text-xs hover:underline"
                  >
                    Mentions légales
                  </Link>
                </li>
                <li>
                  <Link 
                    href="#" 
                    className="text-gray-400 hover:text-white transition-colors duration-200 text-xs hover:underline"
                  >
                    Politique de confidentialité
                  </Link>
                </li>
                <li>
                  <Link 
                    href="#" 
                    className="text-gray-400 hover:text-white transition-colors duration-200 text-xs hover:underline"
                  >
                    Conditions d&apos;utilisation
                  </Link>
                </li>
                <li>
                  <Link 
                    href="#" 
                    className="text-gray-400 hover:text-white transition-colors duration-200 text-xs hover:underline"
                  >
                    Cookies
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Separator Line */}
        <div className="mt-12 pt-8 border-t border-gray-800/60">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <span>© 2025 TerraMarket. Tous droits réservés.</span>
              <span className="hidden md:inline text-gray-600">•</span>
              <span className="text-xs text-gray-500">Made with 💚 for sustainable agriculture</span>
            </div>
            
            {/* Version/Status */}
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span>Plateforme en ligne</span>
              <span className="text-gray-600">•</span>
              <span>v1.0.0</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}


