"use client";

import { MapContainer, TileLayer, Marker, Popup, Circle } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { Icon } from "leaflet";

// Configuration manuelle des icônes Leaflet pour éviter les problèmes de paths
delete (Icon.Default.prototype as unknown as { _getIconUrl: unknown })._getIconUrl;
Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

interface Zone {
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
}

interface LeafletMapProps {
  zones: Zone[];
  selectedZone: Zone | null;
  onZoneSelect: (zone: Zone) => void;
}

export default function LeafletMap({ zones, selectedZone, onZoneSelect }: LeafletMapProps) {
  return (
    <div className="h-[400px] lg:h-[600px] rounded-2xl overflow-hidden">
      <MapContainer
        center={[5.0, 10.0]} // Centre des régions Ouest et Littoral du Cameroun
        zoom={7}
        style={{ height: "100%", width: "100%" }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {zones.map((zone) => (
          <div key={zone.id}>
            {/* Zone de couverture (cercle) */}
            <Circle
              center={zone.position}
              radius={30000} // 30km de rayon
              pathOptions={{
                color: zone.color,
                weight: selectedZone?.id === zone.id ? 3 : 2,
                opacity: selectedZone?.id === zone.id ? 1 : 0.8,
                fillColor: zone.color,
                fillOpacity: selectedZone?.id === zone.id ? 0.3 : 0.2
              }}
            />
            
            {/* Marqueur de la ville */}
            <Marker 
              position={zone.position}
              eventHandlers={{
                click: () => onZoneSelect(zone)
              }}
            >
              <Popup>
                <div className="p-2">
                  <h3 className="font-semibold text-lg text-gray-900">{zone.name}</h3>
                  <p className="text-gray-600 mb-2">{zone.info}</p>
                  <div className="space-y-1 text-sm">
                    <p><span className="font-medium">Transporteurs:</span> {zone.details.transporteurs}</p>
                    <p><span className="font-medium">Producteurs:</span> {zone.details.producteurs}</p>
                    <p><span className="font-medium">Livraisons:</span> {zone.details.livraisons}</p>
                  </div>
                </div>
              </Popup>
            </Marker>
          </div>
        ))}
      </MapContainer>
    </div>
  );
}
