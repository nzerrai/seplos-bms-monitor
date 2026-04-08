#!/bin/bash
set -e

echo "🚀 Déploiement de SEPLOS BMS Monitor sur Kubernetes"
echo "=================================================="

# Couleurs
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Répertoire racine
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(dirname "$SCRIPT_DIR")"

echo -e "\n${BLUE}📦 Étape 1: Build des images Docker${NC}"
echo "------------------------------------"

# Build backend
echo -e "${YELLOW}Building backend image...${NC}"
cd "$ROOT_DIR/backend"
docker build -t bms-backend:latest .
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Backend image built successfully${NC}"
else
    echo "❌ Erreur lors du build de l'image backend"
    exit 1
fi

# Build frontend
echo -e "\n${YELLOW}Building frontend image...${NC}"
cd "$ROOT_DIR/frontend"
docker build -t bms-frontend:latest .
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Frontend image built successfully${NC}"
else
    echo "❌ Erreur lors du build de l'image frontend"
    exit 1
fi

echo -e "\n${BLUE}🎯 Étape 2: Déploiement sur Kubernetes${NC}"
echo "----------------------------------------"

cd "$SCRIPT_DIR"

# Créer le namespace
echo -e "${YELLOW}Creating namespace...${NC}"
kubectl apply -f namespace.yaml
echo -e "${GREEN}✓ Namespace created${NC}"

# Déployer les ConfigMaps
echo -e "\n${YELLOW}Deploying ConfigMaps...${NC}"
kubectl apply -f backend-configmap.yaml
echo -e "${GREEN}✓ ConfigMaps deployed${NC}"

# Déployer le backend
echo -e "\n${YELLOW}Deploying backend...${NC}"
kubectl apply -f backend-deployment.yaml
echo -e "${GREEN}✓ Backend deployed${NC}"

# Déployer le frontend
echo -e "\n${YELLOW}Deploying frontend...${NC}"
kubectl apply -f frontend-deployment.yaml
echo -e "${GREEN}✓ Frontend deployed${NC}"

echo -e "\n${BLUE}⏳ Attente du démarrage des pods...${NC}"
echo "-----------------------------------"
kubectl wait --for=condition=ready pod -l app=bms-backend -n bms-monitor --timeout=120s
kubectl wait --for=condition=ready pod -l app=bms-frontend -n bms-monitor --timeout=60s

echo -e "\n${GREEN}✅ Déploiement terminé avec succès!${NC}"
echo "===================================="

echo -e "\n${BLUE}📊 État du déploiement:${NC}"
kubectl get pods -n bms-monitor
kubectl get services -n bms-monitor

echo -e "\n${GREEN}🌐 Accès à l'application:${NC}"
echo "  Frontend: http://localhost:30080"
echo "  Backend API: http://localhost:30080/api"
echo ""
echo -e "${YELLOW}💡 Commandes utiles:${NC}"
echo "  Logs backend:  kubectl logs -f -l app=bms-backend -n bms-monitor"
echo "  Logs frontend: kubectl logs -f -l app=bms-frontend -n bms-monitor"
echo "  Redémarrer:    kubectl rollout restart deployment -n bms-monitor"
echo "  Supprimer:     kubectl delete namespace bms-monitor"
echo ""
