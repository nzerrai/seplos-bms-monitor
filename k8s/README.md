# Déploiement Kubernetes - SEPLOS BMS Monitor

Ce dossier contient les manifests Kubernetes pour déployer l'application SEPLOS BMS Monitor sur un cluster Kubernetes local.

## 📋 Prérequis

- **Kubernetes** (minikube, kind, k3s, ou Docker Desktop avec Kubernetes activé)
- **kubectl** configuré
- **Docker** pour builder les images

## 🚀 Déploiement rapide

```bash
# Rendre les scripts exécutables
chmod +x deploy.sh undeploy.sh

# Déployer l'application
./deploy.sh
```

Le script va:
1. Builder les images Docker (backend et frontend)
2. Créer le namespace `bms-monitor`
3. Déployer les ConfigMaps
4. Déployer le backend et le frontend
5. Attendre que les pods soient prêts

## 🌐 Accès à l'application

Une fois déployé:
- **Frontend**: http://localhost:30080
- **Backend API**: http://localhost:30080/api
- **Health check**: http://localhost:30080/health

## 📦 Structure des manifests

```
k8s/
├── namespace.yaml              # Namespace bms-monitor
├── backend-configmap.yaml      # Configuration du backend
├── backend-deployment.yaml     # Déploiement + Service backend
├── frontend-deployment.yaml    # Déploiement + Service frontend
├── deploy.sh                   # Script de déploiement automatique
├── undeploy.sh                 # Script de suppression
└── README.md                   # Ce fichier
```

## 🔧 Configuration

### Backend
- **Port**: 8081
- **Replicas**: 1
- **Resources**:
  - Requests: 512Mi RAM, 250m CPU
  - Limits: 1Gi RAM, 1000m CPU
- **Probes**: Health checks sur `/actuator/health`

### Frontend
- **Port**: 80 (NodePort: 30080)
- **Replicas**: 1
- **Resources**:
  - Requests: 64Mi RAM, 50m CPU
  - Limits: 128Mi RAM, 200m CPU
- **Nginx**: Reverse proxy vers le backend

## 🛠️ Commandes utiles

### Voir l'état des pods
```bash
kubectl get pods -n bms-monitor
kubectl get services -n bms-monitor
```

### Consulter les logs
```bash
# Backend
kubectl logs -f -l app=bms-backend -n bms-monitor

# Frontend
kubectl logs -f -l app=bms-frontend -n bms-monitor
```

### Redémarrer les déploiements
```bash
kubectl rollout restart deployment -n bms-monitor
```

### Scaler les replicas
```bash
kubectl scale deployment bms-backend --replicas=2 -n bms-monitor
```

### Port-forward (alternative au NodePort)
```bash
# Frontend
kubectl port-forward -n bms-monitor svc/bms-frontend 8080:80

# Backend
kubectl port-forward -n bms-monitor svc/bms-backend 8081:8081
```

### Décrire une ressource
```bash
kubectl describe pod -l app=bms-backend -n bms-monitor
kubectl describe service bms-frontend -n bms-monitor
```

## 🗑️ Suppression

Pour supprimer complètement le déploiement:
```bash
./undeploy.sh
```

Ou manuellement:
```bash
kubectl delete namespace bms-monitor
```

Pour supprimer aussi les images Docker:
```bash
docker rmi bms-backend:latest bms-frontend:latest
```

## 🔍 Troubleshooting

### Les pods ne démarrent pas
```bash
# Vérifier les événements
kubectl get events -n bms-monitor --sort-by='.lastTimestamp'

# Décrire le pod problématique
kubectl describe pod <pod-name> -n bms-monitor
```

### Problème d'image
Si vous utilisez Minikube, assurez-vous d'utiliser le daemon Docker de Minikube:
```bash
eval $(minikube docker-env)
```

### Le backend ne peut pas se connecter
Vérifiez les logs du backend:
```bash
kubectl logs -f -l app=bms-backend -n bms-monitor
```

### NodePort non accessible
Avec Minikube, utilisez:
```bash
minikube service bms-frontend -n bms-monitor
```

## 📊 Monitoring

Pour surveiller les ressources:
```bash
# Utilisation des ressources
kubectl top pods -n bms-monitor
kubectl top nodes

# Dashboard Kubernetes (si installé)
kubectl proxy
# Puis ouvrir: http://localhost:8001/api/v1/namespaces/kubernetes-dashboard/services/https:kubernetes-dashboard:/proxy/
```

## 🔐 Production

Pour un déploiement production, considérez:
1. Utiliser des **Ingress** au lieu de NodePort
2. Ajouter des **NetworkPolicies** pour la sécurité
3. Configurer des **PersistentVolumes** pour les données
4. Utiliser des **Secrets** pour les credentials
5. Mettre en place un **HorizontalPodAutoscaler**
6. Configurer des **ResourceQuotas** et **LimitRanges**
7. Activer le monitoring (Prometheus/Grafana)
8. Configurer un registry privé pour les images
