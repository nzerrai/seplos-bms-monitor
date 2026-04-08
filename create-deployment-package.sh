#!/bin/bash

# Script de création d'un package de déploiement pour Seplos BMS Monitor
# Ce script crée une archive prête à déployer sur un autre serveur

set -e

PACKAGE_NAME="seplos-bms-monitor-deployment"
PACKAGE_DIR="./deployment-package"
TIMESTAMP=$(date +%Y%m%d-%H%M%S)
ARCHIVE_NAME="${PACKAGE_NAME}-${TIMESTAMP}.tar.gz"

echo "=========================================="
echo "Création du package de déploiement"
echo "=========================================="

# Nettoyer et créer le répertoire de package
rm -rf "$PACKAGE_DIR"
mkdir -p "$PACKAGE_DIR"

echo "📦 Copie des fichiers essentiels..."

# Copier les Dockerfiles et code source
cp -r backend "$PACKAGE_DIR/"
cp -r frontend "$PACKAGE_DIR/"

# Copier les scripts de gestion
cp start-services.sh "$PACKAGE_DIR/"
cp stop-services.sh "$PACKAGE_DIR/"
chmod +x "$PACKAGE_DIR/start-services.sh"
chmod +x "$PACKAGE_DIR/stop-services.sh"

# Copier les fichiers de configuration
[ -f docker-compose.yml ] && cp docker-compose.yml "$PACKAGE_DIR/" || true
[ -f .env.example ] && cp .env.example "$PACKAGE_DIR/" || true
[ -f README.md ] && cp README.md "$PACKAGE_DIR/" || true

# Créer un fichier de déploiement automatique
cat > "$PACKAGE_DIR/deploy.sh" << 'DEPLOY_SCRIPT'
#!/bin/bash

# Script de déploiement automatique pour Seplos BMS Monitor
# Usage: ./deploy.sh [MQTT_BROKER_URL] [MQTT_TOPIC]

set -e

echo "=========================================="
echo "Déploiement de Seplos BMS Monitor"
echo "=========================================="

# Vérifier Docker
if ! command -v docker &> /dev/null; then
    echo "❌ Docker n'est pas installé. Installation requise."
    echo "Pour installer Docker: https://docs.docker.com/engine/install/"
    exit 1
fi

echo "✅ Docker détecté: $(docker --version)"

