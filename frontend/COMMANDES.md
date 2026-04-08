# 🛠️ Commandes Utiles - Seplos BMS Frontend

## 🚀 Démarrage

### Première installation
```bash
cd /home/seplos/seplos-bms-monitor/frontend
npm install
```

### Lancer l'application (dev)
```bash
npm start
```
- Ouvre http://localhost:3000
- Hot reload activé
- Source maps disponibles

### Build pour production
```bash
npm run build
```
- Crée le dossier `build/`
- Optimise et minifie
- Prêt pour déploiement

### Lancer les tests
```bash
npm test
```
- Mode interactif
- Watch mode activé

## 📦 Gestion des dépendances

### Installer une nouvelle dépendance
```bash
npm install <package-name>
```

### Installer en dev dependency
```bash
npm install --save-dev <package-name>
```

### Mettre à jour les dépendances
```bash
npm update
```

### Voir les dépendances obsolètes
```bash
npm outdated
```

### Audit de sécurité
```bash
npm audit
npm audit fix
```

## 🔍 Inspection et debug

### Analyser le bundle
```bash
npm install --save-dev webpack-bundle-analyzer
# Ajouter dans package.json scripts:
# "analyze": "source-map-explorer 'build/static/js/*.js'"
npm run build
npm run analyze
```

### Voir la structure des dépendances
```bash
npm list --depth=0
```

### Vérifier les duplications
```bash
npm dedupe
```

## 🧹 Nettoyage

### Nettoyer node_modules et réinstaller
```bash
rm -rf node_modules package-lock.json
npm install
```

### Nettoyer le cache npm
```bash
npm cache clean --force
```

### Nettoyer le build
```bash
rm -rf build
```

## 🎨 Composants

### Créer un nouveau composant
```bash
# Template de base
cat > src/components/MyNewComponent.js << 'EOF'
import React from 'react';
import { Box, Paper, Typography } from '@mui/material';

const MyNewComponent = ({ data }) => {
  return (
    <Paper elevation={2} sx={{ p: 3 }}>
      <Typography variant="h6">My New Component</Typography>
      {/* Votre contenu ici */}
    </Paper>
  );
};

export default MyNewComponent;
EOF
```

### Ajouter un nouvel onglet
```bash
# 1. Créer le composant dans src/components/
# 2. L'importer dans TabbedSystemView.js
# 3. L'ajouter au tableau tabs:

# Exemple:
# import MyNewView from './MyNewView';
#
# const tabs = [
#   ...,
#   { label: 'My New Tab', icon: <Icon />, component: MyNewView },
# ];
```

## 🎯 Routing

### Ajouter une nouvelle route
```javascript
// Dans AppMain.js
import MyNewView from './components/MyNewView';

// Dans <Routes>:
<Route path="/mynew" element={<MyNewView />} />
```

## 🌈 Thème

### Modifier les couleurs du thème
```bash
# Éditer src/contexts/ThemeContext.js
nano src/contexts/ThemeContext.js

# Modifier la section palette:
palette: {
  mode,
  primary: {
    main: '#YOUR_COLOR',
  },
  // ...
}
```

### Créer un thème custom
```javascript
// Dans votre composant
import { createTheme, ThemeProvider } from '@mui/material/styles';

const customTheme = createTheme({
  palette: {
    primary: { main: '#123456' },
  },
});

<ThemeProvider theme={customTheme}>
  {/* Votre contenu */}
</ThemeProvider>
```

## 📊 Graphiques

### Ajouter un nouveau graphique dans RealTimeDataView
```javascript
// 1. Créer le state pour les données
const [myData, setMyData] = useState([]);

// 2. Ajouter dans useEffect
setMyData(prev => {
  const newData = [...prev, { time: timeStr, value: newValue }];
  return newData.slice(-20);
});

// 3. Créer le composant graphique
<ResponsiveContainer width="100%" height={250}>
  <LineChart data={myData}>
    <CartesianGrid strokeDasharray="3 3" />
    <XAxis dataKey="time" />
    <YAxis />
    <Tooltip />
    <Legend />
    <Line type="monotone" dataKey="value" stroke="#8884d8" />
  </LineChart>
</ResponsiveContainer>
```

## 🔧 Configuration

### Variables d'environnement
```bash
# Créer/éditer .env
cat > .env << 'EOF'
REACT_APP_API_URL=http://localhost:8080/api
REACT_APP_WS_URL=ws://localhost:8080/ws
REACT_APP_MQTT_BROKER=vzbenslimane.serveuttp.com
GENERATE_SOURCEMAP=false
SKIP_PREFLIGHT_CHECK=true
EOF
```

