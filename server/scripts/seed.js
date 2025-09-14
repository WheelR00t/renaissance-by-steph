import dotenv from 'dotenv';
import { testConnection, syncDatabase, User, Service, BlogPost } from '../models/index.js';

dotenv.config();

const seedData = async () => {
  try {
    // Connexion à SQLite
    await testConnection();
    await syncDatabase();
    console.log('✅ Connexion à SQLite réussie');

    // Nettoyer les données existantes
    await User.destroy({ where: {} });
    await Service.destroy({ where: {} });
    await BlogPost.destroy({ where: {} });
    console.log('🧹 Données existantes supprimées');

    // Créer l'utilisateur admin (Stephanie)
    const adminUser = await User.create({
      firstName: 'Stephanie',
      lastName: 'Renaissance',
      email: 'stephanie@renaissance-steph.fr',
      password: 'admin123', // Sera hashé automatiquement
      isAdmin: true,
      phone: '+33 6 12 34 56 78'
    });
    console.log('👤 Utilisateur admin créé');

    // Créer les services
    const services = [
      {
        name: 'Tirage de Cartes',
        slug: 'tirage-de-cartes',
        description: 'Plongez dans l\'univers mystique des cartes pour révéler les messages cachés de votre destinée. Mes tirages personnalisés vous apportent des réponses précises sur l\'amour, le travail, la santé et votre évolution spirituelle.',
        shortDescription: 'Découvrez votre avenir grâce aux cartes de tarot et d\'oracle',
        price: 35,
        duration: 30,
        category: 'tirage-cartes',
        images: [{
          url: 'https://images.pexels.com/photos/5980856/pexels-photo-5980856.jpeg?auto=compress&cs=tinysrgb&w=800',
          alt: 'Tirage de cartes de tarot',
          isPrimary: true
        }],
        includes: [
          'Tirage personnalisé selon votre question',
          'Interprétation détaillée des cartes',
          'Conseils et guidance spirituelle',
          'Support de suivi par email'
        ],
        availableSlots: {
          monday: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
          tuesday: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
          wednesday: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
          thursday: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
          friday: ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00'],
          saturday: ['10:00', '11:00', '14:00', '15:00'],
          sunday: []
        }
      },
      {
        name: 'Reiki',
        slug: 'reiki',
        description: 'Laissez-vous porter par cette technique de soins énergétiques japonaise qui rééquilibre vos chakras et libère les blocages. Une expérience profonde de détente et de régénération pour votre corps et votre esprit.',
        shortDescription: 'Séances de guérison énergétique pour harmoniser votre être',
        price: 60,
        duration: 60,
        category: 'reiki',
        images: [{
          url: 'https://images.pexels.com/photos/3823488/pexels-photo-3823488.jpeg?auto=compress&cs=tinysrgb&w=800',
          alt: 'Séance de Reiki',
          isPrimary: true
        }],
        includes: [
          'Séance de Reiki traditionnel',
          'Rééquilibrage des chakras',
          'Nettoyage énergétique',
          'Conseils pour maintenir l\'harmonie'
        ],
        availableSlots: {
          monday: ['09:00', '11:00', '14:00', '16:00'],
          tuesday: ['09:00', '11:00', '14:00', '16:00'],
          wednesday: ['09:00', '11:00', '14:00', '16:00'],
          thursday: ['09:00', '11:00', '14:00', '16:00'],
          friday: ['09:00', '11:00', '14:00', '16:00'],
          saturday: ['10:00', '14:00'],
          sunday: []
        }
      },
      {
        name: 'Pendule',
        slug: 'pendule',
        description: 'Le pendule est un outil de divination ancestral qui permet d\'obtenir des réponses claires et directes. Idéal pour les décisions importantes ou pour retrouver des objets perdus.',
        shortDescription: 'Réponses précises à vos questions grâce à la radiesthésie',
        price: 25,
        duration: 20,
        category: 'pendule',
        images: [{
          url: 'https://images.pexels.com/photos/8815992/pexels-photo-8815992.jpeg?auto=compress&cs=tinysrgb&w=800',
          alt: 'Séance de pendule',
          isPrimary: true
        }],
        includes: [
          'Séance de radiesthésie au pendule',
          'Questions/réponses personnalisées',
          'Recherche d\'objets ou de personnes',
          'Guidance pour vos décisions'
        ],
        availableSlots: {
          monday: ['09:00', '09:30', '10:00', '10:30', '11:00', '14:00', '14:30', '15:00', '15:30', '16:00'],
          tuesday: ['09:00', '09:30', '10:00', '10:30', '11:00', '14:00', '14:30', '15:00', '15:30', '16:00'],
          wednesday: ['09:00', '09:30', '10:00', '10:30', '11:00', '14:00', '14:30', '15:00', '15:30', '16:00'],
          thursday: ['09:00', '09:30', '10:00', '10:30', '11:00', '14:00', '14:30', '15:00', '15:30', '16:00'],
          friday: ['09:00', '09:30', '10:00', '10:30', '11:00', '14:00', '14:30', '15:00', '15:30', '16:00'],
          saturday: ['10:00', '10:30', '11:00', '14:00', '14:30', '15:00'],
          sunday: []
        }
      },
      {
        name: 'Guérison',
        slug: 'guerison',
        description: 'Séances de guérison holistique combinant plusieurs techniques énergétiques pour vous libérer des traumatismes, des peurs et des blocages qui entravent votre épanouissement.',
        shortDescription: 'Soins énergétiques pour libérer les blocages',
        price: 70,
        duration: 90,
        category: 'guerison',
        images: [{
          url: 'https://images.pexels.com/photos/3823495/pexels-photo-3823495.jpeg?auto=compress&cs=tinysrgb&w=800',
          alt: 'Séance de guérison énergétique',
          isPrimary: true
        }],
        includes: [
          'Diagnostic énergétique complet',
          'Soins de libération des blocages',
          'Techniques de guérison holistique',
          'Programme de suivi personnalisé'
        ],
        availableSlots: {
          monday: ['09:00', '11:00', '14:00'],
          tuesday: ['09:00', '11:00', '14:00'],
          wednesday: ['09:00', '11:00', '14:00'],
          thursday: ['09:00', '11:00', '14:00'],
          friday: ['09:00', '11:00', '14:00'],
          saturday: ['10:00', '14:00'],
          sunday: []
        }
      }
    ];

    for (const serviceData of services) {
      await Service.create(serviceData);
    }
    console.log('🔮 Services créés');

    // Créer quelques articles de blog
    const blogPosts = [
      {
        title: 'Les Bienfaits du Reiki : Une Approche Holistique de la Guérison',
        slug: 'bienfaits-reiki-approche-holistique-guerison',
        excerpt: 'Découvrez comment le Reiki peut transformer votre bien-être physique et émotionnel grâce à cette technique ancestrale japonaise.',
        content: `
          <p>Le Reiki est bien plus qu'une simple technique de relaxation. Cette pratique énergétique japonaise, développée par Mikao Usui au début du 20ème siècle, offre une approche holistique de la guérison qui agit sur tous les plans de l'être.</p>
          
          <h2>Qu'est-ce que le Reiki ?</h2>
          <p>Le terme "Reiki" signifie littéralement "énergie vitale universelle". Cette pratique consiste à canaliser l'énergie universelle à travers les mains pour rééquilibrer les centres énergétiques du corps, appelés chakras.</p>
          
          <h2>Les Bienfaits du Reiki</h2>
          <ul>
            <li><strong>Réduction du stress et de l'anxiété</strong> : Le Reiki favorise un état de relaxation profonde</li>
            <li><strong>Amélioration du sommeil</strong> : Les séances aident à retrouver un sommeil réparateur</li>
            <li><strong>Renforcement du système immunitaire</strong> : L'équilibrage énergétique stimule les défenses naturelles</li>
            <li><strong>Soulagement des douleurs</strong> : Particulièrement efficace pour les tensions musculaires</li>
          </ul>
          
          <p>Lors de mes séances, je crée un environnement paisible où vous pouvez vous abandonner complètement à cette énergie bienfaisante. Chaque session est unique et adaptée à vos besoins spécifiques.</p>
        `,
        authorId: adminUser.id,
        category: 'bien-etre',
        tags: ['reiki', 'guérison', 'énergie', 'bien-être'],
        isPublished: true,
        publishedAt: new Date(),
        featuredImage: {
          url: 'https://images.pexels.com/photos/3823488/pexels-photo-3823488.jpeg?auto=compress&cs=tinysrgb&w=800',
          alt: 'Séance de Reiki'
        }
      },
      {
        title: 'Comment Interpréter les Cartes de Tarot : Guide pour Débutants',
        slug: 'comment-interpreter-cartes-tarot-guide-debutants',
        excerpt: 'Apprenez les bases de l\'interprétation des cartes de tarot et découvrez comment cette pratique millénaire peut éclairer votre chemin.',
        content: `
          <p>Le tarot est un art divinatoire fascinant qui permet d'explorer les mystères de l'existence et d'obtenir des guidance précieuses pour notre vie quotidienne.</p>
          
          <h2>Les Bases du Tarot</h2>
          <p>Un jeu de tarot traditionnel comprend 78 cartes divisées en deux groupes :</p>
          <ul>
            <li><strong>Les Arcanes Majeurs</strong> (22 cartes) : Représentent les grandes étapes de la vie</li>
            <li><strong>Les Arcanes Mineurs</strong> (56 cartes) : Reflètent les situations du quotidien</li>
          </ul>
          
          <h2>Mes Conseils pour une Lecture Réussie</h2>
          <p>Lors de mes consultations, j'accorde une attention particulière à :</p>
          <ul>
            <li>L'intention et la formulation de votre question</li>
            <li>L'énergie du moment présent</li>
            <li>Les symboles et leur résonance avec votre situation</li>
            <li>L'interprétation intuitive au-delà des significations traditionnelles</li>
          </ul>
          
          <p>Chaque tirage est unique et raconte votre histoire personnelle. Mon rôle est de vous accompagner dans cette découverte avec bienveillance et respect.</p>
        `,
        authorId: adminUser.id,
        category: 'voyance',
        tags: ['tarot', 'cartes', 'divination', 'spiritualité'],
        isPublished: true,
        publishedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // Il y a 7 jours
        featuredImage: {
          url: 'https://images.pexels.com/photos/5980856/pexels-photo-5980856.jpeg?auto=compress&cs=tinysrgb&w=800',
          alt: 'Cartes de tarot'
        }
      }
    ];

    for (const postData of blogPosts) {
      await BlogPost.create(postData);
    }
    console.log('📝 Articles de blog créés');

    console.log('\n🎉 Données de test créées avec succès !');
    console.log('\n📋 Informations de connexion admin :');
    console.log('Email: stephanie@renaissance-steph.fr');
    console.log('Mot de passe: admin123');
    
  } catch (error) {
    console.error('❌ Erreur lors de la création des données:', error);
  } finally {
    console.log('✅ Processus terminé');
    process.exit(0);
  }
};

seedData();