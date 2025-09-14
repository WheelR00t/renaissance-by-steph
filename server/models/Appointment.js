import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Appointment = sequelize.define('Appointment', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'Users',
      key: 'id'
    }
  },
  serviceId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Services',
      key: 'id'
    }
  },
  customerInfo: {
    type: DataTypes.JSON,
    allowNull: false,
    validate: {
      notEmpty: true
    }
  },
  appointmentDate: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },
  appointmentTime: {
    type: DataTypes.STRING,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('pending', 'confirmed', 'completed', 'cancelled', 'no-show'),
    defaultValue: 'pending'
  },
  payment: {
    type: DataTypes.JSON,
    defaultValue: {
      status: 'pending',
      method: null,
      amount: 0,
      transactionId: null,
      paidAt: null
    }
  },
  notes: {
    type: DataTypes.JSON,
    defaultValue: {
      customer: '',
      admin: ''
    }
  },
  reminders: {
    type: DataTypes.JSON,
    defaultValue: {
      sent24h: false,
      sent2h: false
    }
  }
});

export default Appointment;