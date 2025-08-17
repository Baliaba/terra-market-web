'use client';

import { ReactNode } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Home, 
  User, 
  Package, 
  Truck, 
  Settings, 
  LogOut, 
  Bell,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';

interface DashboardLayoutProps {
  children: ReactNode;
  title?: string;
  userProfile?: any;
}

export function DashboardLayout({ children, title = "Dashboard", userProfile }: DashboardLayoutProps) {
  const { user, signOut } = useAuth();
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleSignOut = async () => {
    const { error } = await signOut();
    if (!error) {
      router.push('/');
    }
  };

  const getNavigationItems = () => {
    const baseItems = [
      { id: 'dashboard', label: 'Tableau de bord', href: '/dashboard', icon: Home },
      { id: 'profile', label: 'Mon Profil', href: '/dashboard/profile', icon: User },
    ];

    // Navigation spécifique selon le type d'utilisateur
    const userType = userProfile?.user_type || user?.user_metadata?.user_type;
    
    if (userType === 'FARMER') {
      return [
        ...baseItems,
        { id: 'products', label: 'Mes Produits', href: '/dashboard/products', icon: Package },
        { id: 'orders', label: 'Commandes', href: '/dashboard/orders', icon: Package },
      ];
    } else if (userType === 'TRANSPORTER') {
      return [
        ...baseItems,
        { id: 'deliveries', label: 'Livraisons', href: '/dashboard/deliveries', icon: Truck },
        { id: 'routes', label: 'Mes Routes', href: '/dashboard/routes', icon: Truck },
      ];
    } else if (userType === 'CLIENT') {
      return [
        ...baseItems,
        { id: 'purchases', label: 'Mes Achats', href: '/dashboard/purchases', icon: Package },
        { id: 'suppliers', label: 'Fournisseurs', href: '/dashboard/suppliers', icon: User },
      ];
    }

    return baseItems;
  };

  const navigationItems = getNavigationItems();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar backdrop */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-gray-600 bg-opacity-75 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}>
        
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
          <Link href="/" className="flex items-center">
            <h1 className="text-xl font-bold text-green-600">TerraMarket</h1>
          </Link>
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-500"
            aria-label="Fermer le menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Profile summary */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-gray-900">
                {userProfile?.display_name || userProfile?.first_name || user?.email?.split('@')[0] || 'Utilisateur'}
              </p>
              <p className="text-xs text-gray-500">
                {userProfile?.user_type === 'FARMER' ? 'Agriculteur' : 
                 userProfile?.user_type === 'TRANSPORTER' ? 'Transporteur' : 
                 userProfile?.user_type === 'CLIENT' ? 'Client' : 'Utilisateur'}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="mt-4 px-4 space-y-1">
          {navigationItems.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 hover:text-gray-900 transition-colors"
              onClick={() => setIsSidebarOpen(false)}
            >
              <item.icon className="mr-3 w-5 h-5" />
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Bottom actions */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
          <div className="space-y-1">
            <Link
              href="/dashboard/settings"
              className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100 hover:text-gray-900 transition-colors"
            >
              <Settings className="mr-3 w-5 h-5" />
              Paramètres
            </Link>
            <button
              onClick={handleSignOut}
              className="w-full flex items-center px-3 py-2 text-sm font-medium text-red-600 rounded-md hover:bg-red-50 transition-colors"
            >
              <LogOut className="mr-3 w-5 h-5" />
              Déconnexion
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <button
                  onClick={() => setIsSidebarOpen(true)}
                  className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 mr-2"
                  aria-label="Ouvrir le menu"
                >
                  <Menu className="w-5 h-5" />
                </button>
                <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
              </div>
              
              <div className="flex items-center space-x-4">
                <button className="p-2 text-gray-400 hover:text-gray-500" aria-label="Notifications">
                  <Bell className="w-5 h-5" />
                </button>
                <div className="text-sm text-gray-700">
                  {user?.email}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
