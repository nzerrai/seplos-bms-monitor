# Epics et User Stories - Seplos BMS Monitor v2.0

## Epic 1 : Graphiques Historiques Multi-Périodes

### User Stories
- En tant qu'utilisateur, je veux sélectionner une période (1h, 6h, 24h, 7j, 30j, 1an) pour visualiser l'historique de mes batteries afin de comprendre les patterns de charge/décharge.
- En tant qu'utilisateur, je veux voir plusieurs graphiques synchronisés (SOC, courant, températures, tensions cellules) pour analyser le comportement global de mon installation.
- En tant qu'utilisateur, je veux zoomer et naviguer dans le temps sur les graphiques pour explorer des événements précis.
- En tant qu'utilisateur, je veux comparer deux périodes sur le même graphique pour mesurer l'impact de mes changements d'habitudes ou d'événements.

## Epic 2 : Notifications Email/SMS

### User Stories
- En tant qu'utilisateur, je veux recevoir une alerte email instantanée (<30s) en cas d'alarme critique afin d'être informé même si je ne suis pas devant le dashboard.
- En tant qu'utilisateur, je veux configurer plusieurs destinataires email pour que toute l'équipe ou ma famille soit informée en cas d'incident.
- En tant qu'utilisateur, je veux tester l'envoi d'email depuis l'interface pour valider la configuration SMTP.
- En tant qu'utilisateur, je veux que les emails contiennent toutes les informations utiles (type d'alarme, valeur, seuil, recommandation, lien dashboard).
- En tant qu'utilisateur, je veux éviter le spam en cas de cascade d'alarmes (grouping, cooldown).

## Epic 3 : Diagnostic à Distance

### User Stories
- En tant qu'installateur, je veux accéder aux historiques de mes clients à distance pour diagnostiquer les problèmes sans déplacement inutile.
- En tant qu'utilisateur, je veux exporter ou capturer les graphiques pour les partager lors d'un audit ou d'un support technique.

## Epic 4 : Intégration Écosystème

### User Stories
- En tant que développeur, je veux accéder aux données BMS via une API REST pour intégrer le monitoring dans Home Assistant ou d'autres outils domotiques.
- En tant qu'utilisateur avancé, je veux que l'API expose toutes les métriques importantes (SOC, voltage, courant, températures, alarmes).

## Epic 5 : Reporting & Compliance

### User Stories
- En tant que gestionnaire, je veux exporter les historiques et alarmes pour générer des rapports de conformité (audit ISO, maintenance).
- En tant qu'utilisateur, je veux que le système conserve l'historique des alarmes et des données pour analyse longue durée.

## Epic 6 : Professionnalisme & Confiance

### User Stories
- En tant qu'utilisateur B2B, je veux une interface professionnelle et fiable pour crédibiliser le système auprès de mes clients et partenaires.
- En tant qu'utilisateur, je veux une documentation claire pour installer, configurer et dépanner le système.
