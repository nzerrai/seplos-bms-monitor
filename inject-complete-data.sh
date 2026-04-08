#!/bin/bash

# Script pour injecter les données BMS complètes via l'API REST
# Ceci simule ce que le broker MQTT DEVRAIT envoyer

API_URL="http://localhost:8081/api/bms/snapshot"
DATA_FILE="/home/seplos/seplos-bms-monitor/mqtt-complete-data.json"

echo "📤 Injection de données BMS complètes via API REST"
echo "=================================================="
echo "URL: $API_URL"
echo "Données: $DATA_FILE"
echo ""

# Vérifier que le fichier existe
if [ ! -f "$DATA_FILE" ]; then
    echo "❌ Erreur: Fichier $DATA_FILE introuvable"
    exit 1
fi

# Vérifier que le backend est accessible
if ! curl -s -f http://localhost:8081/api/system/info > /dev/null 2>&1; then
    echo "❌ Erreur: Backend non accessible sur http://localhost:8081"
    echo "   Assurez-vous que le backend est démarré: ./start-backend.sh"
    exit 1
fi

echo "✅ Backend accessible"
echo ""

# Injecter les données
echo "📨 Envoi du snapshot BMS..."
RESPONSE=$(curl -X POST "$API_URL" \
    -H "Content-Type: application/json" \
    -d @"$DATA_FILE" \
    -w "\n%{http_code}" \
    -s)

# Extraire le code HTTP (dernière ligne) et le corps (tout le reste)
HTTP_CODE=$(echo "$RESPONSE" | tail -n1)
BODY=$(echo "$RESPONSE" | sed '$d')

echo "📊 Réponse du serveur:"
echo "   Code HTTP: $HTTP_CODE"

if [ "$HTTP_CODE" == "200" ] || [ "$HTTP_CODE" == "201" ]; then
    echo "✅ Injection réussie!"
    echo ""
    echo "📋 Snapshot reçu:"
    echo "$BODY" | jq '.deviceId, .timestamp, .capacityData | {soc, soh}' 2>/dev/null || echo "$BODY"
else
    echo "❌ Injection échouée!"
    echo "Réponse:"
    echo "$BODY" | jq . 2>/dev/null || echo "$BODY"
    exit 1
fi

echo ""
echo "=================================================="
echo "✅ Pour vérifier les données, consultez:"
echo "   curl -s http://localhost:8081/api/bms/latest/SEPLOS-001 | jq '.capacityData'"
echo ""
echo "📊 Les données doivent maintenant afficher:"
echo "   soc: 93.5"
echo "   soh: 98.2"
