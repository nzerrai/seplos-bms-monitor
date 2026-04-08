# 📡 Configuration MQTT

## Vue d'ensemble

L'application se connecte à un broker MQTT pour recevoir les données en temps réel du BMS Seplos. Si le broker n'est pas accessible, l'application continue de fonctionner normalement et tente une reconnexion automatique.

## Configuration actuelle

```properties
# backend/src/main/resources/application.properties
mqtt.broker.url=tcp://vzbenslimane.serveuttp.com:1883
mqtt.client.id=seplos-bms-client
mqtt.username=seplos
mqtt.password=seplos
mqtt.topic=seplos/bms
mqtt.enabled=true
```

## Gestion des erreurs

### ⚠️ Broker MQTT non accessible

**Symptôme :**
```
org.eclipse.paho.client.mqttv3.MqttException: Client non connecté
```

**Cause :**
- Le broker MQTT n'est pas accessible
- Problème réseau
- Credentials incorrects

**Solution :**
L'application continue de fonctionner ! Elle tentera automatiquement de se reconnecter toutes les **10 secondes**.

### ✅ Fonctionnement en mode dégradé

Même sans connexion MQTT, l'application reste pleinement fonctionnelle :
- ✅ API REST disponible
- ✅ Interface web accessible
- ✅ Consultation des données historiques
- ✅ WebSocket pour les mises à jour temps réel (si données disponibles)

## Tester la connexion MQTT

### Avec netcat (nc)
```bash
# Test basique de connectivité
nc -zv vzbenslimane.serveuttp.com 1883
```

### Avec Mosquitto (clients MQTT)
```bash
# Installation
sudo apt-get install mosquitto-clients

# Test de connexion et écoute
mosquitto_sub -h vzbenslimane.serveuttp.com -p 1883 \
  -u seplos -P seplos -t "seplos/bms" -v

# Publication de test
mosquitto_pub -h vzbenslimane.serveuttp.com -p 1883 \
  -u seplos -P seplos -t "seplos/bms" \
  -m '{"deviceId":"SEPLOS-001","batteryPack":{"totalVoltage":52.5}}'
```

## Configuration alternative

### Broker MQTT local (Mosquitto)

Pour tester en local :

```bash
# 1. Installation de Mosquitto
sudo apt-get update
sudo apt-get install mosquitto mosquitto-clients

# 2. Démarrer le broker
sudo systemctl start mosquitto
sudo systemctl enable mosquitto

# 3. Modifier application.properties
mqtt.broker.url=tcp://localhost:1883
mqtt.username=
mqtt.password=
```

### Broker MQTT cloud gratuit

Services gratuits pour tester :
- **Eclipse IoT** : `mqtt.eclipseprojects.io:1883`
- **HiveMQ** : `broker.hivemq.com:1883`
- **Mosquitto Test** : `test.mosquitto.org:1883`

Exemple :
```properties
mqtt.broker.url=tcp://test.mosquitto.org:1883
mqtt.username=
mqtt.password=
mqtt.topic=votre-topic-unique/bms
```

## Format des messages MQTT

L'application attend des messages JSON sur le topic configuré :

```json
{
  "deviceId": "SEPLOS-001",
  "batteryPack": {
    "totalVoltage": 52.5,
    "current": 10.5,
    "power": 551.25,
    "soc": 85.5,
    "remainingCapacity": 85.5,
    "totalCapacity": 100.0
  },
  "cells": [
    {
      "cellNumber": 1,
      "voltage": 3.28,
      "status": "NORMAL"
    }
  ],
  "temperatures": [
    {
      "sensorNumber": 1,
      "value": 25.5,
      "location": "CELL_1_4",
      "status": "NORMAL"
    }
  ],
  "alarms": {
    "hasAlarms": false
  },
  "warnings": {
    "hasWarnings": false
  },
  "systemInfo": {
    "firmwareVersion": "1.0.0",
    "hardwareVersion": "1.0.0"
  }
}
```

Voir [mqtt-test-data.json](mqtt-test-data.json) pour un exemple complet.

## Vérifier l'état de la connexion MQTT

### Dans les logs
```bash
tail -f /tmp/backend.log | grep -i mqtt
```

Messages attendus :
- `🔧 Configuration MQTT: broker=...` - Configuration chargée
- `📡 MQTT Adapter configuré` - Adapter initialisé
- `started bean 'mqttInbound'` - Client démarré

### Logs de reconnexion
Si le broker n'est pas accessible, vous verrez :
```
MqttException: Unable to connect to server
```

Mais l'application continuera de fonctionner et de réessayer la connexion.

## Désactiver MQTT temporairement

Pour désactiver complètement MQTT (si nécessaire) :

```properties
# application.properties
mqtt.enabled=false
```

Puis commenter le bean dans `MqttConfig.java` :

```java
// @Bean
// public MqttPahoMessageDrivenChannelAdapter mqttInbound(...) {
//     ...
// }
```

## Sécurité

⚠️ **Important** : Les credentials MQTT sont en clair dans `application.properties`.

Pour la production, utilisez :
- Variables d'environnement
- Spring Cloud Config
- Vault

Exemple avec variables d'environnement :
```bash
export MQTT_USERNAME=seplos
export MQTT_PASSWORD=seplos_secure_password

# Dans application.properties
mqtt.username=${MQTT_USERNAME}
mqtt.password=${MQTT_PASSWORD}
```

## Support

- [Eclipse Paho MQTT Client](https://www.eclipse.org/paho/)
- [Spring Integration MQTT](https://docs.spring.io/spring-integration/reference/mqtt.html)
- [MQTT Protocol](https://mqtt.org/)
