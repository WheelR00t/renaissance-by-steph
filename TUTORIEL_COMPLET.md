# 🌟 TUTORIEL COMPLET - Renaissance By Steph

## 📋 ÉTAPE 1 : PRÉPARATION DU DOSSIER

```bash
# 1. Créer le dossier principal
mkdir ~/renaissance-by-steph
cd ~/renaissance-by-steph

# 2. Initialiser Git
git init
```

## 📁 ÉTAPE 2 : STRUCTURE DES DOSSIERS

Votre structure finale sera :
```
renaissance-by-steph/
├── .env                    ← Configuration FRONTEND
├── package.json           ← Dépendances FRONTEND
├── src/                   ← Code FRONTEND (React)
├── server/                ← Dossier BACKEND
│   ├── .env              ← Configuration BACKEND
│   ├── package.json      ← Dépendances BACKEND
│   ├── server.js         ← Serveur principal
│   ├── config/           ← Configuration base de données
│   ├── models/           ← Modèles de données
│   ├── routes/           ← Routes API
│   ├── middleware/       ← Middlewares
│   ├── scripts/          ← Scripts utilitaires
│   └── database/         ← Base de données SQLite (créé automatiquement)
└── README.md
```

## 🔧 ÉTAPE 3 : CRÉATION DES FICHIERS DE BASE

### 3.1 - Package.json FRONTEND (racine)
```bash
# Créer le package.json frontend
cat > package.json << 'EOF'
{
  "name": "renaissance-by-steph-frontend",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-router-dom": "^6.26.1",
    "lucide-react": "^0.344.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.5",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "^4.3.1",
    "autoprefixer": "^10.4.18",
    "postcss": "^8.4.35",
    "tailwindcss": "^3.4.1",
    "typescript": "^5.5.3",
    "vite": "^5.4.2"
  }
}
EOF
```

### 3.2 - Fichier .env FRONTEND (racine)
```bash
# Créer le .env frontend
cat > .env << 'EOF'
# URL de l'API backend
VITE_API_URL=http://localhost:5000/api

# Clés de paiement (à remplir plus tard si besoin)
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_votre_cle_stripe
VITE_PAYPAL_CLIENT_ID=votre_client_id_paypal
EOF
```

### 3.3 - Créer le dossier server et ses fichiers
```bash
# Créer le dossier server
mkdir server
cd server

# Package.json BACKEND
cat > package.json << 'EOF'
{
  "name": "renaissance-backend",
  "version": "1.0.0",
  "description": "Backend pour Renaissance By Steph",
  "main": "server.js",
  "type": "module",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "seed": "node scripts/seed.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "sqlite3": "^5.1.6",
    "sequelize": "^6.35.0",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.2",
    "multer": "^1.4.5-lts.1",
    "nodemailer": "^6.9.7"
  },
  "devDependencies": {
    "nodemon": "^3.0.1"
  }
}
EOF

# Fichier .env BACKEND
cat > .env << 'EOF'
# Base de données SQLite (fichier local)
DATABASE_PATH=./database/renaissance.db

# JWT Secret (CHANGEZ CETTE VALEUR !)
JWT_SECRET=renaissance_steph_secret_2024_super_secure_changez_moi

# Configuration Email (optionnel pour les tests)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=votre_email@gmail.com
EMAIL_PASS=votre_mot_de_passe_app

# Port du serveur
PORT=5000

# URL du frontend (pour CORS)
FRONTEND_URL=http://localhost:5173

# Environnement
NODE_ENV=development
EOF
```

## 🚀 ÉTAPE 4 : INSTALLATION DES DÉPENDANCES

```bash
# 1. Installer les dépendances BACKEND (vous êtes dans server/)
npm install

# 2. Retourner à la racine et installer les dépendances FRONTEND
cd ..
npm install
```

## 📊 ÉTAPE 5 : INITIALISATION DE LA BASE DE DONNÉES

```bash
# Aller dans le dossier server
cd server

# Créer la base de données et les données de test
npm run seed
```

**Vous devriez voir :**
```
✅ Connexion SQLite réussie
✅ Base de données SQLite synchronisée
🧹 Données existantes supprimées
👤 Utilisateur admin créé
🔮 Services créés
📝 Articles de blog créés
🎉 Données de test créées avec succès !

📋 Informations de connexion admin :
Email: stephanie@renaissance-steph.fr
Mot de passe: admin123
```

## 🌐 ÉTAPE 6 : DÉMARRAGE DU PROJET

### Terminal 1 - BACKEND
```bash
# Dans le dossier server/
cd ~/renaissance-by-steph/server
npm run dev
```

**Vous devriez voir :**
```
✅ Connexion SQLite réussie
✅ Base de données SQLite synchronisée
🚀 Serveur démarré sur le port 5000
🌐 API disponible sur: http://localhost:5000/api
📊 Health check: http://localhost:5000/api/health
```

### Terminal 2 - FRONTEND
```bash
# Dans un NOUVEAU terminal, à la racine
cd ~/renaissance-by-steph
npm run dev
```

**Vous devriez voir :**
```
  VITE v5.4.2  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

## ✅ ÉTAPE 7 : VÉRIFICATION

1. **Backend API** : http://localhost:5000/api/health
2. **Frontend** : http://localhost:5173
3. **Connexion admin** : 
   - Email: stephanie@renaissance-steph.fr
   - Mot de passe: admin123

## 📁 ÉTAPE 8 : GITHUB (OPTIONNEL)

```bash
# À la racine du projet
cd ~/renaissance-by-steph

# Créer .gitignore
cat > .gitignore << 'EOF'
# Dependencies
node_modules/
server/node_modules/

# Environment files
.env
server/.env

# Database
server/database/

# Uploads
server/uploads/

# Build
dist/
build/

# Logs
*.log
npm-debug.log*

# OS
.DS_Store
Thumbs.db
EOF

# Ajouter tous les fichiers
git add .
git commit -m "Initial commit - Renaissance By Steph"

# Créer le repo sur GitHub et le lier
git remote add origin https://github.com/VOTRE_USERNAME/renaissance-by-steph.git
git push -u origin main
```

## 🎯 RÉSUMÉ DES COMMANDES ESSENTIELLES

### Démarrage quotidien :
```bash
# Terminal 1 - Backend
cd ~/renaissance-by-steph/server
npm run dev

# Terminal 2 - Frontend  
cd ~/renaissance-by-steph
npm run dev
```

### Réinitialiser la base de données :
```bash
cd ~/renaissance-by-steph/server
npm run seed
```

## 🔧 DÉPANNAGE

### Problème : Port déjà utilisé
```bash
# Trouver le processus
sudo lsof -i :5000
sudo lsof -i :5173

# Tuer le processus
sudo kill -9 PID_NUMBER
```

### Problème : Base de données corrompue
```bash
cd ~/renaissance-by-steph/server
rm -rf database/
npm run seed
```

## 📞 COMPTES DE TEST

- **Admin** : stephanie@renaissance-steph.fr / admin123
- **Interface admin** : http://localhost:5173/admin

---

**🎉 Votre site Renaissance By Steph est maintenant opérationnel !**