#!/bin/bash

echo "================================================"
echo "🔋 Injection de données via API - SOC 93%"
echo "================================================"
echo ""

API_URL="http://localhost:8081/api/bms/test-data"
DATA_FILE="inject-test-data-93.json"

# Créer un endpoint temporaire pour tests
echo "📊 Lecture des données de test..."
if [ ! -f "$DATA_FILE" ]; then
    echo "❌ Fichier $DATA_FILE non trouvé"
    exit 1
fi

echo "✅ Données prêtes (SOC: 93%)"
echo ""

# Pour injecter, nous devons créer un endpoint de test dans le contrôleur
echo "⚠️  Pour injecter ces données, deux options:"
echo ""
echo "Option 1 - Créer un endpoint de test dans BmsDataController:"
echo "  @PostMapping(\"/test-data\")"
echo "  public ResponseEntity<BmsData> insertTestData(@RequestBody BmsData bmsData)"
echo ""
echo "Option 2 - Simuler un message MQTT (recommandé):"
echo "  Publier le contenu de inject-test-data-93.json sur le topic MQTT"
echo ""
echo "Option 3 - Utiliser la console H2 web:"
echo "  http://localhost:8081/h2-console"
echo ""

# Afficher les données
echo "📄 Aperçu des données (SOC 93%):"
cat $DATA_FILE | grep -E "(soc|totalVoltage|current)" | head -5

echo ""
echo "================================================"
