# 🍓 Installation sur Raspberry Pi - Renaissance By Steph

## 📋 Prérequis Raspberry Pi

### Matériel Recommandé
- **Raspberry Pi 4** (4GB RAM minimum, 8GB recommandé)
- **Carte SD** 32GB minimum (Classe 10)
- **Alimentation** officielle Raspberry Pi
- **Connexion Internet** (Ethernet ou WiFi)

### Système d'exploitation
- **Raspberry Pi OS** (anciennement Raspbian) - Version Desktop ou Lite

## 🔧 Préparation du Raspberry Pi

### 1. Installation du Système

1. **Téléchargez Raspberry Pi Imager** : https://www.raspberrypi.org/software/
2. **Flashez la carte SD** avec Raspberry Pi OS
3. **Activez SSH** (optionnel) :
   - Créez un fichier vide nommé `ssh` dans la partition boot
4. **Configurez WiFi** (optionnel) :
   - Créez `wpa_supplicant.conf` dans la partition boot :
   ```
   country=FR
   ctrl_interface=DIR=/var/run/wpa_supplicant GROUP=netdev
   update_config=1
   
   network={
       ssid="VotreWiFi"
       psk="VotreMotDePasse"
   }
   ```

### 2. Premier Démarrage

1. **Insérez la carte SD** et démarrez le Pi
2. **Connectez-vous** :
   - Directement avec clavier/écran
   - Ou via SSH : `ssh pi@adresse-ip-du-pi`
3. **Mettez à jour le système** :
   ```bash
   sudo apt update && sudo apt upgrade -y
   ```

## 🛠️ Installation des Dépendances

### 1. Node.js

```bash
# Méthode recommandée avec NodeSource
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Vérification
node --version
npm --version
```

### 2. MongoDB

```bash
# Ajout du dépôt MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list

# Installation
sudo apt-get update
sudo apt-get install -y mongodb-org

# Démarrage et activation au boot
sudo systemctl start mongod
sudo systemctl enable mongod

# Vérification
sudo systemctl status mongod
```

### 3. Git et autres outils

```bash
sudo apt install -y git curl wget nano htop
```

### 4. PM2 (Gestionnaire de processus)

```bash
sudo npm install -g pm2
```

### 5. Nginx (Serveur web)

```bash
sudo apt install -y nginx
sudo systemctl start nginx
sudo systemctl enable nginx
```

## 📥 Installation du Projet

### 1. Clonage du Projet

```bash
cd /home/pi
git clone https://github.com/votre-username/renaissance-by-steph.git
cd renaissance-by-steph
```

### 2. Installation des Dépendances

```bash
# Frontend
npm install

# Backend
cd server
npm install
cd ..
```

### 3. Configuration

```bash
# Backend
cd server
cp .env.example .env
nano .env
```

**Modifiez le fichier `.env`** :
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/renaissance-steph
JWT_SECRET=votre-secret-jwt-super-securise-raspberry
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=votre-email@gmail.com
EMAIL_PASS=votre-mot-de-passe-app
STRIPE_SECRET_KEY=sk_live_votre_cle_stripe_production
PAYPAL_CLIENT_ID=votre_client_id_paypal_production
PAYPAL_CLIENT_SECRET=votre_secret_paypal_production
NODE_ENV=production
```

```bash
# Frontend
cd ..
cp .env.example .env
nano .env
```

**Modifiez le fichier `.env`** :
```
VITE_API_URL=http://votre-ip-raspberry:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_votre_cle_publique_stripe
```

### 4. Initialisation des Données

```bash
cd server
npm run seed
cd ..
```

### 5. Build du Frontend

```bash
npm run build
```

## 🚀 Configuration de Production

### 1. Configuration PM2

Créez le fichier `ecosystem.config.js` :

```bash
nano ecosystem.config.js
```

```javascript
module.exports = {
  apps: [
    {
      name: 'renaissance-api',
      script: './server/server.js',
      cwd: '/home/pi/renaissance-by-steph',
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'production',
        PORT: 5000
      },
      error_file: './logs/api-error.log',
      out_file: './logs/api-out.log',
      log_file: './logs/api-combined.log',
      time: true
    }
  ]
};
```

### 2. Création du dossier de logs

```bash
mkdir logs
```

### 3. Démarrage avec PM2

```bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

### 4. Configuration Nginx

```bash
sudo nano /etc/nginx/sites-available/renaissance-steph
```

```nginx
server {
    listen 80;
    server_name votre-domaine.com www.votre-domaine.com;
    
    # Frontend (fichiers statiques)
    location / {
        root /home/pi/renaissance-by-steph/dist;
        index index.html;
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
    
    # Gestion des fichiers uploadés
    location /uploads {
        alias /home/pi/renaissance-by-steph/server/uploads;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

### 5. Activation du site

```bash
sudo ln -s /etc/nginx/sites-available/renaissance-steph /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

