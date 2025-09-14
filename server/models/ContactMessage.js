import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const ContactMessage = sequelize.define('ContactMessage', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true
    }
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      isEmail: true
    }
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: true
  },
  subject: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true
    }
  },
  message: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  isRead: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  isReplied: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  reply: {
    type: DataTypes.JSON,
    allowNull: true
  },
  source: {
    type: DataTypes.ENUM('website', 'phone', 'email', 'social'),
    defaultValue: 'website'
  }
});

export default ContactMessage;