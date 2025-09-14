import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Calendar, Sparkles, Heart, Eye, Zap } from 'lucide-react';

const Home = () => {
  const services = [
    {
      icon: <Star className="h-8 w-8" />,
      title: "Tirage de Cartes",
      description: "Découvrez votre avenir grâce aux cartes de tarot et d'oracle",
      price: "À partir de 35€"
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Reiki",
      description: "Séances de guérison énergétique pour harmoniser votre être",
      price: "À partir de 60€"
    },
    {
      icon: <Eye className="h-8 w-8" />,
      title: "Pendule",
      description: "Réponses précises à vos questions grâce à la radiesthésie",
      price: "À partir de 25€"
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Guérison",
      description: "Soins énergétiques pour libérer les blocages",
      price: "À partir de 70€"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-900 via-purple-800 to-orange-600 text-white py-20">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <Star className="h-16 w-16 text-orange-300" fill="currentColor" />
              <div className="absolute -top-2 -right-2 h-6 w-6 bg-orange-400 rounded-full animate-pulse"></div>
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-orange-200 bg-clip-text text-transparent">
            Renaissance By Steph
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto">
            Révélez votre potentiel et éclairez votre chemin de vie grâce à mes services de voyance personnalisés
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/services"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-full hover:from-orange-600 hover:to-orange-700 transition-all duration-300 transform hover:scale-105"
            >
              <Calendar className="h-5 w-5 mr-2" />
              Réserver une consultation
            </Link>
            <Link
              to="/blog"
              className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-purple-800 transition-all duration-300"
            >
              Découvrir le blog
            </Link>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg className="w-full h-12" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="white"></path>
          </svg>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Mes Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Chaque consultation est unique et adaptée à vos besoins. Découvrez mes différents services pour vous accompagner sur votre chemin spirituel.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="group">
                <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border border-gray-100 group-hover:border-purple-200 transform group-hover:-translate-y-2">
                  <div className="text-purple-600 mb-4 group-hover:text-orange-500 transition-colors duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <p className="text-lg font-semibold text-orange-600">{service.price}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-700 text-white font-semibold rounded-full hover:from-purple-700 hover:to-purple-800 transition-all duration-300 transform hover:scale-105"
            >
              Voir tous les services
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">À propos de Stephanie</h2>
              <div className="space-y-4 text-gray-600 text-lg">
                <p>
                  Bienvenue dans mon univers spirituel ! Je suis Stephanie, praticienne en arts divinatoires et énergétiques depuis plus de 10 ans.
                </p>
                <p>
                  Mon approche bienveillante et intuitive vous accompagne dans la découverte de votre chemin de vie. Chaque consultation est un moment d'échange privilégié où je mets toute mon expérience à votre service.
                </p>
                <p>
                  Que ce soit par le tirage de cartes, le reiki, le pendule ou les soins énergétiques, mon objectif est de vous apporter clarté, réconfort et guidance dans vos questionnements.
                </p>
              </div>
              <div className="mt-8">
                <Link
                  to="/contact"
                  className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-lg hover:from-orange-600 hover:to-orange-700 transition-all duration-300"
                >
                  Me contacter
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-purple-400 to-orange-400 rounded-3xl p-1">
                <div className="bg-white rounded-3xl p-8">
                  <div className="flex items-center justify-center h-64">
                    <div className="text-center">
                      <Sparkles className="h-16 w-16 text-purple-600 mx-auto mb-4" />
                      <p className="text-gray-600 italic">
                        "La voyance est un art qui demande intuition, empathie et respect"
                      </p>
                      <p className="text-sm text-gray-500 mt-2">- Stephanie</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-700 to-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Prêt(e) à découvrir votre avenir ?</h2>
          <p className="text-xl mb-8 text-gray-100 max-w-3xl mx-auto">
            Réservez dès maintenant votre consultation personnalisée et laissez-moi vous guider vers la clarté et la sérénité.
          </p>
          <Link
            to="/services"
            className="inline-flex items-center px-8 py-4 bg-white text-purple-700 font-semibold rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
          >
            <Calendar className="h-5 w-5 mr-2" />
            Réserver maintenant
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;