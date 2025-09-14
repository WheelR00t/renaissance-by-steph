# Renaissance By Steph - Site de Voyance

Site web professionnel pour les services de voyance de Stephanie, incluant réservation en ligne, blog et interface d'administration.

## 🚀 Technologies Utilisées

### Frontend
- **React 18** avec TypeScript
- **Tailwind CSS** pour le design
- **React Router** pour la navigation
- **Lucide React** pour les icônes
- **Vite** comme bundler

### Backend
- **Node.js** avec Express
- **MongoDB** avec Mongoose
- **JWT** pour l'authentification
- **Multer** pour l'upload de fichiers
- **Nodemailer** pour les emails
- **Stripe** pour les paiements

## 📋 Prérequis

- **Node.js** (version 18 ou supérieure)
- **MongoDB** (version 5 ou supérieure)
- **npm** ou **yarn**

## 🛠️ Installation

### 1. Cloner le projet
```bash
git clone <url-du-repo>
cd renaissance-by-steph
```

### 2. Installation des dépendances

#### Frontend
```bash
npm install
```

#### Backend
```bash
cd server
npm install
```

### 3. Configuration de l'environnement

#### Backend
Créer le fichier `server/.env` basé sur `server/.env.example` :

```bash
cd server
cp .env.example .env
```

Modifier les variables dans `.env` :
```env
# Base de données MongoDB
MONGODB_URI=mongodb://localhost:27017/renaissance_db

# JWT Secret (générez une clé sécurisée)
JWT_SECRET=votre_jwt_secret_tres_securise_ici

# Configuration Email
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=votre_email@gmail.com
EMAIL_PASS=votre_mot_de_passe_app

# Configuration Stripe (mode test)
STRIPE_SECRET_KEY=sk_test_votre_cle_stripe_test

# Port du serveur
PORT=5000

# URL du frontend
FRONTEND_URL=http://localhost:5173
```

## 🚀 Démarrage en Local

### 1. Démarrer MongoDB
```bash
# Sur Ubuntu/Debian
sudo systemctl start mongod

# Sur macOS avec Homebrew
brew services start mongodb-community

# Ou directement
mongod
```

### 2. Initialiser la base de données
```bash
cd server
npm run seed
```

### 3. Démarrer le backend
```bash
cd server
npm run dev
```

### 4. Démarrer le frontend
```bash
# Dans un nouveau terminal, à la racine du projet
npm run dev
```

## 🔧 Déploiement sur Raspberry Pi

### 1. Préparer le Raspberry Pi

#### Installer Node.js
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

#### Installer MongoDB
```bash
# Ajouter la clé GPG MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -

# Ajouter le repository
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list

# Installer MongoDB
sudo apt-get update
sudo apt-get install -y mongodb-org

# Démarrer MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod
```

#### Installer PM2 (gestionnaire de processus)
```bash
sudo npm install -g pm2
```

### 2. Déployer l'application

#### Transférer les fichiers
```bash
# Depuis votre machine de développement
scp -r . pi@votre-raspberry-pi:/home/pi/renaissance-by-steph
```

#### Sur le Raspberry Pi
```bash
cd /home/pi/renaissance-by-steph

# Installer les dépendances
npm install
cd server && npm install && cd ..

# Construire le frontend
npm run build

# Configurer l'environnement
cd server
cp .env.example .env
# Modifier .env avec vos vraies valeurs

# Initialiser la base de données
npm run seed

# Démarrer avec PM2
pm2 start server.js --name "renaissance-api"
pm2 startup
pm2 save
```

### 3. Configurer Nginx (optionnel)

#### Installer Nginx
```bash
sudo apt-get install nginx
```

#### Configuration Nginx
```bash
sudo nano /etc/nginx/sites-available/renaissance
```

```nginx
server {
    listen 80;
    server_name votre-domaine.com;

    # Frontend (fichiers statiques)
    location / {
        root /home/pi/renaissance-by-steph/dist;
        try_files $uri $uri/ /index.html;
    }

    # API Backend
    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Fichiers uploadés
    location /uploads {
        alias /home/pi/renaissance-by-steph/server/uploads;
    }
}
```

#### Activer le site
```bash
sudo ln -s /etc/nginx/sites-available/renaissance /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

## 👤 Comptes par Défaut

Après avoir exécuté `npm run seed` :

**Administrateur (Stephanie)**
- Email: `stephanie@renaissance-steph.fr`
- Mot de passe: `admin123`

## 📁 Structure du Projet

```
renaissance-by-steph/
├── src/                    # Frontend React
│   ├── components/         # Composants réutilisables
│   ├── pages/             # Pages de l'application
│   ├── contexts/          # Contextes React
│   ├── types/             # Types TypeScript
│   └── config/            # Configuration
├── server/                # Backend Node.js
│   ├── models/            # Modèles MongoDB
│   ├── routes/            # Routes API
│   ├── middleware/        # Middlewares
│   ├── scripts/           # Scripts utilitaires
│   └── uploads/           # Fichiers uploadés
└── README.md
```

## 🔐 Sécurité

- Authentification JWT
- Hashage des mots de passe avec bcrypt
- Validation des données côté serveur
- Protection CORS
- Upload de fichiers sécurisé
- Variables d'environnement pour les secrets

## 📧 Configuration Email

Pour recevoir les notifications de contact et envoyer des réponses :

1. Utiliser un compte Gmail avec un mot de passe d'application
2. Activer l'authentification à deux facteurs
3. Générer un mot de passe d'application
4. Utiliser ce mot de passe dans `EMAIL_PASS`

## 💳 Configuration des Paiements

### Stripe (Recommandé)
1. Créer un compte sur [Stripe](https://stripe.com)
2. Récupérer les clés API de test
3. Configurer les webhooks pour les confirmations de paiement

### PayPal
1. Créer un compte développeur [PayPal](https://developer.paypal.com)
2. Créer une application sandbox
3. Récupérer les identifiants client

## 🐛 Dépannage

### MongoDB ne démarre pas
```bash
sudo systemctl status mongod
sudo journalctl -u mongod
```

### Port déjà utilisé
```bash
# Trouver le processus utilisant le port
sudo lsof -i :5000
# Tuer le processus
sudo kill -9 <PID>
```

### Permissions de fichiers
```bash
# Donner les bonnes permissions
sudo chown -R pi:pi /home/pi/renaissance-by-steph
chmod -R 755 /home/pi/renaissance-by-steph
```

## 📞 Support

Pour toute question ou problème :
- Email: stephanie@renaissance-steph.fr
- Vérifier les logs : `pm2 logs renaissance-api`
- Redémarrer l'application : `pm2 restart renaissance-api`

## 🔄 Mises à Jour

```bash
# Arrêter l'application
pm2 stop renaissance-api

# Mettre à jour le code
git pull origin main

# Réinstaller les dépendances si nécessaire
npm install
cd server && npm install && cd ..

# Reconstruire le frontend
npm run build

# Redémarrer
pm2 start renaissance-api
```