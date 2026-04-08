# 🔧 Guide de résolution de problèmes

## ❌ Problème 1 : Base de données déjà utilisée

### Erreur
```
org.h2.jdbc.JdbcSQLNonTransientConnectionException: 
La base de données est peut-être en cours d'utilisation: "data/bmsdb.mv.db"
```

### Cause
Une instance du backend tourne déjà et verrouille la base de données H2.

### Solutions

#### Solution A : Arrêter l'instance existante
```bash
# Trouver le processus
ps aux | grep BmsMonitorApplication | grep -v grep

# Arrêter le processus (remplacer PID)
kill <PID>

# Ou utiliser pkill
pkill -f BmsMonitorApplication
```

#### Solution B : Activer le mode AUTO_SERVER (RECOMMANDÉ)
Permet plusieurs connexions simultanées à la base H2.

**Déjà configuré dans le projet !**
```properties
# backend/src/main/resources/application.properties
spring.datasource.url=jdbc:h2:file:./data/bmsdb;AUTO_SERVER=TRUE;AUTO_SERVER_PORT=9090
```

---

## ❌ Problème 2 : Port déjà utilisé

### Backend (Port 8080)
```bash
# Trouver le processus utilisant le port
lsof -i :8080

# Arrêter le processus
kill <PID>
```

### Frontend (Port 3000)
```bash
# Trouver le processus
lsof -i :3000

# Arrêter le processus
kill <PID>

# Ou démarrer sur un autre port
PORT=3001 npm start
```

---

## ❌ Problème 3 : Conflit de beans Spring

### Erreur
```
BeanDefinitionOverrideException: Cannot register bean definition
```

### Solution
Vérifier qu'un bean n'est pas défini deux fois :
- Une fois avec `@Component` / `@Service` / `@Repository`
- Une fois avec `@Bean` dans une classe de configuration

**Déjà corrigé** dans `MqttConfig.java`

---

## ❌ Problème 4 : Backend ne démarre pas

### Vérifications

```bash
# 1. Vérifier Java
java --version
# Requis: Java 17 ou supérieur

# 2. Vérifier Maven
mvn --version

# 3. Nettoyer et recompiler
cd backend
mvn clean install -DskipTests

# 4. Vérifier les logs
tail -f /tmp/backend.log
```

---

## ❌ Problème 5 : Frontend ne se connecte pas au backend

### Vérifications

```bash
# 1. Vérifier que le backend est actif
curl http://localhost:8080/api/bms/recent?hours=1

# 2. Vérifier le proxy dans package.json
cat frontend/package.json | grep proxy
# Doit afficher: "proxy": "http://localhost:8080"

# 3. Redémarrer le frontend
cd frontend
npm start
```

---

## ❌ Problème 6 : Pas de données MQTT / Client non connecté

### Erreur
```
org.eclipse.paho.client.mqttv3.MqttException: Client non connecté
Exception while unsubscribing
```

### Cause
Le broker MQTT n'est pas accessible ou les credentials sont incorrects.

### ⚠️ Ce n'est PAS bloquant !

**L'application continue de fonctionner normalement sans MQTT.**
Le client tentera automatiquement de se reconnecter toutes les 10 secondes.

### Vérifications

```bash
# 1. Tester la connectivité au broker
nc -zv vzbenslimane.serveuttp.com 1883

# 2. Vérifier la configuration MQTT
cat backend/src/main/resources/application.properties | grep mqtt

# 3. Vérifier les logs de connexion MQTT
tail -f /tmp/backend.log | grep -i mqtt

# 4. Tester avec mosquitto (si installé)
mosquitto_sub -h vzbenslimane.serveuttp.com -p 1883 \
  -u seplos -P seplos -t "seplos/bms" -v
```

### Solutions alternatives

**Option 1 : Utiliser un broker local**
```bash
# Installer Mosquitto
sudo apt-get install mosquitto mosquitto-clients

# Modifier application.properties
mqtt.broker.url=tcp://localhost:1883
```

**Option 2 : Utiliser un broker cloud gratuit**
```properties
# test.mosquitto.org (public, sans auth)
mqtt.broker.url=tcp://test.mosquitto.org:1883
mqtt.username=
mqtt.password=
mqtt.topic=votre-topic-unique/bms
```

**Option 3 : Travailler sans MQTT**
L'API REST et l'interface web fonctionnent parfaitement sans connexion MQTT.
Vous pouvez insérer des données de test via l'API.

Consultez [MQTT_CONFIG.md](MQTT_CONFIG.md) pour plus de détails.

---

## ✅ Script de diagnostic

Utilisez le script fourni pour vérifier l'état de tous les services :

```bash
./check-services.sh
```

Ce script vérifie :
- ✅ Backend Spring Boot
- ✅ Frontend React
- ✅ Base de données H2
- ✅ Configuration MQTT
- ✅ URLs d'accès

---

## 🔄 Redémarrage complet

Pour redémarrer proprement tous les services :

```bash
# 1. Arrêter tous les processus
pkill -f BmsMonitorApplication
pkill -f react-scripts

# 2. Nettoyer (optionnel)
cd backend
mvn clean

cd ../frontend
rm -rf node_modules package-lock.json
npm install

# 3. Redémarrer
# Terminal 1 - Backend
cd backend
mvn spring-boot:run

# Terminal 2 - Frontend
cd frontend
npm start
```

Ou utiliser les scripts fournis :
```bash
# Terminal 1
./start-backend.sh

# Terminal 2
./start-frontend.sh
```

---

## 📞 Besoin d'aide ?

1. Vérifier les logs :
   - Backend: `/tmp/backend.log`
   - Frontend: `/tmp/frontend.log`

2. Exécuter le diagnostic :
   ```bash
   ./check-services.sh
   ```

3. Consulter la documentation :
   - [README.md](README.md)
   - [ARCHITECTURE.md](ARCHITECTURE.md)
   - [QUICK_START.md](QUICK_START.md)
