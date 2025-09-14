# 🌟 Guide d'Installation Complet - Renaissance By Steph

## 📋 Prérequis

Avant de commencer, vous devez installer les logiciels suivants sur votre ordinateur :

### 1. Node.js et npm
- Allez sur https://nodejs.org/
- Téléchargez la version LTS (recommandée)
- Installez en suivant les instructions
- Vérifiez l'installation en ouvrant un terminal et tapant :
  ```bash
  node --version
  npm --version
  ```

### 2. Git
- Allez sur https://git-scm.com/
- Téléchargez et installez Git
- Vérifiez l'installation :
  ```bash
  git --version
  ```

### 3. MongoDB
- Allez sur https://www.mongodb.com/try/download/community
- Téléchargez MongoDB Community Server
- Installez en suivant les instructions de votre système d'exploitation

## 🚀 Installation du Projet

### Étape 1 : Cloner le projet depuis GitHub

1. Ouvrez un terminal (Command Prompt sur Windows, Terminal sur Mac/Linux)
2. Naviguez vers le dossier où vous voulez installer le projet :
   ```bash
   cd Desktop  # Par exemple, pour l'installer sur le bureau
   ```
3. Clonez le projet :
   ```bash
   git clone https://github.com/votre-username/renaissance-by-steph.git
   cd renaissance-by-steph
   ```

### Étape 2 : Installation des dépendances

1. **Installation des dépendances du frontend** :
   ```bash
   npm install
   ```

2. **Installation des dépendances du backend** :
   ```bash
   cd server
   npm install
   cd ..
   ```

### Étape 3 : Configuration de l'environnement

1. **Configuration du backend** :
   ```bash
   cd server
   cp .env.example .env
   ```

2. **Modifiez le fichier `.env`** avec vos paramètres :
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/renaissance-steph
   JWT_SECRET=votre-secret-jwt-super-securise
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=votre-email@gmail.com
   EMAIL_PASS=votre-mot-de-passe-app
   STRIPE_SECRET_KEY=sk_test_votre_cle_stripe_test
   PAYPAL_CLIENT_ID=votre_client_id_paypal
   PAYPAL_CLIENT_SECRET=votre_secret_paypal
   ```

3. **Configuration du frontend** :
   ```bash
   cd ..
   cp .env.example .env
   ```

4. **Modifiez le fichier `.env`** :
   ```
   VITE_API_URL=http://localhost:5000/api
   VITE_STRIPE_PUBLISHABLE_KEY=pk_test_votre_cle_publique_stripe
   ```

## 🗄️ Configuration de MongoDB

### Option 1 : MongoDB Local (Recommandé pour débuter)

1. **Démarrez MongoDB** :
   - **Windows** : MongoDB se lance automatiquement comme service
   - **Mac** : `brew services start mongodb/brew/mongodb-community`
   - **Linux** : `sudo systemctl start mongod`

2. **Vérifiez que MongoDB fonctionne** :
   ```bash
   mongo --eval "db.adminCommand('ismaster')"
   ```

### Option 2 : MongoDB Atlas (Cloud - Optionnel)

1. Créez un compte sur https://www.mongodb.com/atlas
2. Créez un cluster gratuit
3. Obtenez votre chaîne de connexion
4. Remplacez `MONGODB_URI` dans votre `.env`

## 🎯 Initialisation des Données

1. **Créez les données de test** :
   ```bash
   cd server
   npm run seed
   ```

   Cela créera :
   - Un compte administrateur (stephanie@renaissance-steph.fr / admin123)
   - Les services de base
   - Quelques articles de blog de démonstration

## 🏃‍♀️ Lancement du Projet

### Méthode 1 : Lancement séparé (Développement)

1. **Terminal 1 - Backend** :
   ```bash
   cd server
   npm run dev
   ```
   Le backend sera accessible sur http://localhost:5000

2. **Terminal 2 - Frontend** :
   ```bash
   npm run dev
   ```
   Le frontend sera accessible sur http://localhost:5173

### Méthode 2 : Lancement simultané

```bash
npm run dev:full
```

## 🔐 Comptes de Test

### Compte Administrateur
- **Email** : stephanie@renaissance-steph.fr
- **Mot de passe** : admin123
- **Accès** : Interface d'administration complète

### Compte Client Test
- **Email** : client@test.fr
- **Mot de passe** : client123
- **Accès** : Interface client standard

## 🛠️ Résolution des Problèmes Courants

### Problème : "Port 5000 already in use"
```bash
# Trouvez le processus qui utilise le port
lsof -i :5000  # Mac/Linux
netstat -ano | findstr :5000  # Windows

# Tuez le processus ou changez le port dans server/.env
```

### Problème : MongoDB ne se connecte pas
```bash
# Vérifiez que MongoDB est démarré
sudo systemctl status mongod  # Linux
brew services list | grep mongodb  # Mac

# Redémarrez MongoDB si nécessaire
sudo systemctl restart mongod  # Linux
brew services restart mongodb/brew/mongodb-community  # Mac
```

### Problème : Erreur de permissions
```bash
# Donnez les permissions nécessaires
sudo chown -R $USER:$USER .
chmod -R 755 .
```

## 📱 Test du Site

1. **Ouvrez votre navigateur** et allez sur http://localhost:5173
2. **Testez les fonctionnalités** :
   - Inscription/Connexion
   - Navigation dans les services
   - Lecture du blog
   - Formulaire de contact
   - Interface d'administration (avec le compte admin)

## 🎨 Personnalisation

### Modifier les couleurs
Éditez le fichier `tailwind.config.js` pour personnaliser les couleurs.

### Ajouter des images
Placez vos images dans le dossier `public/images/` et référencez-les dans le code.

### Modifier les services
Éditez le fichier `server/scripts/seed.js` pour modifier les services par défaut.

## 📧 Configuration des Emails

### Avec Gmail
1. Activez l'authentification à 2 facteurs
2. Générez un mot de passe d'application
3. Utilisez ce mot de passe dans `EMAIL_PASS`

### Avec un autre fournisseur
Modifiez `EMAIL_HOST` et `EMAIL_PORT` selon votre fournisseur.

## 💳 Configuration des Paiements (Optionnel)

### Stripe
1. Créez un compte sur https://stripe.com
2. Récupérez vos clés de test
3. Ajoutez-les dans vos fichiers `.env`

### PayPal
1. Créez un compte développeur sur https://developer.paypal.com
2. Créez une application de test
3. Ajoutez les identifiants dans vos fichiers `.env`

## 🔄 Mise à Jour du Projet

```bash
git pull origin main
npm install
cd server && npm install && cd ..
npm run build
```

## 📞 Support

Si vous rencontrez des problèmes :

1. **Vérifiez les logs** :
   - Backend : Regardez la console où vous avez lancé `npm run dev`
   - Frontend : Ouvrez les outils de développement du navigateur (F12)

2. **Vérifiez les prérequis** :
   - Node.js version 16 ou supérieure
   - MongoDB en cours d'exécution
   - Ports 5000 et 5173 disponibles

3. **Redémarrez tout** :
   ```bash
   # Arrêtez tous les processus (Ctrl+C)
   # Redémarrez MongoDB
   # Relancez le projet
   ```

## 🎉 Félicitations !

Votre site "Renaissance By Steph" est maintenant opérationnel ! Vous pouvez commencer à le personnaliser selon vos besoins.

---

**Note** : Ce guide couvre l'installation en local. Pour le déploiement sur Raspberry Pi, consultez le fichier `RASPBERRY_PI_SETUP.md`.