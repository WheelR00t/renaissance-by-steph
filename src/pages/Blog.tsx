import React, { useState, useEffect } from 'react';
import { Calendar, User, ArrowRight, Search } from 'lucide-react';
import { Link } from 'react-router-dom';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  imageUrl?: string;
  isPublished: boolean;
  authorId: string;
  createdAt: string;
  updatedAt: string;
}

const Blog = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // Données de démonstration
  const demoBlogs: BlogPost[] = [
    {
      id: '1',
      title: 'Les Mystères du Tarot : Guide pour Débutants',
      excerpt: 'Découvrez l\'art ancestral du tarot et apprenez à interpréter les cartes pour éclairer votre chemin de vie.',
      content: 'Le tarot est un outil de divination fascinant...',
      imageUrl: 'https://images.pexels.com/photos/5980856/pexels-photo-5980856.jpeg?auto=compress&cs=tinysrgb&w=800',
      isPublished: true,
      authorId: 'stephanie',
      createdAt: '2025-01-15T10:00:00Z',
      updatedAt: '2025-01-15T10:00:00Z'
    },
    {
      id: '2',
      title: 'Le Reiki : Harmoniser Votre Énergie Vitale',
      excerpt: 'Explorez les bienfaits du Reiki et comment cette pratique peut transformer votre bien-être physique et spirituel.',
      content: 'Le Reiki est une technique de guérison énergétique...',
      imageUrl: 'https://images.pexels.com/photos/3823488/pexels-photo-3823488.jpeg?auto=compress&cs=tinysrgb&w=800',
      isPublished: true,
      authorId: 'stephanie',
      createdAt: '2025-01-12T14:30:00Z',
      updatedAt: '2025-01-12T14:30:00Z'
    },
    {
      id: '3',
      title: 'Pendule et Radiesthésie : Trouver les Réponses',
      excerpt: 'Apprenez à utiliser le pendule pour obtenir des réponses précises à vos questions les plus importantes.',
      content: 'La radiesthésie avec le pendule est un art...',
      imageUrl: 'https://images.pexels.com/photos/8815992/pexels-photo-8815992.jpeg?auto=compress&cs=tinysrgb&w=800',
      isPublished: true,
      authorId: 'stephanie',
      createdAt: '2025-01-10T09:15:00Z',
      updatedAt: '2025-01-10T09:15:00Z'
    }
  ];

  useEffect(() => {
    // Simuler le chargement des articles
    setTimeout(() => {
      setPosts(demoBlogs);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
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
          <p className="text-gray-600">Chargement des articles...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Blog Spirituel
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Découvrez mes conseils, réflexions et guides sur la voyance, 
            l'énergétique et le développement spirituel.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Rechercher un article..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <article key={post.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <Calendar className="h-4 w-4 mr-2" />
                  <span>{formatDate(post.createdAt)}</span>
                  <User className="h-4 w-4 ml-4 mr-2" />
                  <span>Stephanie</span>
                </div>

                <h2 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-purple-600 transition-colors duration-200">
                  {post.title}
                </h2>

                <p className="text-gray-600 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>

                <Link
                  to={`/blog/${post.id}`}
                  className="inline-flex items-center text-purple-600 hover:text-orange-500 font-medium transition-colors duration-200"
                >
                  Lire la suite
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* No Results */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Aucun article trouvé pour "{searchTerm}"</p>
          </div>
        )}

        {/* Newsletter CTA */}
        <div className="mt-16 bg-gradient-to-r from-purple-100 to-orange-100 rounded-2xl p-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Restez Connecté(e) à l'Univers Spirituel
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Recevez mes derniers articles, conseils spirituels et offres spéciales 
            directement dans votre boîte email.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Votre adresse email"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
            <button className="bg-gradient-to-r from-purple-600 to-orange-500 text-white px-6 py-3 rounded-lg hover:from-purple-700 hover:to-orange-600 transition-all duration-300 font-semibold">
              S'abonner
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;