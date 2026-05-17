# Guide d'utilisation — I-EMR

**Intelligent Electronic Medical Record System** — Dossier médical électronique pour administration hospitalière, médecins et patients.

---

## 1. Installation et démarrage

### Prérequis

- Docker Desktop installé et démarré
- Ports libres : **3000** (frontend), **8000** (API), **5432** (PostgreSQL)

### Lancer l'application

```bash
cd i-emr
docker compose up --build
```

À la première installation, si la base était déjà créée sans migrations :

```bash
docker compose down -v
docker compose up --build
```

### Accès

| Service   | URL                      |
|-----------|--------------------------|
| Interface | http://localhost:3000    |
| API       | http://localhost:8000/api |
| Admin Django | http://localhost:8000/admin |

### Compte administrateur par défaut

- **Identifiant :** `admin`
- **Mot de passe :** `admin123`

---

## 2. Connexion et inscription

1. Ouvrez http://localhost:3000
2. Cliquez sur **Connexion** ou **S'inscrire**
3. Les patients et médecins peuvent créer un compte via **Inscription** (rôle Patient ou Médecin)
4. Après inscription, connectez-vous avec vos identifiants

**Astuce :** Basculez le thème clair/sombre avec le bouton en haut à droite une fois connecté.

---

## 3. Rôles et permissions

### Administrateur

- Vue globale : statistiques, graphiques rendez-vous et diagnostics
- Gestion : **Patients**, **Médecins**, **Rendez-vous**, **Consultations**
- Mise à jour des statuts de rendez-vous (Confirmer, Terminer, Annuler)

### Médecin

- **Patients** : recherche et consultation des dossiers
- **Rendez-vous** : confirmation et clôture
- **Consultations** : création (symptômes, diagnostic, traitement)
- **Ordonnances** : liste + **Exporter PDF**
- **Analyses** : résultats de laboratoire
- **Assistant IA** : prédiction indicative à partir des symptômes (ne remplace pas un diagnostic médical)

### Patient

- **Tableau de bord** : résumé personnel
- **Dossier médical** : modifier groupe sanguin, allergies, antécédents, contact d'urgence ; téléverser documents (carnet, analyses)
- **Rendez-vous** : réservation avec un médecin (date, motif)
- **Ordonnances** et **Analyses** : consultation et téléchargement PDF si disponible (ajoutées par le médecin)

---

## 4. Fonctionnalités détaillées

### Réserver un rendez-vous (patient)

1. Menu **Rendez-vous**
2. Sélectionnez un médecin, date/heure, motif
3. Cliquez **Réserver un rendez-vous**
4. Pour annuler : bouton **Annuler** sur un rendez-vous « planifié »

### Gérer un rendez-vous (médecin / admin)

| Statut actuel | Actions possibles        |
|---------------|--------------------------|
| Planifié      | Confirmer, Annuler       |
| Confirmé      | Marquer terminé, Annuler |
| Terminé       | — (lecture seule)        |
| Annulé        | — (lecture seule)        |

### Créer une consultation (médecin)

1. Menu **Consultations**
2. Patient, symptômes, diagnostic, plan de traitement, notes
3. **Enregistrer la consultation**

### Assistant IA (médecin)

1. Menu **Assistant IA**
2. Cliquez sur les cartes symptômes (fièvre, toux, etc.)
3. **Lancer l'analyse**
4. Consultez la pathologie suggérée et les scores de confiance

> ⚠️ Outil pédagogique uniquement — ne pas utiliser seul pour une décision clinique.

### Exporter une ordonnance en PDF

1. Menu **Ordonnances**
2. Cliquez **Exporter PDF** sur la ligne souhaitée

---

## 5. Guide dans l'application

Une fois connecté, ouvrez **Aide / Guide** dans le menu latéral pour un rappel adapté à votre rôle.

---

## 6. Dépannage

| Problème | Solution |
|----------|----------|
| Page blanche au chargement | Attendre le démarrage Docker ; rafraîchir |
| Erreur 401 / déconnexion | Se reconnecter ; tokens JWT expirés |
| Tables manquantes en base | `docker compose down -v` puis `up --build` |
| Boutons sans effet | Vérifier que le backend répond sur le port 8000 |

---

## 7. Stack technique (référence projet)

- **Backend :** Django REST, PostgreSQL, JWT, scikit-learn
- **Frontend :** React, Vite, Tailwind CSS
- **Déploiement :** Docker Compose

---

*Projet académique — module biomédical. Pour toute démonstration, utilisez des données fictives conformes au RGPD.*
