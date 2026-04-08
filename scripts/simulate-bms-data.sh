#!/bin/bash
# Script de simulation de données BMS
# Usage: ./simulate-bms-data.sh [interval_seconds]

INTERVAL=${1:-5}
API_URL="http://localhost:8081/api/bms/test-data"

echo "🔋 Simulation BMS - Injection toutes les ${INTERVAL}s"
echo "   Appuyez sur Ctrl+C pour arrêter"
echo ""

while true; do
    # Générer des valeurs aléatoires réalistes
    SOC=$(echo "scale=1; 80 + ($RANDOM % 20)" | bc)
    SOH=$(echo "scale=1; 95 + ($RANDOM % 5)" | bc)
    VOLTAGE=$(echo "scale=2; 52 + ($RANDOM % 200) / 100" | bc)
    CURRENT=$(echo "scale=1; -10 + ($RANDOM % 20)" | bc)
    POWER=$(echo "scale=1; $VOLTAGE * $CURRENT" | bc 2>/dev/null | tr -d '-' || echo "0")
    TEMP1=$(echo "scale=1; 22 + ($RANDOM % 80) / 10" | bc)
    TEMP2=$(echo "scale=1; 22 + ($RANDOM % 80) / 10" | bc)
    TEMP3=$(echo "scale=1; 22 + ($RANDOM % 80) / 10" | bc)
    TEMP4=$(echo "scale=1; 22 + ($RANDOM % 80) / 10" | bc)

    # Mode basé sur le courant
    if (( $(echo "$CURRENT > 0" | bc -l) )); then
        MODE="CHARGING"
    elif (( $(echo "$CURRENT < 0" | bc -l) )); then
        MODE="DISCHARGING"
    else
        MODE="IDLE"
    fi

    # Générer les tensions des cellules (3.3V base avec variation)
    CELLS=""
    for i in {1..16}; do
        CELL_V=$((3300 + RANDOM % 50))
        BALANCING="false"
        if [ $((RANDOM % 10)) -eq 0 ]; then
            BALANCING="true"
        fi
        CELLS="${CELLS}{\"cellNumber\": $i, \"voltage\": $CELL_V, \"isBalancing\": $BALANCING, \"soc\": $SOC}"
        if [ $i -lt 16 ]; then
            CELLS="${CELLS},"
        fi
    done

    # Créer le payload JSON
    JSON='{
        "deviceId": "SEPLOS-001",
        "batteryPack": {
            "totalVoltage": '"$VOLTAGE"',
            "current": '"$CURRENT"',
            "power": '"$POWER"',
            "soc": '"$SOC"',
            "soh": '"$SOH"',
            "remainingCapacity": '"$SOC"',
            "totalCapacity": 100,
            "nominalCapacity": 100,
            "mode": "'"$MODE"'",
            "chargeEnabled": true,
            "dischargeEnabled": true,
            "numberOfCellsInSeries": 16,
            "numberOfCellsInParallel": 1,
            "chemistry": "LiFePO4"
        },
        "cells": ['"$CELLS"'],
        "temperatures": [
            {"sensorNumber": 1, "value": '"$TEMP1"'},
            {"sensorNumber": 2, "value": '"$TEMP2"'},
            {"sensorNumber": 3, "value": '"$TEMP3"'},
            {"sensorNumber": 4, "value": '"$TEMP4"'}
        ],
        "alarms": {},
        "warnings": {},
        "systemInfo": {
            "bmsModel": "Seplos BMS V3",
            "firmwareVersion": "3.2.1"
        }
    }'

    # Envoyer les données
    RESULT=$(curl -s -X POST "$API_URL" -H "Content-Type: application/json" -d "$JSON" 2>/dev/null)

    TIMESTAMP=$(date '+%H:%M:%S')
    echo "[$TIMESTAMP] SOC: ${SOC}% | V: ${VOLTAGE}V | I: ${CURRENT}A | Mode: $MODE | Temp: ${TEMP1}°C"

    sleep $INTERVAL
done
