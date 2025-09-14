import express from 'express';
import ContactMessage from '../models/ContactMessage.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';
import nodemailer from 'nodemailer';

const router = express.Router();

// Configuration du transporteur email
const createEmailTransporter = () => {
  return nodemailer.createTransporter({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
};

// Envoyer un message de contact (public)
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;
    
    // Créer le message de contact
    const contactMessage = new ContactMessage({
      name,
      email,
      phone,
      subject,
      message
    });
    
    await contactMessage.save();
    
    // Envoyer une notification email à l'admin (optionnel)
    try {
      const transporter = createEmailTransporter();
      
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER,
        subject: `Nouveau message de contact: ${subject}`,
        html: `
          <h3>Nouveau message de contact</h3>
          <p><strong>Nom:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          ${phone ? `<p><strong>Téléphone:</strong> ${phone}</p>` : ''}
          <p><strong>Sujet:</strong> ${subject}</p>
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, '<br>')}</p>
        `
      });
    } catch (emailError) {
      console.error('Erreur envoi email notification:', emailError);
      // Ne pas faire échouer la requête si l'email ne peut pas être envoyé
    }
    
    res.status(201).json({
      message: 'Message envoyé avec succès. Nous vous répondrons dans les plus brefs délais.'
    });
  } catch (error) {
    console.error('Erreur envoi message contact:', error);
    res.status(500).json({ message: 'Erreur lors de l\'envoi du message' });
  }
});

// ROUTES ADMIN

// Obtenir tous les messages de contact (admin)
router.get('/admin/all', authenticate, requireAdmin, async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    
    let query = {};
    
    if (status === 'read') {
      query.isRead = true;
    } else if (status === 'unread') {
      query.isRead = false;
    }
    
    const messages = await ContactMessage.find(query)
      .populate('reply.sentBy', 'firstName lastName')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await ContactMessage.countDocuments(query);
    
    res.json({
      messages,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Erreur récupération messages admin:', error);
    res.status(500).json({ message: 'Erreur lors de la récupération des messages' });
  }
});

// Marquer un message comme lu (admin)
router.put('/admin/:id/read', authenticate, requireAdmin, async (req, res) => {
  try {
    const message = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { isRead: true },
      { new: true }
    );
    
    if (!message) {
      return res.status(404).json({ message: 'Message non trouvé' });
    }
    
    res.json({
      message: 'Message marqué comme lu',
      contactMessage: message
    });
  } catch (error) {
    console.error('Erreur marquage lu:', error);
    res.status(500).json({ message: 'Erreur lors du marquage du message' });
  }
});

// Répondre à un message (admin)
router.post('/admin/:id/reply', authenticate, requireAdmin, async (req, res) => {
  try {
    const { replyContent } = req.body;
    
    const message = await ContactMessage.findById(req.params.id);
    if (!message) {
      return res.status(404).json({ message: 'Message non trouvé' });
    }
    
    // Envoyer la réponse par email
    const transporter = createEmailTransporter();
    
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: message.email,
      subject: `Re: ${message.subject}`,
      html: `
        <p>Bonjour ${message.name},</p>
        <p>Merci pour votre message. Voici ma réponse :</p>
        <div style="background-color: #f5f5f5; padding: 15px; border-left: 4px solid #8B5CF6;">
          ${replyContent.replace(/\n/g, '<br>')}
        </div>
        <p>Cordialement,<br>Stephanie - Renaissance By Steph</p>
        <hr>
        <p><small>Votre message original :</small></p>
        <p><small>${message.message.replace(/\n/g, '<br>')}</small></p>
      `
    });
    
    // Mettre à jour le message dans la base de données
    message.reply = {
      content: replyContent,
      sentAt: new Date(),
      sentBy: req.user._id
    };
    message.isReplied = true;
    message.isRead = true;
    
    await message.save();
    await message.populate('reply.sentBy', 'firstName lastName');
    
    res.json({
      message: 'Réponse envoyée avec succès',
      contactMessage: message
    });
  } catch (error) {
    console.error('Erreur envoi réponse:', error);
    res.status(500).json({ message: 'Erreur lors de l\'envoi de la réponse' });
  }
});

export default router;