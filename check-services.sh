#!/bin/bash

echo "================================================"
echo "🔋 Seplos BMS Monitor - État des Services"
echo "================================================"
echo ""

# Vérifier le backend
echo "📡 Backend Spring Boot (Port 8080):"
if curl -s http://localhost:8080/api/bms/recent?hours=1 > /dev/null 2>&1; then
    echo "  ✅ ACTIF - API REST opérationnelle"
    BACKEND_PID=$(ps aux | grep "BmsMonitorApplication" | grep -v grep | awk '{print $2}')
    if [ ! -z "$BACKEND_PID" ]; then
        echo "  📌 PID: $BACKEND_PID"
    fi
else
    echo "  ❌ INACTIF - Backend non accessible"
fi
echo ""

# Vérifier le frontend
echo "🌐 Frontend React (Port 3000):"
if curl -s -o /dev/null -w "%{http_code}" http://localhost:3000 | grep -q "200"; then
    echo "  ✅ ACTIF - Interface web disponible"
    FRONTEND_PID=$(ps aux | grep "react-scripts" | grep -v grep | awk 'NR==1 {print $2}')
    if [ ! -z "$FRONTEND_PID" ]; then
        echo "  📌 PID: $FRONTEND_PID"
    fi
else
    echo "  ❌ INACTIF - Frontend non accessible"
fi
echo ""

# Vérifier la base de données
echo "💾 Base de données H2:"
if [ -f "./backend/data/bmsdb.mv.db" ]; then
    SIZE=$(du -h ./backend/data/bmsdb.mv.db | cut -f1)
    echo "  ✅ Fichier présent (Taille: $SIZE)"
    echo "  📁 Chemin: ./backend/data/bmsdb.mv.db"
    echo "  🔗 Console H2: http://localhost:8080/h2-console"
else
    echo "  ⚠️  Fichier de base de données non trouvé"
fi
echo ""

# Vérifier MQTT
echo "📨 Configuration MQTT:"
if grep -q "vzbenslimane.serveuttp.com" ./backend/src/main/resources/application.properties 2>/dev/null; then
    echo "  ✅ Configuré"
    MQTT_BROKER=$(grep "mqtt.broker.url" ./backend/src/main/resources/application.properties | cut -d'=' -f2)
    echo "  🌐 Broker: $MQTT_BROKER"
else
    echo "  ⚠️  Configuration non trouvée"
fi
echo ""

# URLs d'accès
echo "🔗 URLs d'accès:"
echo "  • Interface web:  http://localhost:3000"
echo "  • API REST:       http://localhost:8080/api/bms"
echo "  • Console H2:     http://localhost:8080/h2-console"
echo "  • WebSocket:      ws://localhost:8080/ws"
echo ""

# Commandes utiles
echo "💡 Commandes utiles:"
echo "  • Arrêter backend:  kill $BACKEND_PID"
echo "  • Arrêter frontend: kill $FRONTEND_PID"
echo "  • Logs backend:     tail -f /tmp/backend.log"
echo "  • Logs frontend:    tail -f /tmp/frontend.log"
echo ""
echo "================================================"
