#!/bin/bash

# Script d'arrêt des services Backend et Frontend pour Seplos BMS Monitor
# Ce script nettoie proprement les conteneurs et peut être exécuté sur n'importe quel serveur

echo "=========================================="
echo "Arrêt des services Seplos BMS Monitor"
echo "=========================================="

# Variables
BACKEND_CONTAINER="bms-backend"
FRONTEND_CONTAINER="seplos-frontend"
NETWORK_NAME="seplos-network"

# Arrêter les conteneurs en cours d'exécution
echo "Arrêt des conteneurs..."
docker stop $BACKEND_CONTAINER 2>/dev/null && echo "✅ Conteneur backend arrêté" || echo "ℹ️  Conteneur backend déjà arrêté ou inexistant"
docker stop $FRONTEND_CONTAINER 2>/dev/null && echo "✅ Conteneur frontend arrêté" || echo "ℹ️  Conteneur frontend déjà arrêté ou inexistant"

# Supprimer les conteneurs arrêtés
echo "Suppression des conteneurs..."
docker rm $BACKEND_CONTAINER 2>/dev/null && echo "✅ Conteneur backend supprimé" || echo "ℹ️  Conteneur backend déjà supprimé"
docker rm $FRONTEND_CONTAINER 2>/dev/null && echo "✅ Conteneur frontend supprimé" || echo "ℹ️  Conteneur frontend déjà supprimé"

# Supprimer le réseau Docker
echo "Suppression du réseau Docker..."
docker network rm $NETWORK_NAME 2>/dev/null && echo "✅ Réseau Docker supprimé" || echo "ℹ️  Réseau Docker déjà supprimé ou inexistant"

# Optionnel: supprimer les images (décommenter si souhaité)
# echo "Suppression des images..."
# docker rmi seplos-backend seplos-frontend 2>/dev/null && echo "Images supprimées" || echo "Erreur lors de la suppression des images"

echo ""
echo "✅ Services arrêtés et nettoyés avec succès !"
echo "Pour redémarrer: ./start-services.sh"