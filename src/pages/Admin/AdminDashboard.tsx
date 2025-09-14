import React, { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  FileText, 
  Settings, 
  Star,
  Mail,
  BarChart3,
  Plus
} from 'lucide-react';

// Composants d'administration (versions simplifiées pour la démo)
const AdminOverview = () => (
  <div className="space-y-6">
    <h1 className="text-3xl font-bold text-gray-800">Tableau de Bord Administrateur</h1>
    
    {/* Stats Cards */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center">
          <div className="bg-blue-100 p-3 rounded-lg">
            <Users className="h-6 w-6 text-blue-600" />
          </div>
          <div className="ml-4">
            <p className="text-sm text-gray-600">Clients</p>
            <p className="text-2xl font-bold text-gray-800">127</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center">
          <div className="bg-green-100 p-3 rounded-lg">
            <Calendar className="h-6 w-6 text-green-600" />
          </div>
          <div className="ml-4">
            <p className="text-sm text-gray-600">RDV ce mois</p>
            <p className="text-2xl font-bold text-gray-800">43</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center">
          <div className="bg-purple-100 p-3 rounded-lg">
            <Star className="h-6 w-6 text-purple-600" />
          </div>
          <div className="ml-4">
            <p className="text-sm text-gray-600">Revenus</p>
            <p className="text-2xl font-bold text-gray-800">2,450€</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center">
          <div className="bg-orange-100 p-3 rounded-lg">
            <Mail className="h-6 w-6 text-orange-600" />
          </div>
          <div className="ml-4">
            <p className="text-sm text-gray-600">Messages</p>
            <p className="text-2xl font-bold text-gray-800">12</p>
          </div>
        </div>
      </div>
    </div>

    {/* Recent Activity */}
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Activité Récente</h2>
      <div className="space-y-3">
        <div className="flex items-center justify-between py-2 border-b border-gray-100">
          <span className="text-gray-600">Nouvelle réservation - Marie Dupont</span>
          <span className="text-sm text-gray-500">Il y a 2h</span>
        </div>
        <div className="flex items-center justify-between py-2 border-b border-gray-100">
          <span className="text-gray-600">Message de contact - Jean Martin</span>
          <span className="text-sm text-gray-500">Il y a 4h</span>
        </div>
        <div className="flex items-center justify-between py-2">
          <span className="text-gray-600">Paiement reçu - 60€</span>
          <span className="text-sm text-gray-500">Il y a 6h</span>
        </div>
      </div>
    </div>
  </div>
);

const AdminUsers = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <h1 className="text-3xl font-bold text-gray-800">Gestion des Clients</h1>
      <button className="bg-gradient-to-r from-purple-600 to-orange-500 text-white px-4 py-2 rounded-lg hover:from-purple-700 hover:to-orange-600 transition-all duration-300 flex items-center space-x-2">
        <Plus className="h-4 w-4" />
        <span>Nouveau client</span>
      </button>
    </div>
    
    <div className="bg-white rounded-xl shadow-lg p-6">
      <p className="text-gray-600">Interface de gestion des clients en cours de développement...</p>
    </div>
  </div>
);

const AdminAppointments = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <h1 className="text-3xl font-bold text-gray-800">Gestion des Rendez-vous</h1>
      <button className="bg-gradient-to-r from-purple-600 to-orange-500 text-white px-4 py-2 rounded-lg hover:from-purple-700 hover:to-orange-600 transition-all duration-300 flex items-center space-x-2">
        <Plus className="h-4 w-4" />
        <span>Nouveau RDV</span>
      </button>
    </div>
    
    <div className="bg-white rounded-xl shadow-lg p-6">
      <p className="text-gray-600">Interface de gestion des rendez-vous en cours de développement...</p>
    </div>
  </div>
);

const AdminBlog = () => (
  <div className="space-y-6">
    <div className="flex items-center justify-between">
      <h1 className="text-3xl font-bold text-gray-800">Gestion du Blog</h1>
      <button className="bg-gradient-to-r from-purple-600 to-orange-500 text-white px-4 py-2 rounded-lg hover:from-purple-700 hover:to-orange-600 transition-all duration-300 flex items-center space-x-2">
        <Plus className="h-4 w-4" />
        <span>Nouvel article</span>
      </button>
    </div>
    
    <div className="bg-white rounded-xl shadow-lg p-6">
      <p className="text-gray-600">Interface de gestion du blog en cours de développement...</p>
    </div>
  </div>
);

const AdminSettings = () => (
  <div className="space-y-6">
    <h1 className="text-3xl font-bold text-gray-800">Paramètres</h1>
    
    <div className="bg-white rounded-xl shadow-lg p-6">
      <p className="text-gray-600">Interface de paramètres en cours de développement...</p>
    </div>
  </div>
);

const AdminDashboard = () => {
  const location = useLocation();
  
  const navigation = [
    { name: 'Vue d\'ensemble', href: '/admin', icon: LayoutDashboard, current: location.pathname === '/admin' },
    { name: 'Clients', href: '/admin/users', icon: Users, current: location.pathname === '/admin/users' },
    { name: 'Rendez-vous', href: '/admin/appointments', icon: Calendar, current: location.pathname === '/admin/appointments' },
    { name: 'Blog', href: '/admin/blog', icon: FileText, current: location.pathname === '/admin/blog' },
    { name: 'Paramètres', href: '/admin/settings', icon: Settings, current: location.pathname === '/admin/settings' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white shadow-lg">
          <div className="p-6">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Star className="h-8 w-8 text-purple-600" fill="currentColor" />
                <div className="absolute -top-1 -right-1 h-3 w-3 bg-orange-500 rounded-full"></div>
              </div>
              <div>
                <h2 className="text-lg font-bold text-purple-800">Admin Panel</h2>
                <p className="text-sm text-orange-600">Renaissance By Steph</p>
              </div>
            </div>
          </div>
          
          <nav className="px-4 pb-4">
            <ul className="space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.name}>
                    <Link
                      to={item.href}
                      className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
                        item.current
                          ? 'bg-gradient-to-r from-purple-100 to-orange-100 text-purple-700'
                          : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                      }`}
                    >
                      <Icon className="h-5 w-5 mr-3" />
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          <Routes>
            <Route path="/" element={<AdminOverview />} />
            <Route path="/users" element={<AdminUsers />} />
            <Route path="/appointments" element={<AdminAppointments />} />
            <Route path="/blog" element={<AdminBlog />} />
            <Route path="/settings" element={<AdminSettings />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;