#!/bin/bash

# Injection de données de test avec le nouveau modèle BMS

API_URL="http://localhost:8081/api/bms"

echo "🧪 Test du nouveau modèle BMS"
echo "=============================="
echo ""

# Test 1: Vérifier le summary
echo "📊 Test 1: Récupération du résumé..."
curl -s "${API_URL}/summary/SEPLOS-001" | jq '.' 2>/dev/null || echo "❌ Échec"
echo ""

# Test 2: Vérifier la capacité
echo "🔋 Test 2: Récupération de la capacité..."
curl -s "${API_URL}/capacity/SEPLOS-001" | jq '{soc, remainingCapacity, totalCapacity}' 2>/dev/null || echo "❌ Échec"
echo ""

# Test 3: Vérifier la tension
echo "⚡ Test 3: Récupération de la tension..."
curl -s "${API_URL}/voltage/SEPLOS-001" | jq '{totalVoltage, maxCellVoltage, minCellVoltage}' 2>/dev/null || echo "❌ Échec"
echo ""

# Test 4: Vérifier les cellules
echo "🔬 Test 4: Récupération des cellules..."
curl -s "${API_URL}/cells/SEPLOS-001" | jq '{numberOfCellsInSeries, cellCount: (.cells | length)}' 2>/dev/null || echo "❌ Échec"
echo ""

# Test 5: Vérifier les stats
echo "📈 Test 5: Statistiques du device..."
curl -s "${API_URL}/stats/SEPLOS-001" | jq '.' 2>/dev/null || echo "❌ Échec"
echo ""

echo "✅ Tests terminés"
