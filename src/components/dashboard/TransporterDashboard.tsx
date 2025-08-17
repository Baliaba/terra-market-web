'use client';

import { Truck, Route, Clock, MapPin, Plus, Navigation, AlertTriangle } from 'lucide-react';

interface TransporterDashboardProps {
  readonly userProfile: any;
}

export function TransporterDashboard({ userProfile }: TransporterDashboardProps) {
  // Parse transporter details from JSON
  const transporterDetails = userProfile?.transporter_details ? 
    JSON.parse(userProfile.transporter_details) : null;

  const stats = [
    {
      id: 'deliveries',
      label: 'Livraisons ce mois',
      value: '45',
      change: '+8 vs mois dernier',
      icon: Truck,
      color: 'blue'
    },
    {
      id: 'routes',
      label: 'Routes actives',
      value: '6',
      change: '2 aujourd\'hui',
      icon: Route,
      color: 'green'
    },
    {
      id: 'time',
      label: 'Temps de conduite',
      value: '156h',
      change: '+12h cette semaine',
      icon: Clock,
      color: 'purple'
    },
    {
      id: 'revenue',
      label: 'Revenus du mois',
      value: '285,000 FCFA',
      change: '+15% vs mois dernier',
      icon: Truck,
      color: 'yellow'
    }
  ];

  const activeDeliveries = [
    {
      id: 1,
      from: 'Ferme Bio Douala',
      to: 'Marché Central Yaoundé',
      product: 'Légumes bio',
      distance: '245 km',
      status: 'En cours',
      eta: '14:30'
    },
    {
      id: 2,
      from: 'Coopérative Nord',
      to: 'Restaurant Le Jardin',
      product: 'Fruits frais',
      distance: '12 km',
      status: 'Chargement',
      eta: '16:00'
    },
    {
      id: 3,
      from: 'Ferme Mvomeka',
      to: 'Supermarché Casino',
      product: 'Produits laitiers',
      distance: '78 km',
      status: 'Planifié',
      eta: '09:00'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'En cours': return 'bg-blue-100 text-blue-800';
      case 'Chargement': return 'bg-yellow-100 text-yellow-800';
      case 'Planifié': return 'bg-gray-100 text-gray-800';
      case 'Livré': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className={`p-3 rounded-lg ${
                stat.color === 'green' ? 'bg-green-100' :
                stat.color === 'blue' ? 'bg-blue-100' :
                stat.color === 'purple' ? 'bg-purple-100' :
                'bg-yellow-100'
              }`}>
                <stat.icon className={`w-6 h-6 ${
                  stat.color === 'green' ? 'text-green-600' :
                  stat.color === 'blue' ? 'text-blue-600' :
                  stat.color === 'purple' ? 'text-purple-600' :
                  'text-yellow-600'
                }`} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-xs text-gray-500">{stat.change}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Informations de transport */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Mon Service</h3>
          {transporterDetails ? (
            <div className="space-y-3">
              {transporterDetails.serviceAreas && transporterDetails.serviceAreas.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-gray-700">Zones de service</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {transporterDetails.serviceAreas.map((area: string, index: number) => (
                      <span key={index} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {transporterDetails.vehicleTypes && transporterDetails.vehicleTypes.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-gray-700">Types de véhicules</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {transporterDetails.vehicleTypes.map((vehicle: string, index: number) => (
                      <span key={index} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        {vehicle}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {transporterDetails.maxLoadKg && (
                <div>
                  <p className="text-sm font-medium text-gray-700">Charge maximale</p>
                  <p className="text-sm text-gray-600">{transporterDetails.maxLoadKg} kg</p>
                </div>
              )}
              {transporterDetails.refrigeratedCapability && (
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                  <p className="text-sm text-gray-600">Transport frigorifique disponible</p>
                </div>
              )}
            </div>
          ) : (
            <p className="text-sm text-gray-500 italic">Informations de service non renseignées</p>
          )}
          
          <div className="mt-4 pt-4 border-t border-gray-200">
            <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
              Mettre à jour les informations
            </button>
          </div>
        </div>

        {/* Actions rapides */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Actions rapides</h3>
          <div className="space-y-3">
            <button className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
              <Plus className="w-4 h-4 mr-2" />
              Nouvelle livraison
            </button>
            <button className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
              <Navigation className="w-4 h-4 mr-2" />
              Planifier une route
            </button>
            <button className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
              <MapPin className="w-4 h-4 mr-2" />
              Voir mes trajets
            </button>
          </div>
        </div>

        {/* Alertes */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Alertes</h3>
          <div className="space-y-3">
            <div className="flex items-start p-3 bg-red-50 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-red-600 mr-3 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-red-800">Retard de livraison</p>
                <p className="text-xs text-red-700">Route Douala-Yaoundé: 30min de retard</p>
              </div>
            </div>
            <div className="flex items-start p-3 bg-blue-50 rounded-lg">
              <Clock className="w-5 h-5 text-blue-600 mr-3 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-blue-800">Prochaine livraison</p>
                <p className="text-xs text-blue-700">Départ dans 45 minutes</p>
              </div>
            </div>
            <div className="flex items-start p-3 bg-green-50 rounded-lg">
              <Truck className="w-5 h-5 text-green-600 mr-3 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-green-800">Véhicule disponible</p>
                <p className="text-xs text-green-700">Camion #456 libre pour mission</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Livraisons actives */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900">Livraisons actives</h3>
          <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
            Voir toutes
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Origine
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Destination
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Produit
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Distance
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ETA
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {activeDeliveries.map((delivery) => (
                <tr key={delivery.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {delivery.from}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {delivery.to}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {delivery.product}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {delivery.distance}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(delivery.status)}`}>
                      {delivery.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                    {delivery.eta}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
