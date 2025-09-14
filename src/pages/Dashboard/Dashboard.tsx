import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Star, User, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { Link } from 'react-router-dom';

interface Appointment {
  id: string;
  service: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  price: number;
}

const Dashboard = () => {
  const { user, signOut } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  // Données de démonstration
  const demoAppointments: Appointment[] = [
    {
      id: '1',
      service: 'Tirage de Cartes',
      date: '2025-01-20',
      time: '14:00',
      status: 'confirmed',
      price: 35
    },
    {
      id: '2',
      service: 'Reiki',
      date: '2025-01-15',
      time: '10:30',
      status: 'completed',
      price: 60
    },
    {
      id: '3',
      service: 'Pendule',
      date: '2025-01-25',
      time: '16:00',
      status: 'pending',
      price: 25
    }
  ];

  useEffect(() => {
    // Simuler le chargement des rendez-vous
    setTimeout(() => {
      setAppointments(demoAppointments);
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'Confirmé';
      case 'pending':
        return 'En attente';
      case 'completed':
        return 'Terminé';
      case 'cancelled':
        return 'Annulé';
      default:
        return status;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement de votre tableau de bord...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Bonjour {user?.user_metadata?.first_name || 'Cher(e) client(e)'} !
          </h1>
          <p className="text-gray-600">Gérez vos consultations et votre profil depuis votre espace personnel.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="bg-purple-100 p-3 rounded-lg">
                <Calendar className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Prochaine consultation</p>
                <p className="text-lg font-semibold text-gray-800">20 Janvier</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="bg-orange-100 p-3 rounded-lg">
                <Star className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Consultations totales</p>
                <p className="text-lg font-semibold text-gray-800">{appointments.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center">
              <div className="bg-green-100 p-3 rounded-lg">
                <Clock className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">En attente</p>
                <p className="text-lg font-semibold text-gray-800">
                  {appointments.filter(apt => apt.status === 'pending').length}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Appointments List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-800">Mes Consultations</h2>
                <Link
                  to="/services"
                  className="bg-gradient-to-r from-purple-600 to-orange-500 text-white px-4 py-2 rounded-lg hover:from-purple-700 hover:to-orange-600 transition-all duration-300 text-sm font-medium"
                >
                  Nouvelle consultation
                </Link>
              </div>

              <div className="space-y-4">
                {appointments.map((appointment) => (
                  <div key={appointment.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-gray-800">{appointment.service}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                        {getStatusText(appointment.status)}
                      </span>
                    </div>
                    
                    <div className="flex items-center text-sm text-gray-600 mb-2">
                      <Calendar className="h-4 w-4 mr-2" />
                      <span>{formatDate(appointment.date)}</span>
                      <Clock className="h-4 w-4 ml-4 mr-2" />
                      <span>{appointment.time}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-semibold text-purple-600">{appointment.price}€</span>
                      <div className="space-x-2">
                        {appointment.status === 'pending' && (
                          <button className="text-red-600 hover:text-red-800 text-sm font-medium">
                            Annuler
                          </button>
                        )}
                        <button className="text-purple-600 hover:text-purple-800 text-sm font-medium">
                          Détails
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                {appointments.length === 0 && (
                  <div className="text-center py-8">
                    <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500 mb-4">Aucune consultation programmée</p>
                    <Link
                      to="/services"
                      className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-600 to-orange-500 text-white rounded-lg hover:from-purple-700 hover:to-orange-600 transition-all duration-300"
                    >
                      Réserver une consultation
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Card */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="text-center mb-4">
                <div className="bg-gradient-to-r from-purple-600 to-orange-500 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                  <User className="h-8 w-8 text-white" />
                </div>
                <h3 className="font-semibold text-gray-800">
                  {user?.user_metadata?.first_name} {user?.user_metadata?.last_name}
                </h3>
                <p className="text-sm text-gray-600">{user?.email}</p>
              </div>
              
              <div className="space-y-2">
                <button className="w-full flex items-center px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200">
                  <Settings className="h-4 w-4 mr-3" />
                  Modifier le profil
                </button>
                <button 
                  onClick={signOut}
                  className="w-full flex items-center px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                >
                  <LogOut className="h-4 w-4 mr-3" />
                  Déconnexion
                </button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gradient-to-br from-purple-50 to-orange-50 rounded-xl p-6">
              <h3 className="font-semibold text-gray-800 mb-4">Actions rapides</h3>
              <div className="space-y-3">
                <Link
                  to="/services"
                  className="block w-full bg-white text-center py-2 px-4 rounded-lg hover:shadow-md transition-shadow duration-200 text-purple-600 font-medium"
                >
                  Réserver une consultation
                </Link>
                <Link
                  to="/blog"
                  className="block w-full bg-white text-center py-2 px-4 rounded-lg hover:shadow-md transition-shadow duration-200 text-orange-600 font-medium"
                >
                  Lire le blog
                </Link>
                <Link
                  to="/contact"
                  className="block w-full bg-white text-center py-2 px-4 rounded-lg hover:shadow-md transition-shadow duration-200 text-purple-600 font-medium"
                >
                  Me contacter
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;