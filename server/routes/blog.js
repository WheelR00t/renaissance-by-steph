import express from 'express';
import BlogPost from '../models/BlogPost.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// Obtenir tous les articles publiés (public)
router.get('/', async (req, res) => {
  try {
    const { category, page = 1, limit = 10, search } = req.query;
    
    let query = { isPublished: true };
    
    if (category) {
      query.category = category;
    }
    
    if (search) {
      query.$text = { $search: search };
    }
    
    const posts = await BlogPost.find(query)
      .populate('author', 'firstName lastName')
      .sort({ publishedAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await BlogPost.countDocuments(query);
    
    res.json({
      posts,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Erreur récupération articles:', error);
    res.status(500).json({ message: 'Erreur lors de la récupération des articles' });
  }
});

// Obtenir un article par slug (public)
router.get('/:slug', async (req, res) => {
  try {
    const post = await BlogPost.findOne({ 
      slug: req.params.slug, 
      isPublished: true 
    }).populate('author', 'firstName lastName');
    
    if (!post) {
      return res.status(404).json({ message: 'Article non trouvé' });
    }
    
    // Incrémenter le compteur de vues
    post.views += 1;
    await post.save();
    
    res.json(post);
  } catch (error) {
    console.error('Erreur récupération article:', error);
    res.status(500).json({ message: 'Erreur lors de la récupération de l\'article' });
  }
});

// ROUTES ADMIN

// Obtenir tous les articles (admin)
router.get('/admin/all', authenticate, requireAdmin, async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    
    let query = {};
    
    if (status === 'published') {
      query.isPublished = true;
    } else if (status === 'draft') {
      query.isPublished = false;
    }
    
    const posts = await BlogPost.find(query)
      .populate('author', 'firstName lastName')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await BlogPost.countDocuments(query);
    
    res.json({
      posts,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Erreur récupération articles admin:', error);
    res.status(500).json({ message: 'Erreur lors de la récupération des articles' });
  }
});

// Créer un nouvel article (admin)
router.post('/admin', authenticate, requireAdmin, async (req, res) => {
  try {
    const postData = {
      ...req.body,
      author: req.user._id
    };
    
    // Générer le slug à partir du titre
    postData.slug = postData.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    
    // Si l'article est publié, définir la date de publication
    if (postData.isPublished) {
      postData.publishedAt = new Date();
    }
    
    const post = new BlogPost(postData);
    await post.save();
    await post.populate('author', 'firstName lastName');
    
    res.status(201).json({
      message: 'Article créé avec succès',
      post
    });
  } catch (error) {
    console.error('Erreur création article:', error);
    res.status(500).json({ message: 'Erreur lors de la création de l\'article' });
  }
});

// Mettre à jour un article (admin)
router.put('/admin/:id', authenticate, requireAdmin, async (req, res) => {
  try {
    const postData = req.body;
    
    // Régénérer le slug si le titre a changé
    if (postData.title) {
      postData.slug = postData.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    }
    
    // Gérer la date de publication
    const existingPost = await BlogPost.findById(req.params.id);
    if (postData.isPublished && !existingPost.isPublished) {
      postData.publishedAt = new Date();
    } else if (!postData.isPublished) {
      postData.publishedAt = null;
    }
    
    const post = await BlogPost.findByIdAndUpdate(
      req.params.id,
      postData,
      { new: true, runValidators: true }
    ).populate('author', 'firstName lastName');
    
    if (!post) {
      return res.status(404).json({ message: 'Article non trouvé' });
    }
    
    res.json({
      message: 'Article mis à jour avec succès',
      post
    });
  } catch (error) {
    console.error('Erreur mise à jour article:', error);
    res.status(500).json({ message: 'Erreur lors de la mise à jour de l\'article' });
  }
});

// Supprimer un article (admin)
router.delete('/admin/:id', authenticate, requireAdmin, async (req, res) => {
  try {
    const post = await BlogPost.findByIdAndDelete(req.params.id);
    
    if (!post) {
      return res.status(404).json({ message: 'Article non trouvé' });
    }
    
    res.json({ message: 'Article supprimé avec succès' });
  } catch (error) {
    console.error('Erreur suppression article:', error);
    res.status(500).json({ message: 'Erreur lors de la suppression de l\'article' });
  }
});

// Upload d'image pour un article (admin)
router.post('/admin/upload-image', authenticate, requireAdmin, upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Aucun fichier uploadé' });
    }
    
    const imageUrl = `/uploads/${req.file.filename}`;
    
    res.json({
      message: 'Image uploadée avec succès',
      imageUrl
    });
  } catch (error) {
    console.error('Erreur upload image:', error);
    res.status(500).json({ message: 'Erreur lors de l\'upload de l\'image' });
  }
});

export default router;