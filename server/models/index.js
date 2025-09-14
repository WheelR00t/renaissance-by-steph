import { sequelize } from '../config/database.js';
import User from './User.js';
import Service from './Service.js';
import Appointment from './Appointment.js';
import BlogPost from './BlogPost.js';
import ContactMessage from './ContactMessage.js';

// Définir les associations
User.hasMany(Appointment, { foreignKey: 'userId', as: 'appointments' });
Appointment.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Service.hasMany(Appointment, { foreignKey: 'serviceId', as: 'appointments' });
Appointment.belongsTo(Service, { foreignKey: 'serviceId', as: 'service' });

User.hasMany(BlogPost, { foreignKey: 'authorId', as: 'blogPosts' });
BlogPost.belongsTo(User, { foreignKey: 'authorId', as: 'author' });

// Synchroniser les modèles avec la base de données
const syncDatabase = async () => {
  try {
    await sequelize.sync({ alter: true });
    console.log('✅ Base de données SQLite synchronisée');
  } catch (error) {
    console.error('❌ Erreur synchronisation base de données:', error);
  }
};

export {
  sequelize,
  testConnection,
  syncDatabase,
  User,
  Service,
  Appointment,
  BlogPost,
  ContactMessage,
};