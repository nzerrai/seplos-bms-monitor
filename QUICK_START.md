# Guide de Démarrage Rapide - Seplos BMS Monitor

## Prérequis

### Backend
- Java JDK 17 ou supérieur
- Maven 3.6+

### Frontend
- Node.js 16+ et npm 8+

## Installation

### 1. Backend (Spring Boot)

```bash
cd backend
mvn clean install
```

### 2. Frontend (React)

```bash
cd frontend
npm install
```

## Démarrage

### Option 1 : Scripts de démarrage

#### Terminal 1 - Backend
```bash
./start-backend.sh
```
Le backend démarre sur **http://localhost:8080**

#### Terminal 2 - Frontend
```bash
./start-frontend.sh
```
Le frontend démarre sur **http://localhost:3000**

### Option 2 : Démarrage manuel

#### Backend
```bash
cd backend
mvn spring-boot:run
```

#### Frontend
```bash
cd frontend
npm start
```

## Accès à l'Application

Une fois les deux services démarrés:

1. **Interface Web**: http://localhost:3000
2. **API REST**: http://localhost:8080/api/bms
3. **Console H2**: http://localhost:8080/h2-console
   - JDBC URL: `jdbc:h2:file:./data/bmsdb`
   - Username: `sa`
   - Password: (vide)

## Configuration MQTT

Par défaut, l'application se connecte à:
- **Serveur**: vzbenslimane.serveuttp.com:1883
- **Topic**: seplos/bms
- **Username**: seplos
- **Password**: seplos

Pour modifier la configuration MQTT, éditez:
```
backend/src/main/resources/application.properties
```

## Test avec des Données Simulées

Pour tester l'application sans BMS réel, vous pouvez publier le fichier de test sur MQTT:

```bash
# Installer mosquitto-clients
sudo apt-get install mosquitto-clients

# Publier les données de test
mosquitto_pub -h vzbenslimane.serveuttp.com \
  -t seplos/bms \
  -u seplos \
  -P seplos \
  -f mqtt-test-data.json
```

## Endpoints API Principaux

### Dernières données
```
GET http://localhost:8080/api/bms/latest/SEPLOS-001
```

### Données récentes (24h)
```
GET http://localhost:8080/api/bms/recent?hours=24
```

### Données avec alarmes
```
GET http://localhost:8080/api/bms/alarms
```

## WebSocket en Temps Réel

Le frontend se connecte automatiquement au WebSocket pour recevoir les mises à jour en temps réel:
- **Endpoint**: ws://localhost:8080/ws
- **Topic STOMP**: /topic/bms-data

## Vérification du Fonctionnement

1. **Backend actif**: Vérifiez les logs dans le terminal backend
2. **Frontend actif**: Ouvrez http://localhost:3000
3. **MQTT connecté**: Cherchez "Connecté au WebSocket" dans les logs
4. **Données reçues**: L'interface devrait afficher "Connecté" en vert

## Dépannage

### Backend ne démarre pas
- Vérifiez que Java 17+ est installé: `java -version`
- Vérifiez que le port 8080 est libre: `lsof -i :8080`

### Frontend ne démarre pas
- Vérifiez Node.js: `node --version` (doit être 16+)
- Supprimez node_modules et réinstallez: `rm -rf node_modules && npm install`

### Pas de données affichées
- Vérifiez la connexion MQTT dans les logs backend
- Testez en publiant les données de test (voir ci-dessus)
- Vérifiez que le WebSocket est connecté (indicateur vert dans l'interface)

### Erreur de connexion MQTT
- Vérifiez que le serveur MQTT est accessible
- Vérifiez les credentials dans application.properties
- Consultez les logs pour les détails de l'erreur

## Structure des Logs

### Backend
Les logs affichent:
- Connexion MQTT
- Réception des messages
- Sauvegarde en base de données
- Erreurs éventuelles

### Frontend
La console navigateur affiche:
- Connexion WebSocket
- Réception des données en temps réel
- Erreurs d'API

## Arrêt de l'Application

Appuyez sur `Ctrl+C` dans chaque terminal pour arrêter les services.

## Prochaines Étapes

1. Connectez votre BMS Seplos réel
2. Configurez les alertes email/notifications
3. Ajustez les seuils d'alarmes selon vos besoins
4. Explorez l'API REST pour intégrer avec d'autres systèmes
