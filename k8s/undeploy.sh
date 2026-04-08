#!/bin/bash
set -e

echo "🗑️  Suppression du déploiement SEPLOS BMS Monitor"
echo "=============================================="

YELLOW='\033[1;33m'
GREEN='\033[0;32m'
NC='\033[0m'

echo -e "\n${YELLOW}Suppression des ressources Kubernetes...${NC}"

kubectl delete namespace bms-monitor --ignore-not-found=true

echo -e "\n${GREEN}✅ Déploiement supprimé${NC}"
echo ""
echo -e "${YELLOW}💡 Pour supprimer aussi les images Docker:${NC}"
echo "  docker rmi bms-backend:latest bms-frontend:latest"
echo ""
