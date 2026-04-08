#!/bin/bash

echo "=========================================="
echo "Démarrage du Frontend Seplos BMS Monitor"
echo "=========================================="

cd frontend

echo "Vérification de Node.js et npm..."
if ! command -v npm &> /dev/null
then
    echo "npm n'est pas installé. Installation requise."
    exit 1
fi

if [ ! -d "node_modules" ]; then
    echo "Installation des dépendances..."
    npm install
fi

echo "Démarrage de l'application React..."
npm start
