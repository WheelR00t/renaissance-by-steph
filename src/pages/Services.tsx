import React, { useState } from 'react';
import { Calendar, Clock, Euro, Star, Heart, Eye, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    {
      id: 1,
      icon: <Star className="h-12 w-12" />,
      title: "Tirage de Cartes",
      shortDescription: "Découvrez votre avenir grâce aux cartes de tarot et d'oracle",
      description: "Plongez dans l'univers mystique des cartes pour révéler les messages cachés de votre destinée. Mes tirages personnalisés vous apportent des réponses précises sur l'amour, le travail, la santé et votre évolution spirituelle.",
      price: 35,
      duration: 30,
      image: "https://images.pexels.com/photos/5980856/pexels-photo-5980856.jpeg?auto=compress&cs=tinysrgb&w=800",
      includes: [
        "Tirage personnalisé selon votre question",
        "Interprétation détaillée des cartes",
        "Conseils et guidance spirituelle",
        "Support de suivi par email"
      ]
    },
    {
      id: 2,
      icon: <Heart className="h-12 w-12" />,
      title: "Reiki",
      shortDescription: "Séances de guérison énergétique pour harmoniser votre être",
      description: "Laissez-vous porter par cette technique de soins énergétiques japonaise qui rééquilibre vos chakras et libère les blocages. Une expérience profonde de détente et de régénération pour votre corps et votre esprit.",
      price: 60,
      duration: 60,
      image: "https://images.pexels.com/photos/3823488/pexels-photo-3823488.jpeg?auto=compress&cs=tinysrgb&w=800",
      includes: [
        "Séance de Reiki traditionnel",
        "Rééquilibrage des chakras",
        "Nettoyage énergétique",
        "Conseils pour maintenir l'harmonie"
      ]
    },
    {
      id: 3,
      icon: <Eye className="h-12 w-12" />,
      title: "Pendule",
      shortDescription: "Réponses précises à vos questions grâce à la radiesthésie",
      description: "Le pendule est un outil de divination ancestral qui permet d'obtenir des réponses claires et directes. Idéal pour les décisions importantes ou pour retrouver des objets perdus.",
      price: 25,
      duration: 20,
      image: "https://images.pexels.com/photos/8815992/pexels-photo-8815992.jpeg?auto=compress&cs=tinysrgb&w=800",
      includes: [
        "Séance de radiesthésie au pendule",
        "Questions/réponses personnalisées",
        "Recherche d'objets ou de personnes",
        "Guidance pour vos décisions"
      ]
    },
    {
      id: 4,
      icon: <Zap className="h-12 w-12" />,
      title: "Guérison",
      shortDescription: "Soins énergétiques pour libérer les blocages",
      description: "Séances de guérison holistique combinant plusieurs techniques énergétiques pour vous libérer des traumatismes, des peurs et des blocages qui entravent votre épanouissement.",
      price: 70,
      duration: 90,
      image: "https://images.pexels.com/photos/3823495/pexels-photo-3823495.jpeg?auto=compress&cs=tinysrgb&w=800",
      includes: [
        "Diagnostic énergétique complet",
        "Soins de libération des blocages",
        "Techniques de guérison holistique",
        "Programme de suivi personnalisé"
      ]
    }
  ];

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Mes Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez mes différents services de voyance et de soins énergétiques, 
            chacun adapté à vos besoins spécifiques pour vous accompagner sur votre chemin spirituel.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {services.map((service) => (
            <div key={service.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="text-purple-300 mb-2">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold">{service.title}</h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Service Details */}
                <div className="flex items-center justify-between mb-6 text-sm text-gray-500">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{service.duration} min</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Euro className="h-4 w-4" />
                      <span>{service.price}€</span>
                    </div>
                  </div>
                </div>

                {/* Includes */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-800 mb-3">Cette prestation inclut :</h4>
                  <ul className="space-y-2">
                    {service.includes.map((item, index) => (
                      <li key={index} className="flex items-start space-x-2 text-sm text-gray-600">
                        <div className="h-1.5 w-1.5 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <button className="w-full bg-gradient-to-r from-purple-600 to-orange-500 text-white py-3 px-6 rounded-lg hover:from-purple-700 hover:to-orange-600 transition-all duration-300 font-semibold flex items-center justify-center space-x-2">
                  <Calendar className="h-5 w-5" />
                  <span>Réserver cette consultation</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Booking Info */}
        <div className="bg-gradient-to-r from-purple-100 to-orange-100 rounded-2xl p-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Prêt(e) à réserver votre consultation ?
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Choisissez le service qui vous correspond le mieux et réservez votre créneau. 
            Je vous accompagne avec bienveillance dans votre démarche spirituelle.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/connexion"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-700 text-white font-semibold rounded-full hover:from-purple-700 hover:to-purple-800 transition-all duration-300"
            >
              <Calendar className="h-5 w-5 mr-2" />
              Créer un compte et réserver
            </Link>
            <button className="inline-flex items-center px-8 py-4 border-2 border-purple-600 text-purple-600 font-semibold rounded-full hover:bg-purple-600 hover:text-white transition-all duration-300">
              Commander en invité
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;