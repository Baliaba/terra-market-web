"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";

// Import dynamique de tout le composant Map pour éviter les erreurs SSR
const LeafletMap = dynamic(() => import("./LeafletMap"), { 
  ssr: false,
  loading: () => (
    <div className="h-96 lg:h-[500px] flex items-center justify-center bg-gray-100 dark:bg-zinc-800 rounded-2xl">
      <div className="text-center">
        <div className="w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-gray-600 dark:text-gray-400">Chargement de la carte...</p>
      </div>
    </div>
  )
});

// Composant de fallback SVG si Leaflet ne fonctionne pas
function SVGFallbackMap({ zones, selectedZone, onZoneSelect }: { 
  zones: Zone[]; 
  selectedZone: Zone | null; 
  onZoneSelect: (zone: Zone) => void;
}) {
  // Conversion des coordonnées géographiques en coordonnées SVG (simplifiée pour le Cameroun)
  const geoToSVG = (lat: number, lng: number) => {
    // Bounding box approximatif des régions Ouest et Littoral du Cameroun
    const minLat = 3.5, maxLat = 6.5;
    const minLng = 9.0, maxLng = 11.5;
    
    const x = ((lng - minLng) / (maxLng - minLng)) * 500 + 50;
    const y = ((maxLat - lat) / (maxLat - minLat)) * 300 + 50;
    
    return { x, y };
  };

  return (
    <div className="h-[400px] lg:h-[600px] bg-gradient-to-br from-green-50 to-blue-50 dark:from-zinc-800 dark:to-zinc-900 rounded-2xl overflow-hidden">
      <svg viewBox="0 0 600 400" className="w-full h-full">
        {/* Fond de carte stylisé */}
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#22c55e" strokeWidth="0.5" opacity="0.1"/>
          </pattern>
        </defs>
        <rect width="600" height="400" fill="url(#grid)" />
        
        {/* Contour stylisé des régions Ouest et Littoral du Cameroun */}
        <path
          d="M 80 200 Q 120 150 180 160 Q 240 140 300 150 Q 360 160 420 180 Q 480 200 500 240 Q 520 280 480 320 Q 440 350 380 340 Q 320 350 260 340 Q 200 330 140 310 Q 100 280 80 240 Q 80 220 80 200 Z"
          fill="rgba(34, 197, 94, 0.1)"
          stroke="rgba(34, 197, 94, 0.3)"
          strokeWidth="2"
        />
        
        {/* Zones et marqueurs */}
        {zones.map((zone) => {
          const { x, y } = geoToSVG(zone.position[0], zone.position[1]);
          const isSelected = selectedZone?.id === zone.id;
          
          return (
            <g key={zone.id}>
              {/* Zone de couverture */}
              <circle
                cx={x}
                cy={y}
                r="40"
                fill={zone.color}
                fillOpacity={isSelected ? 0.3 : 0.15}
                stroke={zone.color}
                strokeWidth={isSelected ? 3 : 2}
                strokeOpacity={isSelected ? 1 : 0.6}
              />
              
              {/* Marqueur principal */}
              <circle
                cx={x}
                cy={y}
                r={isSelected ? 8 : 6}
                fill={zone.color}
                className="cursor-pointer hover:r-8 transition-all"
                onClick={() => onZoneSelect(zone)}
              />
              
              {/* Label de la ville */}
              <text
                x={x}
                y={y - 15}
                textAnchor="middle"
                className="text-xs font-medium fill-gray-700 dark:fill-gray-300 pointer-events-none"
              >
                {zone.name}
              </text>
              
              {/* Informations détaillées si sélectionné */}
              {isSelected && (
                <g>
                  <rect
                    x={x + 15}
                    y={y - 25}
                    width="120"
                    height="50"
                    rx="8"
                    fill="white"
                    stroke={zone.color}
                    strokeWidth="2"
                    className="drop-shadow-md"
                  />
                  <text x={x + 25} y={y - 10} className="text-xs font-medium fill-gray-900">
                    {zone.details.transporteurs} transporteurs
                  </text>
                  <text x={x + 25} y={y} className="text-xs fill-gray-600">
                    {zone.details.producteurs} producteurs
                  </text>
                  <text x={x + 25} y={y + 10} className="text-xs fill-gray-600">
                    {zone.details.livraisons}
                  </text>
                </g>
              )}
            </g>
          );
        })}
        
        {/* Légende */}
        <g transform="translate(20, 350)">
          <rect x="0" y="0" width="200" height="35" rx="8" fill="white" fillOpacity="0.9" stroke="rgba(34, 197, 94, 0.3)" strokeWidth="1"/>
          <text x="10" y="15" className="text-xs font-medium fill-gray-700">🇨🇲 Zones pilotes Cameroun</text>
          <text x="10" y="28" className="text-xs fill-gray-500">Cliquez sur une zone pour plus d&apos;infos</text>
        </g>
      </svg>
    </div>
  );
}

