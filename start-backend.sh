#!/bin/bash

echo "=========================================="
echo "Démarrage du Backend Seplos BMS Monitor"
echo "=========================================="

cd backend

echo "Vérification de Maven..."
if ! command -v mvn &> /dev/null
then
    echo "Maven n'est pas installé. Installation requise."
    exit 1
fi

echo "Nettoyage et compilation du projet..."
mvn clean install -DskipTests

if [ $? -eq 0 ]; then
    echo "Compilation réussie!"
    echo "Démarrage de l'application..."
    mvn spring-boot:run
else
    echo "Erreur lors de la compilation"
    exit 1
fi
