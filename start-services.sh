#!/bin/bash

# Script de démarrage des services Backend et Frontend pour Seplos BMS Monitor
# Ce script est conçu pour être exécutable sur d'autres serveurs avec Docker installé

# Vérifier si Docker est installé
if ! command -v docker &> /dev/null; then
    echo "Erreur: Docker n'est pas installé. Veuillez installer Docker pour exécuter ce script."
    exit 1
fi

# Vérifier les conflits de ports et trouver des ports libres si nécessaire
find_free_port() {
    local port=$1
    while ss -tln | grep -q ":$port "; do
        echo "Port $port occupé, essai du port suivant..." >&2
        port=$((port + 1))
    done
    echo $port
}

BACKEND_PORT=$(find_free_port ${BACKEND_PORT:-8081})
FRONTEND_PORT=$(find_free_port ${FRONTEND_PORT:-80})

echo "Ports sélectionnés - Backend: $BACKEND_PORT, Frontend: $FRONTEND_PORT"

BACKEND_IMAGE="seplos-backend"
FRONTEND_IMAGE="seplos-frontend"
NETWORK_NAME="seplos-network"

echo "=========================================="
echo "Démarrage des services Seplos BMS Monitor"
echo "=========================================="

# Créer le réseau Docker s'il n'existe pas
if ! docker network inspect $NETWORK_NAME >/dev/null 2>&1; then
    echo "Création du réseau Docker $NETWORK_NAME..."
    docker network create $NETWORK_NAME
fi

# Vérifier si curl est disponible pour le healthcheck
if command -v curl &> /dev/null; then
    USE_CURL=true
else
    echo "Avertissement: curl n'est pas installé. Le healthcheck sera ignoré."
    USE_CURL=false
fi
echo "Construction de l'image backend..."
if ! docker build -t $BACKEND_IMAGE ./backend; then
    echo "Erreur lors de la construction de l'image backend"
    exit 1
fi

# Construire l'image frontend
echo "Construction de l'image frontend..."
if ! docker build -t $FRONTEND_IMAGE ./frontend; then
    echo "Erreur lors de la construction de l'image frontend"
    exit 1
fi

# Lancer le backend en arrière-plan
echo "Démarrage du backend sur le port $BACKEND_PORT..."
if ! docker run -d --name bms-backend \
    --network $NETWORK_NAME \
    -p $BACKEND_PORT:8081 \
    -e SPRING_PROFILES_ACTIVE=prod \
    -e MQTT_BROKER_URL=${MQTT_BROKER_URL:-tcp://localhost:1883} \
    -e MQTT_TOPIC=${MQTT_TOPIC:-seplos/#} \
    $BACKEND_IMAGE; then
    echo "Erreur lors du démarrage du backend"
    exit 1
fi

# Attendre que le backend soit opérationnel
echo "Attente du démarrage complet du backend..."
sleep 15

# Vérifier si le backend répond (si curl disponible)
if $USE_CURL && ! curl -f http://localhost:$BACKEND_PORT/actuator/health >/dev/null 2>&1; then
    echo "Avertissement: Le healthcheck du backend a échoué, mais le conteneur peut encore démarrer."
elif ! $USE_CURL; then
    echo "Healthcheck ignoré (curl non disponible)."
fi

# Lancer le frontend en arrière-plan
echo "Démarrage du frontend sur le port $FRONTEND_PORT..."
if ! docker run -d --name seplos-frontend \
    --network $NETWORK_NAME \
    -p $FRONTEND_PORT:80 \
    $FRONTEND_IMAGE; then
    echo "Erreur lors du démarrage du frontend"
    exit 1
fi

echo ""
echo "✅ Services démarrés avec succès !"
echo "🌐 Backend accessible sur: http://localhost:$BACKEND_PORT"
echo "🌐 Frontend accessible sur: http://localhost:$FRONTEND_PORT"
echo ""
echo "Pour arrêter les services, exécutez: ./stop-services.sh"