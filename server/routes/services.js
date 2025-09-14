import express from 'express';
import Service from '../models/Service.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// Obtenir tous les services actifs (public)
router.get('/', async (req, res) => {
  try {
    const services = await Service.find({ isActive: true })
      .sort({ createdAt: -1 });
    
    res.json(services);
  } catch (error) {
    console.error('Erreur récupération services:', error);
    res.status(500).json({ message: 'Erreur lors de la récupération des services' });
  }
});

// Obtenir un service par slug (public)
router.get('/:slug', async (req, res) => {
  try {
    const service = await Service.findOne({ 
      slug: req.params.slug, 
      isActive: true 
    });
    
    if (!service) {
      return res.status(404).json({ message: 'Service non trouvé' });
    }
    
    res.json(service);
  } catch (error) {
    console.error('Erreur récupération service:', error);
    res.status(500).json({ message: 'Erreur lors de la récupération du service' });
  }
});

// ROUTES ADMIN

// Obtenir tous les services (admin)
router.get('/admin/all', authenticate, requireAdmin, async (req, res) => {
  try {
    const services = await Service.find()
      .sort({ createdAt: -1 });
    
    res.json(services);
  } catch (error) {
    console.error('Erreur récupération services admin:', error);
    res.status(500).json({ message: 'Erreur lors de la récupération des services' });
  }
});

// Créer un nouveau service (admin)
router.post('/admin', authenticate, requireAdmin, async (req, res) => {
  try {
    const serviceData = req.body;
    
    // Générer le slug à partir du nom
    serviceData.slug = serviceData.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    
    const service = new Service(serviceData);
    await service.save();
    
    res.status(201).json({
      message: 'Service créé avec succès',
      service
    });
  } catch (error) {
    console.error('Erreur création service:', error);
    res.status(500).json({ message: 'Erreur lors de la création du service' });
  }
});

// Mettre à jour un service (admin)
router.put('/admin/:id', authenticate, requireAdmin, async (req, res) => {
  try {
    const serviceData = req.body;
    
    // Régénérer le slug si le nom a changé
    if (serviceData.name) {
      serviceData.slug = serviceData.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    }
    
    const service = await Service.findByIdAndUpdate(
      req.params.id,
      serviceData,
      { new: true, runValidators: true }
    );
    
    if (!service) {
      return res.status(404).json({ message: 'Service non trouvé' });
    }
    
    res.json({
      message: 'Service mis à jour avec succès',
      service
    });
  } catch (error) {
    console.error('Erreur mise à jour service:', error);
    res.status(500).json({ message: 'Erreur lors de la mise à jour du service' });
  }
});

// Supprimer un service (admin)
router.delete('/admin/:id', authenticate, requireAdmin, async (req, res) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    
    if (!service) {
      return res.status(404).json({ message: 'Service non trouvé' });
    }
    
    res.json({ message: 'Service supprimé avec succès' });
  } catch (error) {
    console.error('Erreur suppression service:', error);
    res.status(500).json({ message: 'Erreur lors de la suppression du service' });
  }
});

// Upload d'image pour un service (admin)
router.post('/admin/:id/upload', authenticate, requireAdmin, upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Aucun fichier uploadé' });
    }
    
    const imageUrl = `/uploads/${req.file.filename}`;
    const { alt, isPrimary } = req.body;
    
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ message: 'Service non trouvé' });
    }
    
    // Si c'est l'image principale, désactiver les autres
    if (isPrimary === 'true') {
      service.images.forEach(img => img.isPrimary = false);
    }
    
    service.images.push({
      url: imageUrl,
      alt: alt || service.name,
      isPrimary: isPrimary === 'true'
    });
    
    await service.save();
    
    res.json({
      message: 'Image uploadée avec succès',
      imageUrl,
      service
    });
  } catch (error) {
    console.error('Erreur upload image:', error);
    res.status(500).json({ message: 'Erreur lors de l\'upload de l\'image' });
  }
});

export default router;