// Type pour les zones
type Zone = {
  id: string;
  name: string;
  position: [number, number];
  info: string;
  details: {
    transporteurs: number;
    producteurs: number;
    livraisons: string;
  };
  color: string;
};

// Configuration des zones pilotes au Cameroun (Ouest et Littoral)
const zones: Zone[] = [
  {
    id: "douala",
    name: "Douala",
    position: [4.0511, 9.7679] as [number, number],
    info: "Zone Littoral - Hub principal",
    details: {
      transporteurs: 18,
      producteurs: 25,
      livraisons: "300+/mois"
    },
    color: "#22c55e"
  },
  {
    id: "foumban",
    name: "Foumban",
    position: [5.7269, 10.9004] as [number, number],
    info: "Zone Ouest - Cultures traditionnelles",
    details: {
      transporteurs: 6,
      producteurs: 28,
      livraisons: "80+/mois"
    },
    color: "#8b5cf6"
  },
  {
    id: "kongsamba",
    name: "Kongsamba",
    position: [4.7167, 10.2833] as [number, number],
    info: "Zone Littoral - Agriculture intensive",
    details: {
      transporteurs: 10,
      producteurs: 32,
      livraisons: "150+/mois"
    },
    color: "#ef4444"
  }
];

export function InteractiveMap() {
  const [selectedZone, setSelectedZone] = useState<Zone | null>(null);
  const [useLeaflet, setUseLeaflet] = useState(true);
  const [leafletError, setLeafletError] = useState(false);

  return (
    <section className="py-20" aria-labelledby="map-title">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
                    <h2 id="map-title" className="text-3xl md:text-5xl font-bold text-black dark:text-white mb-4">
            Zones pilotes au Cameroun
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Notre phase pilote démarre dans les régions de l&apos;Ouest et du Littoral du Cameroun, 
            connectant producteurs, transporteurs et consommateurs locaux.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Carte interactive */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="relative rounded-2xl border border-black/10 dark:border-white/10 overflow-hidden bg-white dark:bg-zinc-900 shadow-xl">
              {useLeaflet && !leafletError ? (
                <div onError={() => setLeafletError(true)}>
                  <LeafletMap 
                    zones={zones} 
                    selectedZone={selectedZone} 
                    onZoneSelect={setSelectedZone}
                  />
                </div>
              ) : (
                <SVGFallbackMap 
                  zones={zones} 
                  selectedZone={selectedZone} 
                  onZoneSelect={setSelectedZone}
                />
              )}
              
              {/* Toggle pour changer de mode de carte */}
              <div className="absolute top-4 right-4 z-10">
                <div className="bg-white dark:bg-zinc-800 rounded-lg shadow-lg p-2 flex gap-2">
                  <button
                    onClick={() => { setUseLeaflet(true); setLeafletError(false); }}
                    className={`px-3 py-1 text-xs rounded ${
                      useLeaflet && !leafletError
                        ? 'bg-green-600 text-white' 
                        : 'bg-gray-100 dark:bg-zinc-700 text-gray-600 dark:text-gray-300'
                    }`}
                    title="Carte interactive Leaflet"
                  >
                    🌍 Interactive
                  </button>
                  <button
                    onClick={() => setUseLeaflet(false)}
                    className={`px-3 py-1 text-xs rounded ${
                      !useLeaflet || leafletError
                        ? 'bg-green-600 text-white' 
                        : 'bg-gray-100 dark:bg-zinc-700 text-gray-600 dark:text-gray-300'
                    }`}
                    title="Carte SVG de fallback"
                  >
                    📍 Simple
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Panneau d'informations */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="bg-gradient-to-br from-green-600 to-green-500 rounded-2xl p-6 text-white">
              <h3 className="text-xl font-semibold mb-4">🇨🇲 Phase pilote Cameroun</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Régions couvertes</span>
                  <span className="font-bold">{zones.length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Transporteurs actifs</span>
                  <span className="font-bold">{zones.reduce((sum, zone) => sum + zone.details.transporteurs, 0)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Producteurs partenaires</span>
                  <span className="font-bold">{zones.reduce((sum, zone) => sum + zone.details.producteurs, 0)}</span>
                </div>
              </div>
            </div>

            {/* Liste des zones */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-black dark:text-white">Zones détaillées</h3>
              {zones.map((zone) => (
                <motion.div
                  key={zone.id}
                  whileHover={{ scale: 1.02 }}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    selectedZone?.id === zone.id
                      ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                      : 'border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 hover:border-green-300'
                  }`}
                  onClick={() => setSelectedZone(zone)}
                >
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: zone.color }}
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 dark:text-white">{zone.name}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{zone.info}</p>
                    </div>
                    <div className="text-right text-sm">
                      <p className="text-gray-900 dark:text-white font-medium">{zone.details.transporteurs} transporteurs</p>
                      <p className="text-gray-600 dark:text-gray-400">{zone.details.producteurs} producteurs</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

          </motion.div>
        </div>

      </div>
    </section>
  );
}


