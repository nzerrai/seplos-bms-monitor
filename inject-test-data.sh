#!/bin/bash

echo "================================================"
echo "🔋 Injection de données de test - SOC 93%"
echo "================================================"
echo ""

# Couleurs
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
BACKEND_URL="http://localhost:8081"
DATA_FILE="inject-test-data-93.json"

echo -e "${BLUE}📊 Données à injecter :${NC}"
echo "  • SOC: 93%"
echo "  • Voltage total: 54.8V"
echo "  • Courant: 2.5A  "
echo "  • Mode: STANDBY"
echo "  • 16 cellules: ~3.425V chacune"
echo ""

# Vérifier que le fichier existe
if [ ! -f "$DATA_FILE" ]; then
    echo -e "${YELLOW}⚠️  Fichier $DATA_FILE non trouvé${NC}"
    exit 1
fi

# Créer un endpoint temporaire pour l'injection (via simulation MQTT)
echo -e "${BLUE}📡 Simulation réception MQTT...${NC}"

# Méthode 1: Via script Java (recommandé pour production)
# Créer un petit script Java qui utilise MqttMessageHandler directement

# Méthode 2: Insertion directe en base (pour test rapide)
echo -e "${BLUE}💾 Insertion directe dans la base H2...${NC}"

# Générer un script SQL d'insertion
cat > /tmp/insert_bms_data.sql << 'EOF'
-- Nettoyage des anciennes données
DELETE FROM cell WHERE bms_data_id IS NOT NULL;
DELETE FROM temperature WHERE bms_data_id IS NOT NULL;
DELETE FROM bms_data;

-- Insertion des données BMS avec SOC 93%
INSERT INTO bms_data (
    id, timestamp, device_id, status, connection_status,
    total_voltage, current, power, soc, soh,
    remaining_capacity, total_capacity, nominal_capacity,
    total_cycles, charge_cycles, discharge_cycles,
    max_charge_current, max_discharge_current,
    max_charge_voltage, min_discharge_voltage,
    total_energy_charged, total_energy_discharged,
    charge_enabled, discharge_enabled, mode,
    number_of_cells_in_series, number_of_cells_in_parallel,
    chemistry
) VALUES (
    1, CURRENT_TIMESTAMP, 'SEPLOS-001', 'NORMAL', 'CONNECTED',
    54.8, 2.5, 137.0, 93.0, 98.5,
    93.0, 100.0, 100.0,
    150, 150, 150,
    50.0, 100.0,
    58.4, 44.0,
    1500.0, 1450.0,
    TRUE, TRUE, 'STANDBY',
    16, 1,
    'LiFePO4'
);

-- Insertion des cellules (16 cellules avec SOC ~93%)
INSERT INTO cell (bms_data_id, cell_number, voltage, is_balancing, internal_resistance, capacity, soc, status)
VALUES
(1, 1, 3.425, FALSE, 2.3, 100000, 93.0, 'NORMAL'),
(1, 2, 3.427, FALSE, 2.2, 100000, 93.2, 'NORMAL'),
(1, 3, 3.424, FALSE, 2.4, 99900, 92.9, 'NORMAL'),
(1, 4, 3.426, FALSE, 2.3, 100000, 93.1, 'NORMAL'),
(1, 5, 3.425, FALSE, 2.5, 99950, 93.0, 'NORMAL'),
(1, 6, 3.423, FALSE, 2.3, 100000, 92.8, 'NORMAL'),
(1, 7, 3.428, FALSE, 2.2, 100050, 93.3, 'NORMAL'),
(1, 8, 3.426, FALSE, 2.4, 100000, 93.1, 'NORMAL'),
(1, 9, 3.424, FALSE, 2.3, 99900, 92.9, 'NORMAL'),
(1, 10, 3.429, FALSE, 2.1, 100000, 93.4, 'NORMAL'),
(1, 11, 3.425, FALSE, 2.3, 100000, 93.0, 'NORMAL'),
(1, 12, 3.427, FALSE, 2.2, 100000, 93.2, 'NORMAL'),
(1, 13, 3.426, FALSE, 2.4, 99950, 93.1, 'NORMAL'),
(1, 14, 3.423, FALSE, 2.3, 100000, 92.8, 'NORMAL'),
(1, 15, 3.426, FALSE, 2.3, 100000, 93.1, 'NORMAL'),
(1, 16, 3.428, FALSE, 2.2, 100000, 93.3, 'NORMAL');

-- Insertion des températures
INSERT INTO temperature (bms_data_id, sensor_number, temperature_value, status, is_over_temperature, is_under_temperature)
VALUES
(1, 1, 22.5, 'NORMAL', FALSE, FALSE),
(1, 2, 23.1, 'NORMAL', FALSE, FALSE),
(1, 3, 22.0, 'NORMAL', FALSE, FALSE),
(1, 4, 22.8, 'NORMAL', FALSE, FALSE),
(1, 5, 23.5, 'NORMAL', FALSE, FALSE),
(1, 6, 22.3, 'NORMAL', FALSE, FALSE);
EOF

echo -e "${GREEN}✅ Script SQL créé${NC}"
echo ""

# Méthode 3: Via l'API REST si un endpoint d'injection existe
echo -e "${BLUE}🔍 Tentative d'accès à la base H2...${NC}"
echo ""
echo "Pour injecter les données, exécutez :"
echo ""
echo -e "${YELLOW}Option 1 - Via console H2 web:${NC}"
echo "  1. Ouvrez: http://localhost:8081/h2-console"
echo "  2. JDBC URL: jdbc:h2:file:./data/bmsdb"
echo "  3. User: sa, Password: (vide)"
echo "  4. Copiez/collez le contenu de: /tmp/insert_bms_data.sql"
echo ""
echo -e "${YELLOW}Option 2 - Via ligne de commande:${NC}"
echo "  cd backend"
echo "  java -cp ~/.m2/repository/com/h2database/h2/2.2.224/h2-2.2.224.jar org.h2.tools.RunScript \\"
echo "    -url 'jdbc:h2:file:./data/bmsdb' -user sa -script /tmp/insert_bms_data.sql"
echo ""

echo -e "${GREEN}✅ Fichier SQL prêt: /tmp/insert_bms_data.sql${NC}"
echo ""
echo "================================================"
echo "📌 Vérification après injection:"
echo "================================================"
echo "  curl http://localhost:8081/api/bms/latest/SEPLOS-001"
echo ""
