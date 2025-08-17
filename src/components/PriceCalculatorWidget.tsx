"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm, type Resolver } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDown } from "lucide-react";

// Liste des produits disponibles
const PRODUCT_OPTIONS = [
  // Légumes
  { value: "tomates", label: "Tomates", category: "Légumes" },
  { value: "oignons", label: "Oignons", category: "Légumes" },
  { value: "carottes", label: "Carottes", category: "Légumes" },
  { value: "choux", label: "Choux", category: "Légumes" },
  { value: "aubergines", label: "Aubergines", category: "Légumes" },
  { value: "concombres", label: "Concombres", category: "Légumes" },
  { value: "poivrons", label: "Poivrons", category: "Légumes" },
  { value: "courgettes", label: "Courgettes", category: "Légumes" },
  { value: "epinards", label: "Épinards", category: "Légumes" },
  { value: "laitue", label: "Laitue", category: "Légumes" },
  
  // Fruits
  { value: "bananes", label: "Bananes", category: "Fruits" },
  { value: "plantain", label: "Bananes Plantain", category: "Fruits" },
  { value: "mangues", label: "Mangues", category: "Fruits" },
  { value: "papayes", label: "Papayes", category: "Fruits" },
  { value: "ananas", label: "Ananas", category: "Fruits" },
  { value: "oranges", label: "Oranges", category: "Fruits" },
  { value: "citrons", label: "Citrons", category: "Fruits" },
  { value: "avocats", label: "Avocats", category: "Fruits" },
  { value: "goyaves", label: "Goyaves", category: "Fruits" },
  { value: "noix-coco", label: "Noix de coco", category: "Fruits" },
  
  // Céréales
  { value: "riz", label: "Riz", category: "Céréales" },
  { value: "mais", label: "Maïs", category: "Céréales" },
  { value: "mil", label: "Mil", category: "Céréales" },
  { value: "sorgho", label: "Sorgho", category: "Céréales" },
  { value: "ble", label: "Blé", category: "Céréales" },
  { value: "orge", label: "Orge", category: "Céréales" },
  
  // Tubercules
  { value: "ignames", label: "Ignames", category: "Tubercules" },
  { value: "manioc", label: "Manioc", category: "Tubercules" },
  { value: "patates-douces", label: "Patates douces", category: "Tubercules" },
  { value: "pommes-terre", label: "Pommes de terre", category: "Tubercules" },
  { value: "taro", label: "Taro", category: "Tubercules" },
  
  // Légumineuses
  { value: "haricots", label: "Haricots", category: "Légumineuses" },
  { value: "pois", label: "Pois", category: "Légumineuses" },
  { value: "lentilles", label: "Lentilles", category: "Légumineuses" },
  { value: "arachides", label: "Arachides", category: "Légumineuses" },
  { value: "soja", label: "Soja", category: "Légumineuses" },
  
  // Épices & Condiments
  { value: "gingembre", label: "Gingembre", category: "Épices" },
  { value: "ail", label: "Ail", category: "Épices" },
  { value: "piment", label: "Piment", category: "Épices" },
  { value: "curcuma", label: "Curcuma", category: "Épices" },
  { value: "cannelle", label: "Cannelle", category: "Épices" },
  { value: "cardamome", label: "Cardamome", category: "Épices" },
  { value: "poivre", label: "Poivre", category: "Épices" },
];

const schema = z.object({
  product: z.string().min(2, "Produit requis"),
  quantity: z.number().min(1, "Quantité min. 1"),
  distanceKm: z.number().min(1, "Distance min. 1 km"),
});

type FormValues = z.infer<typeof schema>;