# Configuration MQTT
MQTT_BROKER=${1:-tcp://vzbenslimane.servehttp.com:1883}
MQTT_TOPIC=${2:-seplos/bms/#}

echo ""
echo "Configuration MQTT:"
echo "  Broker: $MQTT_BROKER"
echo "  Topic: $MQTT_TOPIC"
echo ""

# Exporter les variables d'environnement
export MQTT_BROKER_URL="$MQTT_BROKER"
export MQTT_TOPIC="$MQTT_TOPIC"

# Rendre les scripts exécutables
chmod +x start-services.sh
chmod +x stop-services.sh

# Démarrer les services
echo "🚀 Démarrage des services..."
./start-services.sh

echo ""
echo "=========================================="
echo "✅ Déploiement terminé avec succès!"
echo "=========================================="
echo ""
echo "Accès aux services:"
echo "  Frontend: http://$(hostname -I | awk '{print $1}'):81"
echo "  Backend: http://$(hostname -I | awk '{print $1}'):8081"
echo ""
echo "Pour arrêter: ./stop-services.sh"
echo ""
DEPLOY_SCRIPT

chmod +x "$PACKAGE_DIR/deploy.sh"

# Créer un guide de déploiement détaillé
cat > "$PACKAGE_DIR/DEPLOYMENT.md" << 'DEPLOYMENT_DOC'
# Guide de Déploiement - Seplos BMS Monitor

## 📋 Prérequis

### Logiciels requis
- **Docker** (version 20.10 ou supérieure)
  - Installation: https://docs.docker.com/engine/install/
- **Git** (optionnel, pour récupérer les mises à jour)

### Ressources serveur recommandées
- **CPU:** 2 cœurs minimum
- **RAM:** 2 GB minimum
- **Disque:** 5 GB disponible
- **Réseau:** Accès au broker MQTT

### Ports utilisés
- **8081:** Backend API
- **80/81:** Frontend (si 80 occupé, utilise 81 automatiquement)
- **1883:** MQTT (sortant vers le broker)

---

## 🚀 Méthode 1: Déploiement Rapide (Recommandé)

### 1. Transférer le package sur le serveur

```bash
# Depuis votre machine locale
scp seplos-bms-monitor-deployment-*.tar.gz user@serveur:/tmp/

# Se connecter au serveur
ssh user@serveur
```

### 2. Extraire et déployer

```bash
cd /opt  # ou tout autre répertoire
tar -xzf /tmp/seplos-bms-monitor-deployment-*.tar.gz
cd deployment-package

# Déployer avec la configuration par défaut
./deploy.sh

# OU avec une configuration MQTT personnalisée
./deploy.sh tcp://mon-broker.com:1883 "mon/topic/#"
```

### 3. Vérifier le déploiement

```bash
# Vérifier que les conteneurs sont démarrés
docker ps

# Vérifier les logs
docker logs bms-backend
docker logs seplos-frontend

# Tester l'API
curl http://localhost:8081/api/bms/status
```

---

## 🔧 Méthode 2: Déploiement Manuel

### 1. Extraire l'archive

```bash
tar -xzf seplos-bms-monitor-deployment-*.tar.gz
cd deployment-package
```

### 2. Configurer MQTT (optionnel)

```bash
# Option A: Variables d'environnement
export MQTT_BROKER_URL=tcp://votre-broker.com:1883
export MQTT_TOPIC=votre/topic/#

# Option B: Modifier backend/src/main/resources/application.properties
nano backend/src/main/resources/application.properties
```

### 3. Démarrer les services

```bash
chmod +x start-services.sh stop-services.sh
./start-services.sh
```

### 4. Arrêter les services

```bash
./stop-services.sh
```

---

## 🌐 Configuration Réseau

### Accès depuis le réseau local

Le frontend est automatiquement accessible sur toutes les interfaces réseau:
- `http://IP-DU-SERVEUR:81`
- `http://localhost:81` (depuis le serveur)

### Pare-feu

Si vous utilisez un pare-feu, ouvrez les ports:

```bash
# UFW (Ubuntu/Debian)
sudo ufw allow 81/tcp
sudo ufw allow 8081/tcp

# Firewalld (CentOS/RHEL)
sudo firewall-cmd --permanent --add-port=81/tcp
sudo firewall-cmd --permanent --add-port=8081/tcp
sudo firewall-cmd --reload
```

---

## 🔄 Configuration MQTT

### Brokers MQTT supportés

- **Mosquitto** (recommandé)
- **EMQX**
- **HiveMQ**
- Tout broker compatible MQTT 3.1.1/5.0

### Format des variables d'environnement

```bash
# Broker sans authentification
export MQTT_BROKER_URL=tcp://broker.example.com:1883

# Broker avec authentification (configuré dans application.properties)
# mqtt.username=votre-username
# mqtt.password=votre-password

# Topic pattern
export MQTT_TOPIC=seplos/bms/#
```

### Tester la connexion MQTT

```bash
# Installer mosquitto-clients
apt-get install mosquitto-clients  # Debian/Ubuntu
yum install mosquitto              # CentOS/RHEL

# Tester la connexion
mosquitto_sub -h votre-broker.com -t "seplos/bms/#" -v
```

---

## 🐛 Dépannage

### Les conteneurs ne démarrent pas

```bash
# Vérifier les logs
docker logs bms-backend
docker logs seplos-frontend

# Vérifier Docker
docker info

# Vérifier les ports
ss -tln | grep -E ":(80|81|8081) "
```

### Erreur 404 sur l'API

1. Vérifier que le backend est démarré: `docker ps`
2. Vérifier la connexion MQTT: `docker logs bms-backend | grep MQTT`
3. Vérifier le statut: `curl http://localhost:8081/api/bms/status`

### Pas de données

1. Vérifier la connexion au broker MQTT
2. Vérifier que le topic MQTT est correct
3. Vérifier les logs: `docker logs bms-backend | grep "Snapshot temps réel"`

### Port 80 déjà utilisé

Le script utilise automatiquement le port 81 si 80 est occupé.
Pour forcer un port spécifique:

```bash
export FRONTEND_PORT=8080
./start-services.sh
```

---

## 📊 Surveillance

### Vérifier l'état des services

```bash
# Status des conteneurs
docker ps

# Utilisation des ressources
docker stats

# Logs en temps réel
docker logs -f bms-backend
docker logs -f seplos-frontend
```

### Vérifier les données BMS

```bash
# Statut général
curl http://localhost:8081/api/bms/status

# Dernier snapshot
curl http://localhost:8081/api/bms/latest/SEPLOS-001

# Résumé
curl http://localhost:8081/api/bms/summary/SEPLOS-001
```

---

## 🔄 Mise à jour

Pour mettre à jour l'application:

1. Arrêter les services: `./stop-services.sh`
2. Extraire le nouveau package
3. Redémarrer: `./start-services.sh`

Les données sont conservées dans `/app/data` du conteneur backend.

---

## 📝 Notes importantes

1. **Données persistantes**: Les données BMS sont stockées dans une base H2 dans le conteneur backend. Pour une persistance garantie, utilisez un volume Docker.

2. **Sécurité**:
   - Changez les credentials MQTT par défaut
   - Utilisez HTTPS en production avec un reverse proxy (nginx/traefik)
   - Limitez l'accès réseau avec un firewall

3. **Performance**: Pour de meilleures performances, ajustez les ressources Docker selon vos besoins.

---

## 🆘 Support

Pour plus d'informations ou assistance:
- Vérifier les logs: `docker logs bms-backend`
- Consulter la documentation du projet
- Vérifier la configuration MQTT
DEPLOYMENT_DOC

# Créer un fichier de configuration exemple
cat > "$PACKAGE_DIR/.env.example" << 'ENV_EXAMPLE'
# Configuration MQTT
MQTT_BROKER_URL=tcp://vzbenslimane.servehttp.com:1883
MQTT_TOPIC=seplos/bms/#

# Ports (optionnel - auto-détection par défaut)
# BACKEND_PORT=8081
# FRONTEND_PORT=80

# Profil Spring Boot
SPRING_PROFILES_ACTIVE=prod
ENV_EXAMPLE

# Créer un README pour le package
cat > "$PACKAGE_DIR/README.md" << 'README'
# Seplos BMS Monitor - Package de Déploiement

## Démarrage Rapide

```bash
# 1. Extraire
tar -xzf seplos-bms-monitor-deployment-*.tar.gz
cd deployment-package

# 2. Déployer
./deploy.sh

# 3. Accéder
# Frontend: http://IP-DU-SERVEUR:81
# Backend: http://IP-DU-SERVEUR:8081
```

## Documentation

Consultez [DEPLOYMENT.md](DEPLOYMENT.md) pour le guide complet de déploiement.

## Structure

```
deployment-package/
├── backend/              # Code source Backend (Spring Boot)
├── frontend/             # Code source Frontend (React)
├── start-services.sh     # Script de démarrage
├── stop-services.sh      # Script d'arrêt
├── deploy.sh            # Script de déploiement automatique
├── DEPLOYMENT.md        # Guide de déploiement détaillé
├── .env.example         # Configuration exemple
└── README.md           # Ce fichier
```

## Prérequis

- Docker 20.10+
- 2 GB RAM minimum
- Ports 80/81 et 8081 disponibles

## Support

Vérifiez les logs en cas de problème:
```bash
docker logs bms-backend
docker logs seplos-frontend
```
README

echo "✅ Fichiers copiés avec succès"
echo ""

# Afficher le résumé
echo "📋 Contenu du package:"
echo "  - Backend (Spring Boot + Maven)"
echo "  - Frontend (React + Nginx)"
echo "  - Scripts de démarrage/arrêt"
echo "  - Script de déploiement automatique"
echo "  - Guide de déploiement complet"
echo "  - Configuration exemple"
echo ""

# Créer l'archive
echo "🗜️  Création de l'archive: $ARCHIVE_NAME"
tar -czf "$ARCHIVE_NAME" -C "$PACKAGE_DIR" .

# Calculer la taille
ARCHIVE_SIZE=$(du -h "$ARCHIVE_NAME" | cut -f1)

echo ""
echo "=========================================="
echo "✅ Package créé avec succès!"
echo "=========================================="
echo ""
echo "📦 Archive: $ARCHIVE_NAME"
echo "📊 Taille: $ARCHIVE_SIZE"
echo ""
echo "📤 Pour transférer sur un serveur:"
echo "   scp $ARCHIVE_NAME user@serveur:/tmp/"
echo ""
echo "🚀 Sur le serveur distant:"
echo "   tar -xzf /tmp/$ARCHIVE_NAME"
echo "   cd deployment-package"
echo "   ./deploy.sh"
echo ""
echo "📖 Documentation complète dans le package:"
echo "   - DEPLOYMENT.md (guide détaillé)"
echo "   - README.md (démarrage rapide)"
echo ""

# Nettoyer le répertoire temporaire
rm -rf "$PACKAGE_DIR"

echo "✨ Package prêt pour le déploiement!"