## 🔒 Sécurisation

### 1. Firewall

```bash
sudo ufw enable
sudo ufw allow ssh
sudo ufw allow 'Nginx Full'
sudo ufw allow 27017  # MongoDB (si accès externe nécessaire)
```

### 2. SSL avec Let's Encrypt (Optionnel)

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d votre-domaine.com -d www.votre-domaine.com
```

### 3. Sécurisation MongoDB

```bash
sudo nano /etc/mongod.conf
```

Modifiez :
```yaml
net:
  port: 27017
  bindIp: 127.0.0.1  # Écoute uniquement en local
```

```bash
sudo systemctl restart mongod
```

## 📊 Monitoring et Maintenance

### 1. Monitoring PM2

```bash
# Voir les processus
pm2 list

# Voir les logs
pm2 logs

# Redémarrer l'application
pm2 restart renaissance-api

# Monitoring en temps réel
pm2 monit
```

### 2. Monitoring Système

```bash
# Utilisation des ressources
htop

# Espace disque
df -h

# Logs système
sudo journalctl -f
```

### 3. Sauvegarde MongoDB

Créez un script de sauvegarde :

```bash
nano backup-db.sh
```

```bash
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/home/pi/backups"
mkdir -p $BACKUP_DIR

mongodump --db renaissance-steph --out $BACKUP_DIR/backup_$DATE
tar -czf $BACKUP_DIR/backup_$DATE.tar.gz -C $BACKUP_DIR backup_$DATE
rm -rf $BACKUP_DIR/backup_$DATE

# Garder seulement les 7 dernières sauvegardes
find $BACKUP_DIR -name "backup_*.tar.gz" -mtime +7 -delete
```

```bash
chmod +x backup-db.sh

# Ajouter à crontab pour sauvegarde quotidienne
crontab -e
# Ajouter : 0 2 * * * /home/pi/renaissance-by-steph/backup-db.sh
```

## 🔄 Mise à Jour

### Script de mise à jour

```bash
nano update.sh
```

```bash
#!/bin/bash
echo "🔄 Mise à jour de Renaissance By Steph..."

# Sauvegarde de la base de données
./backup-db.sh

# Arrêt de l'application
pm2 stop renaissance-api

# Mise à jour du code
git pull origin main

# Mise à jour des dépendances
npm install
cd server && npm install && cd ..

# Rebuild du frontend
npm run build

# Redémarrage de l'application
pm2 start renaissance-api

echo "✅ Mise à jour terminée !"
```

```bash
chmod +x update.sh
```

## 🌐 Accès Externe

### 1. Configuration du Routeur

1. **Port Forwarding** :
   - Port 80 (HTTP) → IP du Raspberry Pi
   - Port 443 (HTTPS) → IP du Raspberry Pi

2. **IP Statique** :
   - Configurez une IP statique pour votre Raspberry Pi

### 2. Nom de Domaine (Optionnel)

1. **Achetez un domaine** chez un registrar
2. **Configurez les DNS** pour pointer vers votre IP publique
3. **Utilisez un service DynDNS** si votre IP change

## 🆘 Dépannage

### Problèmes Courants

1. **Service ne démarre pas** :
   ```bash
   pm2 logs renaissance-api
   sudo systemctl status mongod
   sudo systemctl status nginx
   ```

2. **Manque de mémoire** :
   ```bash
   # Ajout de swap
   sudo fallocate -l 2G /swapfile
   sudo chmod 600 /swapfile
   sudo mkswap /swapfile
   sudo swapon /swapfile
   echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
   ```

3. **Permissions** :
   ```bash
   sudo chown -R pi:pi /home/pi/renaissance-by-steph
   chmod -R 755 /home/pi/renaissance-by-steph
   ```

### Commandes Utiles

```bash
# Redémarrer tous les services
sudo systemctl restart mongod nginx
pm2 restart all

# Voir l'utilisation des ressources
free -h
df -h
top

# Nettoyer les logs
pm2 flush
sudo journalctl --vacuum-time=7d
```

## 🎉 Félicitations !

Votre site "Renaissance By Steph" est maintenant déployé sur votre Raspberry Pi et accessible depuis Internet ! 

**Accès** :
- **Site public** : http://votre-ip-ou-domaine
- **Administration** : http://votre-ip-ou-domaine (connectez-vous avec le compte admin)

N'oubliez pas de :
- ✅ Configurer vos comptes Stripe et PayPal en mode production
- ✅ Tester toutes les fonctionnalités
- ✅ Configurer les sauvegardes automatiques
- ✅ Surveiller les performances et les logs