export function PriceCalculatorWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [estimate, setEstimate] = useState<number | null>(null);
  const [step, setStep] = useState<'welcome' | 'form' | 'result'>('welcome');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(PRODUCT_OPTIONS[0]);
  
  const form = useForm<FormValues>({
    resolver: zodResolver(schema) as unknown as Resolver<FormValues>,
    defaultValues: { product: "tomates", quantity: 10, distanceKm: 15 },
  });

  const commissionRate = 0.03; // 3%
  const base = 500; // XOF
  const perKm = 50; // XOF/km

  const onSubmit = (values: FormValues) => {
    const variable = values.distanceKm * perKm;
    const subtotal = base + variable;
    const commission = subtotal * commissionRate;
    const total = subtotal + commission;
    setEstimate(Math.round(total));
    setStep('result');
  };

  const resetWidget = () => {
    setStep('welcome');
    setEstimate(null);
    form.reset();
  };

  const openWidget = () => {
    setIsOpen(true);
    setStep('welcome');
  };

  const closeWidget = () => {
    setIsOpen(false);
    setTimeout(() => resetWidget(), 300);
  };

  return (
    <>
      {/* Widget flottant */}
      <div className="fixed bottom-6 right-6 z-50">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="mb-4 w-80 max-w-[calc(100vw-2rem)] sm:w-96"
            >
              <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-zinc-700 overflow-hidden">
                {/* Header du chatbot */}
                <div className="bg-gradient-to-r from-slate-800 via-gray-900 to-black p-4 text-white">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/20">
                        <span className="text-lg">🧮</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm">Assistant Prix</h3>
                        <p className="text-xs text-gray-300">Calculez vos frais de livraison</p>
                      </div>
                    </div>
                    <button
                      onClick={closeWidget}
                      className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors backdrop-blur-sm border border-white/20"
                      aria-label="Fermer le calculateur"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Contenu du chatbot */}
                <div className="p-4 min-h-[200px] max-h-[400px] overflow-y-auto">
                  <AnimatePresence mode="wait">
                    {step === 'welcome' && (
                      <motion.div
                        key="welcome"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-4"
                      >
                        <div className="bg-gray-50 dark:bg-gray-800/50 p-3 rounded-lg border border-gray-200 dark:border-gray-700">
                          <p className="text-sm text-gray-700 dark:text-gray-300">
                            👋 Bonjour ! Je suis ici pour vous aider à estimer le coût de livraison de vos produits.
                          </p>
                        </div>
                        <div className="bg-gray-50 dark:bg-gray-800/50 p-3 rounded-lg border border-gray-200 dark:border-gray-700">
                          <p className="text-sm text-gray-700 dark:text-gray-300">
                            Quelques informations suffisent pour obtenir une estimation précise !
                          </p>
                        </div>
                        <button
                          onClick={() => setStep('form')}
                          className="w-full bg-gradient-to-r from-slate-700 to-gray-800 hover:from-slate-600 hover:to-gray-700 text-white font-medium py-2 px-4 rounded-lg transition-colors text-sm"
                        >
                          Commencer le calcul
                        </button>
                      </motion.div>
                    )}

                    {step === 'form' && (
                      <motion.div
                        key="form"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-4"
                      >
                        <div className="bg-gray-50 dark:bg-gray-800/50 p-3 rounded-lg border border-gray-200 dark:border-gray-700">
                          <p className="text-sm text-gray-700 dark:text-gray-300">
                            Parfait ! Remplissez ces informations :
                          </p>
                        </div>
                        
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
                          <div>
                            <label htmlFor="widget-product" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                              Produit
                            </label>
                            <div className="relative">
                              <button
                                type="button"
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-slate-500 focus:border-transparent text-left flex items-center justify-between"
                              >
                                <span className="flex items-center gap-2">
                                  <span>{selectedProduct.label}</span>
                                  <span className="text-xs text-gray-500 bg-gray-100 dark:bg-gray-700 px-1.5 py-0.5 rounded">
                                    {selectedProduct.category}
                                  </span>
                                </span>
                                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                              </button>
                              
                              <AnimatePresence>
                                {isDropdownOpen && (
                                  <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="absolute z-50 w-full mt-1 bg-white dark:bg-zinc-800 border border-gray-300 dark:border-zinc-600 rounded-lg shadow-lg max-h-48 overflow-y-auto"
                                  >
                                    {PRODUCT_OPTIONS.map((product) => (
                                      <button
                                        key={product.value}
                                        type="button"
                                        onClick={() => {
                                          setSelectedProduct(product);
                                          form.setValue('product', product.value);
                                          setIsDropdownOpen(false);
                                        }}
                                        className="w-full px-3 py-2 text-sm text-left hover:bg-gray-100 dark:hover:bg-zinc-700 flex items-center justify-between"
                                      >
                                        <span>{product.label}</span>
                                        <span className="text-xs text-gray-500 bg-gray-100 dark:bg-gray-700 px-1.5 py-0.5 rounded">
                                          {product.category}
                                        </span>
                                      </button>
                                    ))}
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </div>
                            {form.formState.errors.product && (
                              <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                                {form.formState.errors.product.message}
                              </p>
                            )}
                          </div>

                          <div>
                            <label htmlFor="widget-quantity" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                              Quantité (kg)
                            </label>
                            <input
                              id="widget-quantity"
                              type="number"
                              {...form.register("quantity", { valueAsNumber: true })}
                              className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                            />
                            {form.formState.errors.quantity && (
                              <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                                {form.formState.errors.quantity.message}
                              </p>
                            )}
                          </div>

                          <div>
                            <label htmlFor="widget-distance" className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">
                              Distance (km)
                            </label>
                            <input
                              id="widget-distance"
                              type="number"
                              {...form.register("distanceKm", { valueAsNumber: true })}
                              className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-zinc-600 rounded-lg bg-white dark:bg-zinc-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-slate-500 focus:border-transparent"
                            />
                            {form.formState.errors.distanceKm && (
                              <p className="text-xs text-red-600 dark:text-red-400 mt-1">
                                {form.formState.errors.distanceKm.message}
                              </p>
                            )}
                          </div>

                          <div className="flex gap-2 pt-2">
                            <button
                              type="button"
                              onClick={() => setStep('welcome')}
                              className="flex-1 bg-gray-200 dark:bg-zinc-700 text-gray-700 dark:text-gray-300 font-medium py-2 px-4 rounded-lg transition-colors text-sm"
                            >
                              Retour
                            </button>
                            <button
                              type="submit"
                              className="flex-1 bg-gradient-to-r from-slate-700 to-gray-800 hover:from-slate-600 hover:to-gray-700 text-white font-medium py-2 px-4 rounded-lg transition-colors text-sm"
                            >
                              Calculer
                            </button>
                          </div>
                        </form>
                      </motion.div>
                    )}

                    {step === 'result' && (
                      <motion.div
                        key="result"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-4"
                      >
                        <div className="bg-gray-50 dark:bg-gray-800/50 p-3 rounded-lg border border-gray-200 dark:border-gray-700">
                          <p className="text-sm text-gray-700 dark:text-gray-300">
                            🎉 Voici votre estimation de livraison :
                          </p>
                        </div>
                        
                        <div className="bg-gradient-to-r from-slate-700 via-gray-800 to-black p-4 rounded-lg text-white text-center border border-gray-600">
                          <p className="text-xs text-gray-300 mb-1">Coût estimé</p>
                          <p className="text-2xl font-bold">
                            {estimate?.toLocaleString()} XOF
                          </p>
                        </div>

                        <div className="bg-gray-50 dark:bg-zinc-800 p-3 rounded-lg">
                          <p className="text-xs text-gray-600 dark:text-gray-400">
                            💡 Cette estimation inclut les frais de transport et la commission de service.
                          </p>
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={resetWidget}
                            className="flex-1 bg-gray-200 dark:bg-zinc-700 text-gray-700 dark:text-gray-300 font-medium py-2 px-4 rounded-lg transition-colors text-sm"
                          >
                            Nouveau calcul
                          </button>
                          <button
                            onClick={closeWidget}
                            className="flex-1 bg-gradient-to-r from-slate-700 to-gray-800 hover:from-slate-600 hover:to-gray-700 text-white font-medium py-2 px-4 rounded-lg transition-colors text-sm"
                          >
                            Fermer
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bouton flottant pour ouvrir le widget */}
        <motion.button
          onClick={openWidget}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`w-14 h-14 bg-gradient-to-r from-slate-700 via-gray-800 to-black hover:from-slate-600 hover:via-gray-700 hover:to-gray-900 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center border border-gray-600 ${
            isOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
          aria-label="Ouvrir le calculateur de prix"
        >
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" 
              />
            </svg>
          </motion.div>
        </motion.button>

        {/* Tooltip au survol */}
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            className="absolute right-16 top-1/2 -translate-y-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
          >
            Calculer mes frais de livraison
          </motion.div>
        )}
      </div>
    </>
  );
}
