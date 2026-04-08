#!/bin/bash

echo "🚀 SEPLOS BMS PRO - Ultra Modern Interface"
echo "==========================================="
echo ""

# Couleurs
GREEN='\033[0;32m'
CYAN='\033[0;36m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Vérifier si les serveurs sont déjà en cours d'exécution
if pgrep -f "spring-boot:run" > /dev/null; then
    echo -e "${GREEN}✓${NC} Backend déjà en cours d'exécution"
else
    echo -e "${YELLOW}⟳${NC} Démarrage du backend..."
    cd /home/seplos/seplos-bms-monitor/backend
    nohup mvn spring-boot:run > /tmp/backend.log 2>&1 &
    sleep 5
    echo -e "${GREEN}✓${NC} Backend démarré (PID: $(pgrep -f spring-boot:run))"
fi

if pgrep -f "react-scripts start" > /dev/null; then
    echo -e "${GREEN}✓${NC} Frontend déjà en cours d'exécution"
else
    echo -e "${YELLOW}⟳${NC} Démarrage du frontend..."
    cd /home/seplos/seplos-bms-monitor/frontend
    BROWSER=none nohup npm start > /tmp/frontend.log 2>&1 &
    sleep 10
    echo -e "${GREEN}✓${NC} Frontend démarré (PID: $(pgrep -f "react-scripts start"))"
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo -e "${CYAN}🌐 URLs:${NC}"
echo "  Frontend:  http://localhost:3000"
echo "  Backend:   http://localhost:8081"
echo "  API:       http://localhost:8081/api/bms"
echo ""
echo -e "${CYAN}📊 Views disponibles:${NC}"
echo "  🎛️  Dashboard         - Vue d'ensemble avec jauge SOC"
echo "  🧊 3D Cells          - Visualisation 3D des cellules"
echo "  📈 Live Monitoring   - Graphiques temps réel"
echo "  ⚠️  Alarm Center      - Centre d'alertes et timeline"
echo "  📊 Analytics         - Analyse de performance"
echo "  🎮 Control Center    - Contrôle des fonctions BMS"
echo ""
echo -e "${CYAN}🧪 Test:${NC}"
echo "  curl -X POST http://localhost:8081/api/bms/test-data \\"
echo "    -H 'Content-Type: application/json' \\"
echo "    -d @mqtt-test-data.json"
echo ""
echo -e "${CYAN}📝 Logs:${NC}"
echo "  Backend:  tail -f /tmp/backend.log"
echo "  Frontend: tail -f /tmp/frontend.log"
echo ""
echo -e "${CYAN}🛑 Arrêt:${NC}"
echo "  pkill -f 'spring-boot:run'"
echo "  pkill -f 'react-scripts start'"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo -e "${GREEN}✨ Interface prête !${NC} Ouvrez ${CYAN}http://localhost:3000${NC}"
