# 🔧 Solution pour l'erreur 404

## Problème identifié

L'erreur "Request failed with status code 404" signifie que :
1. ✅ Le backend répond correctement sur le port 8081
2. ❌ Mais il n'y a **aucune donnée** dans la base de données H2

## Solution appliquée

### 1. Changement de port (déjà fait)

Le backend utilise maintenant le **port 8081** au lieu de 8080 (occupé par OpenProject).

Fichiers modifiés :
- `backend/src/main/resources/application.properties` → `server.port=8081`
- `frontend/package.json` → `proxy: http://localhost:8081`
- `frontend/src/services/api.js` → `API_BASE_URL: http://localhost:8081/api`

### 2. Générateur de données de test (nouveau)

Créé : `backend/src/main/java/com/seplos/bms/config/SimpleDataInitializer.java`

Ce composant :
- Génère automatiquement **50 enregistrements de test** au démarrage
- S'exécute uniquement si la base est vide
- Crée des données réalistes pour :
  - Battery Pack (tension, courant, SOC, etc.)
  - 16 Cellules avec leurs voltages
  - 4 Capteurs de température
  - Statistiques et informations système
  - Alarmes et Warnings (tous à false)

## 🚀 Pour appliquer la solution

### Étape 1 : Redémarrer le backend

Dans le terminal où tourne le backend (Ctrl+C puis) :

```bash
cd /home/seplos/seplos-bms-monitor/backend
mvn spring-boot:run
```

Vous devriez voir dans les logs :
```
📊 Génération de 50 enregistrements de test...
✅ 50 enregistrements créés!
```

### Étape 2 : Vérifier que les données sont là

```bash
curl http://localhost:8081/api/bms/latest/SEPLOS-001
```

Devrait retourner un JSON avec des données BMS.

### Étape 3 : Recharger le frontend

Dans votre navigateur, rechargez simplement la page (F5).

L'interface devrait maintenant afficher :
- ✅ Toutes les données BMS
- ✅ Les 5 onglets fonctionnels
- ✅ Les graphiques temps réel
- ✅ Sans erreur 404

## 📊 Données disponibles

Le générateur crée 50 enregistrements étalés sur les dernières 49 heures, avec :

**Battery Pack :**
- Tension : 53-55V
- Courant : -5 à +5A
- SOC : 90-100%
- Capacité : 275-295 Ah

**Cellules :**
- 16 cellules
- Voltage : ~3.32V chacune
- Status : NORMAL
- Pas d'équilibrage actif

**Températures :**
- 4 capteurs
- 13-15°C
- Status : NORMAL

**Alarmes/Warnings :**
- Toutes à false (pas d'alarme)

## 🎯 Résultat attendu

Une fois le backend redémarré avec les données de test :

1. **System Monitor** affichera :
   - Jauge SOC à ~95%
   - Tensions des cellules
   - Températures
   - Aucune alarme active

2. **Real-Time Data** montrera :
   - 6 graphiques animés
   - Données se mettant à jour

3. **History Data** permettra :
   - Voir les 50 enregistrements
   - Filtrer par date
   - Exporter en CSV/Excel (simulation)

4. **Parameter Management** et **Network Settings** :
   - Interfaces de configuration
   - Prêtes à l'emploi

## 🔍 Vérification rapide

```bash
# Vérifier que le backend tourne sur 8081
curl http://localhost:8081/api/bms/recent?hours=24

# Devrait retourner un tableau JSON avec 50 éléments

# Vérifier le frontend
# Ouvrir http://localhost:3000
# Devrait afficher l'interface sans erreur
```

## 📝 Notes

- Les données sont stockées dans `/home/seplos/seplos-bms-monitor/backend/data/bmsdb.mv.db`
- Pour réinitialiser : supprimez ce fichier et redémarrez le backend
- Le générateur ne s'exécute que si la base est vide
- Les données sont réalistes mais statiques (pas de variation en temps réel)

## 🎉 Prochaines étapes

Une fois que tout fonctionne :

1. ✅ Tester les 5 onglets
2. ✅ Activer/désactiver le mode sombre
3. ✅ Naviguer entre /system et /cards
4. ✅ Vérifier les graphiques temps réel
5. 🔜 Connecter au vrai BMS via MQTT (optionnel)

---

**Bonne utilisation de votre interface BMS Seplos! 🔋📊**
