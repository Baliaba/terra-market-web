'use client';

import { ShoppingCart, Users, TrendingDown, Heart, Plus, Search, Star } from 'lucide-react';

interface ClientDashboardProps {
  readonly userProfile: any;
}

export function ClientDashboard({ userProfile }: ClientDashboardProps) {
  // Parse client details from JSON
  const clientDetails = userProfile?.client_details ? 
    JSON.parse(userProfile.client_details) : null;

  const stats = [
    {
      id: 'orders',
      label: 'Commandes ce mois',
      value: '18',
      change: '+4 vs mois dernier',
      icon: ShoppingCart,
      color: 'green'
    },
    {
      id: 'suppliers',
      label: 'Fournisseurs actifs',
      value: '12',
      change: '+2 nouveaux',
      icon: Users,
      color: 'blue'
    },
    {
      id: 'savings',
      label: 'Économies réalisées',
      value: '45,000 FCFA',
      change: 'vs prix marché',
      icon: TrendingDown,
      color: 'purple'
    },
    {
      id: 'favorites',
      label: 'Produits favoris',
      value: '8',
      change: 'disponibles',
      icon: Heart,
      color: 'red'
    }
  ];

  const recentPurchases = [
    {
      id: 1,
      supplier: 'Ferme Bio Douala',
      product: 'Tomates bio',
      quantity: '25 kg',
      price: '12,500 FCFA',
      date: '2024-01-15',
      status: 'Livré'
    },
    {
      id: 2,
      supplier: 'Coopérative Nord',
      product: 'Maïs',
      quantity: '50 kg',
      price: '22,500 FCFA',
      date: '2024-01-14',
      status: 'En transit'
    },
    {
      id: 3,
      supplier: 'Ferme Mvomeka',
      product: 'Carottes',
      quantity: '15 kg',
      price: '9,000 FCFA',
      date: '2024-01-12',
      status: 'Livré'
    }
  ];

  const favoriteSuppliers = [
    {
      id: 1,
      name: 'Ferme Bio Douala',
      specialty: 'Légumes biologiques',
      rating: 4.8,
      distance: '12 km',
      lastOrder: '3 jours'
    },
    {
      id: 2,
      name: 'Coopérative Nord',
      specialty: 'Céréales et légumineuses',
      rating: 4.6,
      distance: '8 km',
      lastOrder: '1 semaine'
    },
    {
      id: 3,
      name: 'Ferme Mvomeka',
      specialty: 'Fruits et légumes',
      rating: 4.9,
      distance: '15 km',
      lastOrder: '2 jours'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Livré': return 'bg-green-100 text-green-800';
      case 'En transit': return 'bg-blue-100 text-blue-800';
      case 'Préparation': return 'bg-yellow-100 text-yellow-800';
      case 'Annulé': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getBusinessTypeLabel = (type: string) => {
    const types: { [key: string]: string } = {
      'restaurant': 'Restaurant',
      'supermarket': 'Supermarché',
      'hotel': 'Hôtel',
      'catering': 'Traiteur',
      'retail': 'Commerce de détail',
      'other': 'Autre'
    };
    return types[type] || type;
  };

  const getVolumeLabel = (volume: string) => {
    const volumes: { [key: string]: string } = {
      'SMALL': 'Petit volume',
      'MEDIUM': 'Volume moyen',
      'LARGE': 'Gros volume'
    };
    return volumes[volume] || volume;
  };

  const getFrequencyLabel = (frequency: string) => {
    const frequencies: { [key: string]: string } = {
      'DAILY': 'Quotidienne',
      'WEEKLY': 'Hebdomadaire',
      'MONTHLY': 'Mensuelle',
      'OCCASIONAL': 'Occasionnelle'
    };
    return frequencies[frequency] || frequency;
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
                'bg-red-100'
              }`}>
                <stat.icon className={`w-6 h-6 ${
                  stat.color === 'green' ? 'text-green-600' :
                  stat.color === 'blue' ? 'text-blue-600' :
                  stat.color === 'purple' ? 'text-purple-600' :
                  'text-red-600'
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
        {/* Informations client */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Mon Activité</h3>
          {clientDetails ? (
            <div className="space-y-3">
              {clientDetails.businessType && (
                <div>
                  <p className="text-sm font-medium text-gray-700">Type d'activité</p>
                  <p className="text-sm text-gray-600">{getBusinessTypeLabel(clientDetails.businessType)}</p>
                </div>
              )}
              {clientDetails.volumeNeeds && (
                <div>
                  <p className="text-sm font-medium text-gray-700">Besoins en volume</p>
                  <p className="text-sm text-gray-600">{getVolumeLabel(clientDetails.volumeNeeds)}</p>
                </div>
              )}
              {clientDetails.deliveryFrequency && (
                <div>
                  <p className="text-sm font-medium text-gray-700">Fréquence de livraison</p>
                  <p className="text-sm text-gray-600">{getFrequencyLabel(clientDetails.deliveryFrequency)}</p>
                </div>
              )}
              {clientDetails.preferredProducts && clientDetails.preferredProducts.length > 0 && (
                <div>
                  <p className="text-sm font-medium text-gray-700">Produits préférés</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {clientDetails.preferredProducts.map((product: string, index: number) => (
                      <span key={index} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        {product}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <p className="text-sm text-gray-500 italic">Informations d'activité non renseignées</p>
          )}
          
          <div className="mt-4 pt-4 border-t border-gray-200">
            <button className="w-full bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">
              Mettre à jour les préférences
            </button>
          </div>
        </div>

        {/* Actions rapides */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Actions rapides</h3>
          <div className="space-y-3">
            <button className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
              <Plus className="w-4 h-4 mr-2" />
              Nouvelle commande
            </button>
            <button className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
              <Search className="w-4 h-4 mr-2" />
              Rechercher produits
            </button>
            <button className="w-full flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
              <Heart className="w-4 h-4 mr-2" />
              Mes favoris
            </button>
          </div>
        </div>

        {/* Fournisseurs favoris */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Fournisseurs favoris</h3>
          <div className="space-y-3">
            {favoriteSuppliers.map((supplier) => (
              <div key={supplier.id} className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-sm font-medium text-gray-900">{supplier.name}</h4>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 mr-1" />
                    <span className="text-xs text-gray-600">{supplier.rating}</span>
                  </div>
                </div>
                <p className="text-xs text-gray-600 mb-2">{supplier.specialty}</p>
                <div className="flex justify-between items-center text-xs text-gray-500">
                  <span>{supplier.distance}</span>
                  <span>Dernier achat: {supplier.lastOrder}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Achats récents */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900">Achats récents</h3>
          <button className="text-sm text-green-600 hover:text-green-700 font-medium">
            Voir tous
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Fournisseur
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Produit
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Quantité
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Prix
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Statut
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recentPurchases.map((purchase) => (
                <tr key={purchase.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {purchase.supplier}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {purchase.product}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {purchase.quantity}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                    {purchase.price}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(purchase.date).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(purchase.status)}`}>
                      {purchase.status}
                    </span>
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