### Utiliser les variables
```javascript
const apiUrl = process.env.REACT_APP_API_URL;
```

## 🐛 Debug

### Afficher les props d'un composant
```javascript
console.log('BMS Data:', JSON.stringify(bmsData, null, 2));
```

### React DevTools
```bash
# Dans le navigateur
F12 → Onglet "Components" ou "Profiler"
```

### Source maps en production
```bash
# Dans .env
GENERATE_SOURCEMAP=true
npm run build
```

## 📱 Test responsive

### Utiliser Chrome DevTools
```
F12 → Toggle device toolbar (Ctrl+Shift+M)
Tester différentes résolutions:
- Mobile: 375x667
- Tablet: 768x1024
- Desktop: 1920x1080
```

### Test multi-navigateurs
```bash
# Chrome
google-chrome http://localhost:3000

# Firefox
firefox http://localhost:3000

# Edge
microsoft-edge http://localhost:3000
```

## 🚢 Déploiement

### Build optimisé
```bash
npm run build
```

### Servir le build localement
```bash
npm install -g serve
serve -s build
```

### Déployer sur un serveur
```bash
# Copier le contenu de build/ vers le serveur
scp -r build/* user@server:/var/www/html/
```

## 🔍 Logs et monitoring

### Voir les logs en temps réel
```bash
# Dans la console navigateur (F12)
# Ou dans le terminal où tourne npm start
```

### Activer les logs React
```javascript
// Dans index.js, retirer <React.StrictMode>
root.render(<AppMain />);
```

## 📚 Documentation

### Générer la doc des composants
```bash
npm install --save-dev react-docgen
npx react-docgen src/components/
```

### Lancer Storybook (si installé)
```bash
npm install --save-dev @storybook/react
npx storybook init
npm run storybook
```

## ⚡ Performance

### Analyser les performances
```javascript
// Dans React DevTools → Profiler
// Enregistrer une session et analyser
```

### Lazy loading d'un composant
```javascript
import { lazy, Suspense } from 'react';

const MyHeavyComponent = lazy(() => import('./MyHeavyComponent'));

<Suspense fallback={<CircularProgress />}>
  <MyHeavyComponent />
</Suspense>
```

## 🧪 Tests

### Créer un test pour un composant
```bash
cat > src/components/MyComponent.test.js << 'EOF'
import { render, screen } from '@testing-library/react';
import MyComponent from './MyComponent';

test('renders component', () => {
  render(<MyComponent />);
  const element = screen.getByText(/my component/i);
  expect(element).toBeInTheDocument();
});
EOF
```

### Lancer un test spécifique
```bash
npm test -- MyComponent.test.js
```

### Coverage des tests
```bash
npm test -- --coverage
```

## 🔄 Git workflows

### Commit des changements
```bash
git add .
git commit -m "feat: add new real-time chart"
git push origin main
```

### Créer une branche feature
```bash
git checkout -b feature/my-new-feature
# Faire les modifications
git add .
git commit -m "feat: implement my new feature"
git push origin feature/my-new-feature
```

## 📊 Scripts npm personnalisés

### Ajouter dans package.json
```json
"scripts": {
  "dev": "npm start",
  "prod": "npm run build && serve -s build",
  "clean": "rm -rf build node_modules",
  "reinstall": "npm run clean && npm install",
  "analyze": "source-map-explorer 'build/static/js/*.js'",
  "format": "prettier --write 'src/**/*.{js,jsx,json,css}'",
  "lint": "eslint 'src/**/*.{js,jsx}'"
}
```

### Utiliser les scripts
```bash
npm run dev
npm run prod
npm run clean
npm run reinstall
```

## 🎓 Ressources utiles

### Documentation
```bash
# Ouvrir la doc Material-UI
xdg-open https://mui.com/material-ui/getting-started/

# Ouvrir la doc Recharts
xdg-open https://recharts.org/en-US/

# Ouvrir la doc React Router
xdg-open https://reactrouter.com/

# Ouvrir la doc React
xdg-open https://react.dev/
```

## 🆘 Problèmes courants

### Port 3000 déjà utilisé
```bash
# Trouver le processus
lsof -i :3000
# Tuer le processus
kill -9 <PID>
# Ou utiliser un autre port
PORT=3001 npm start
```

### Erreur de mémoire heap
```bash
export NODE_OPTIONS="--max-old-space-size=4096"
npm start
```

### CORS errors
```bash
# Vérifier le proxy dans package.json
"proxy": "http://localhost:8080"
```

### Module not found
```bash
# Réinstaller les dépendances
rm -rf node_modules package-lock.json
npm install
```

---

**Gardez ce guide sous la main pour un développement efficace! 🚀**
