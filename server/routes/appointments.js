import express from 'express';
import Appointment from '../models/Appointment.js';
import Service from '../models/Service.js';
import { authenticate, requireAdmin, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

// Obtenir les créneaux disponibles pour un service
router.get('/available-slots/:serviceId', async (req, res) => {
  try {
    const { serviceId } = req.params;
    const { date } = req.query;
    
    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({ message: 'Service non trouvé' });
    }
    
    const requestedDate = new Date(date);
    const dayOfWeek = requestedDate.toLocaleLowerCase().split('T')[0];
    const dayName = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'][requestedDate.getDay()];
    
    // Récupérer les créneaux du service pour ce jour
    const availableSlots = service.availableSlots[dayName] || [];
    
    // Récupérer les réservations existantes pour cette date
    const existingAppointments = await Appointment.find({
      service: serviceId,
      appointmentDate: {
        $gte: new Date(date),
        $lt: new Date(new Date(date).getTime() + 24 * 60 * 60 * 1000)
      },
      status: { $in: ['pending', 'confirmed'] }
    });
    
    // Filtrer les créneaux déjà pris
    const bookedTimes = existingAppointments.map(apt => apt.appointmentTime);
    const freeSlots = availableSlots.filter(slot => !bookedTimes.includes(slot));
    
    res.json({
      date,
      availableSlots: freeSlots,
      service: {
        id: service._id,
        name: service.name,
        duration: service.duration,
        price: service.price
      }
    });
  } catch (error) {
    console.error('Erreur créneaux disponibles:', error);
    res.status(500).json({ message: 'Erreur lors de la récupération des créneaux' });
  }
});

// Créer une réservation
router.post('/', optionalAuth, async (req, res) => {
  try {
    const {
      serviceId,
      appointmentDate,
      appointmentTime,
      customerInfo,
      notes
    } = req.body;
    
    // Vérifier que le service existe
    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({ message: 'Service non trouvé' });
    }
    
    // Vérifier que le créneau est disponible
    const existingAppointment = await Appointment.findOne({
      service: serviceId,
      appointmentDate: new Date(appointmentDate),
      appointmentTime,
      status: { $in: ['pending', 'confirmed'] }
    });
    
    if (existingAppointment) {
      return res.status(400).json({ message: 'Ce créneau n\'est plus disponible' });
    }
    
    // Créer la réservation
    const appointment = new Appointment({
      user: req.user?._id || null,
      service: serviceId,
      appointmentDate: new Date(appointmentDate),
      appointmentTime,
      customerInfo,
      payment: {
        amount: service.price,
        status: 'pending'
      },
      notes: {
        customer: notes?.customer || ''
      }
    });
    
    await appointment.save();
    await appointment.populate('service');
    
    res.status(201).json({
      message: 'Réservation créée avec succès',
      appointment
    });
  } catch (error) {
    console.error('Erreur création réservation:', error);
    res.status(500).json({ message: 'Erreur lors de la création de la réservation' });
  }
});

// Obtenir les réservations de l'utilisateur connecté
router.get('/my-appointments', authenticate, async (req, res) => {
  try {
    const appointments = await Appointment.find({ user: req.user._id })
      .populate('service')
      .sort({ appointmentDate: -1 });
    
    res.json(appointments);
  } catch (error) {
    console.error('Erreur récupération réservations:', error);
    res.status(500).json({ message: 'Erreur lors de la récupération des réservations' });
  }
});

// ROUTES ADMIN

// Obtenir toutes les réservations (admin)
router.get('/admin/all', authenticate, requireAdmin, async (req, res) => {
  try {
    const { status, date, page = 1, limit = 20 } = req.query;
    
    let query = {};
    
    if (status) {
      query.status = status;
    }
    
    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(startDate.getTime() + 24 * 60 * 60 * 1000);
      query.appointmentDate = { $gte: startDate, $lt: endDate };
    }
    
    const appointments = await Appointment.find(query)
      .populate('service')
      .populate('user', 'firstName lastName email')
      .sort({ appointmentDate: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await Appointment.countDocuments(query);
    
    res.json({
      appointments,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Erreur récupération réservations admin:', error);
    res.status(500).json({ message: 'Erreur lors de la récupération des réservations' });
  }
});

// Mettre à jour le statut d'une réservation (admin)
router.put('/admin/:id/status', authenticate, requireAdmin, async (req, res) => {
  try {
    const { status, adminNotes } = req.body;
    
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { 
        status,
        'notes.admin': adminNotes
      },
      { new: true }
    ).populate('service');
    
    if (!appointment) {
      return res.status(404).json({ message: 'Réservation non trouvée' });
    }
    
    res.json({
      message: 'Statut mis à jour avec succès',
      appointment
    });
  } catch (error) {
    console.error('Erreur mise à jour statut:', error);
    res.status(500).json({ message: 'Erreur lors de la mise à jour du statut' });
  }
});

export default router;