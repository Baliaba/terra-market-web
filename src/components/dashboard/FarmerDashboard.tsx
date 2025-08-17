'use client';

import { Package, TrendingUp, Users, AlertCircle, Plus, Eye } from 'lucide-react';

interface FarmerDashboardProps {
  userProfile: any;
}

export function FarmerDashboard({ userProfile }: FarmerDashboardProps) {
  // Parse farmer details from JSON
  const farmerDetails = userProfile?.farmer_details ? 
    JSON.parse(userProfile.farmer_details) : null;

  const stats = [
    {
      id: 'products',
      label: 'Produits en vente',
      value: '12',
      change: '+2 cette semaine',
      icon: Package,
      color: 'green'
    },
    {
      id: 'orders',
      label: 'Commandes actives',
      value: '8',
      change: '+3 aujourd\'hui',
      icon: TrendingUp,
      color: 'blue'
    },
    {
      id: 'customers',
      label: 'Clients fidèles',
      value: '24',
      change: '+5 ce mois',
      icon: Users,
      color: 'purple'
    },
    {
      id: 'revenue',
      label: 'Revenus du mois',
      value: '425,000 FCFA',
      change: '+12% vs mois dernier',
      icon: TrendingUp,
      color: 'yellow'
    }
  ];

  const recentOrders = [
    {
      id: 1,
      customer: 'Restaurant Le Jardin',
      product: 'Tomates bio',
      quantity: '50 kg',
      status: 'En préparation',
      amount: '25,000 FCFA'
    },
    {
      id: 2,
      customer: 'Marché Central',
      product: 'Carottes',
      quantity: '30 kg',
      status: 'Prêt à livrer',
      amount: '18,000 FCFA'
    },
    {
      id: 3,
      customer: 'Coopérative Nord',
      product: 'Maïs',
      quantity: '100 kg',
      status: 'Livré',
      amount: '45,000 FCFA'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'En préparation': return 'bg-yellow-100 text-yellow-800';
      case 'Prêt à livrer': return 'bg-blue-100 text-blue-800';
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
        {/* Informations de la ferme */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Ma Ferme</h3>
          {farmerDetails ? (
            <div className="space-y-3">
              {farmerDetails.farmName && (
                <div>
                  <p className="text-sm font-medium text-gray-700">Nom de la ferme</p>
                  <p className="text-sm text-gray-600">{farmerDetails.farmName}</p>
                </div>
              )}
              {farmerDetails.farmSizeHectares && (
                <div>
                  <p className="text-sm font-medium text-gray-700">Superficie</p>
                  <p className="text-sm text-gray-600">{farmerDetails.farmSizeHectares} hectares</p>
                </div>
              )}
              {farmerDetails.mainProducts && farmerDetails.mainProducts.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-gray-700">Produits principaux</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {farmerDetails.mainProducts.map((product: string, index: number) => (
                      <span key={index} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        {product}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {farmerDetails.certifications && farmerDetails.certifications.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-gray-700">Certifications</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {farmerDetails.certifications.map((cert: string, index: number) => (
                      <span key={index} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <p className="text-sm text-gray-500 italic">Informations de ferme non renseignées</p>
          )}
          
          <div className="mt-4 pt-4 border-t border-gray-200">
            <button className="w-full bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">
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
              Ajouter un produit
            </button>
            <button className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
              <Eye className="w-4 h-4 mr-2" />
              Voir mes ventes
            </button>
            <button className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
              <TrendingUp className="w-4 h-4 mr-2" />
              Analyser mes performances
            </button>
          </div>
        </div>

        {/* Alertes */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Alertes</h3>
          <div className="space-y-3">
            <div className="flex items-start p-3 bg-yellow-50 rounded-lg">
              <AlertCircle className="w-5 h-5 text-yellow-600 mr-3 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-yellow-800">Stock faible</p>
                <p className="text-xs text-yellow-700">Tomates bio: moins de 10 kg en stock</p>
              </div>
            </div>
            <div className="flex items-start p-3 bg-blue-50 rounded-lg">
              <AlertCircle className="w-5 h-5 text-blue-600 mr-3 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-blue-800">Nouvelle commande</p>
                <p className="text-xs text-blue-700">Restaurant Le Jardin - 50kg tomates</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Commandes récentes */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900">Commandes récentes</h3>
          <button className="text-sm text-green-600 hover:text-green-700 font-medium">
            Voir toutes
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Client
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Produit
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Quantité
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Montant
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {order.customer}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {order.product}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {order.quantity}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                    {order.amount}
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
