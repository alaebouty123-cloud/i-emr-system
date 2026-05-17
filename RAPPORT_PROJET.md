# Rapport de projet — I-EMR

**Intelligent Electronic Medical Record System**  
*Système intelligent de dossier médical électronique*

---

**Module :** Biomédical — Projet de fin de module  
**Type :** Application web full-stack  
**Année académique :** 2025–2026  

---

## Table des matières

1. [Résumé exécutif](#1-résumé-exécutif)
2. [Introduction et contexte](#2-introduction-et-contexte)
3. [Objectifs du projet](#3-objectifs-du-projet)
4. [Architecture du système](#4-architecture-du-système)
5. [Stack technique](#5-stack-technique)
6. [Fonctionnement de l'application](#6-fonctionnement-de-lapplication)
7. [Module d'intelligence artificielle](#7-module-dintelligence-artificielle)
8. [Sécurité et gestion des accès](#8-sécurité-et-gestion-des-accès)
9. [Points forts du projet](#9-points-forts-du-projet)
10. [Guide d'installation et d'exécution](#10-guide-dinstallation-et-dexécution)
11. [Structure du projet](#11-structure-du-projet)
12. [API REST principale](#12-api-rest-principale)
13. [Interface utilisateur](#13-interface-utilisateur)
14. [Limites et perspectives](#14-limites-et-perspectives)
15. [Conclusion](#15-conclusion)

---

## 1. Résumé exécutif

**I-EMR** est une plateforme web de **dossier médical électronique (DME)** destinée à digitaliser la relation entre **administrateurs hospitaliers**, **médecins** et **patients**. Le système permet la gestion des profils patients, des rendez-vous, des consultations, des ordonnances (avec export PDF), des analyses de laboratoire et intègre un **assistant IA** basé sur l'apprentissage automatique pour une aide indicative à l'analyse des symptômes.

L'application est **containerisée avec Docker**, expose une **API REST sécurisée par JWT** et propose une **interface React moderne**, responsive, avec thème clair/sombre.

---

## 2. Introduction et contexte

La numérisation des services de santé impose des outils fiables pour centraliser les informations médicales, réduire les erreurs et améliorer la coordination entre acteurs. Les dossiers papier sont difficiles à partager, sujets à la perte et peu adaptés au suivi en temps réel.

**I-EMR** répond à ce besoin en proposant :

- Un **espace patient** pour consulter son historique et gérer son profil médical ;
- Un **espace médecin** pour documenter les consultations et délivrer des ordonnances ;
- Un **espace administrateur** pour une vision globale de l'activité ;
- Une **couche d'aide à la décision** (IA) réservée aux professionnels.

> **Note :** Ce projet est à visée **pédagogique et de démonstration**. Il ne remplace pas un dispositif médical certifié ni un diagnostic clinique professionnel.

---

## 3. Objectifs du projet

### 3.1 Objectif général

Concevoir et implémenter un système complet de gestion de dossiers médicaux électroniques, accessible via navigateur, avec authentification multi-rôles et module d'analyse de symptômes.

### 3.2 Objectifs spécifiques

| Objectif | Description |
|----------|-------------|
| **Authentification** | Inscription, connexion, tokens JWT avec rafraîchissement |
| **RBAC** | Contrôle d'accès par rôle : Admin, Médecin, Patient |
| **Gestion clinique** | Patients, médecins, rendez-vous, consultations, ordonnances, analyses |
| **Dossier patient** | Groupe sanguin, allergies, antécédents, upload de documents |
| **Tableaux de bord** | Statistiques et graphiques adaptés à chaque rôle |
| **IA** | Prédiction indicative de pathologies à partir de symptômes |
| **Export** | Génération de prescriptions au format PDF |
| **Déploiement** | Stack Docker Compose reproductible |

---

## 4. Architecture du système

### 4.1 Vue d'ensemble

L'architecture suit le modèle **client–serveur** en trois couches :

```
┌─────────────────────────────────────────────────────────────┐
│                    NAVIGATEUR (Client)                       │
│              React 18 + Vite + Tailwind CSS                  │
│                    http://localhost:3000                     │
└───────────────────────────┬─────────────────────────────────┘
                            │ HTTP / JSON (JWT Bearer)
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                 SERVEUR API (Backend)                        │
│         Django 5 + Django REST Framework + Gunicorn          │
│                    http://localhost:8000/api                 │
└───────────────┬─────────────────────────┬───────────────────┘
                │                         │
                ▼                         ▼
┌───────────────────────┐   ┌───────────────────────────────┐
│   PostgreSQL 16       │   │  Fichiers média (volumes)      │
│   Base relationnelle  │   │  Documents, analyses, PDF      │
└───────────────────────┘   └───────────────────────────────┘
```

### 4.2 Conteneurs Docker

| Service | Rôle | Port |
|---------|------|------|
| **postgres** | Base de données | 5432 |
| **backend** | API Django + Gunicorn | 8000 |
| **frontend** | Serveur de dev Vite | 3000 |

### 4.3 Applications Django (backend)

| Application | Responsabilité |
|-------------|----------------|
| `accounts` | Utilisateur personnalisé, JWT, inscription |
| `patients` | Profil patient, fichiers médicaux |
| `doctors` | Profil médecin, spécialisation |
| `appointments` | Rendez-vous et statuts |
| `consultations` | Comptes rendus de consultation |
| `prescriptions` | Ordonnances + export PDF |
| `analyses` | Analyses de laboratoire |
| `ai_module` | Modèle ML et prédiction |
| `dashboard` | Statistiques par rôle |

---

## 5. Stack technique

### 5.1 Backend

| Technologie | Version / usage |
|-------------|-----------------|
| **Python** | 3.11 |
| **Django** | 5.0 — framework web |
| **Django REST Framework** | API REST |
| **SimpleJWT** | Authentification JWT |
| **PostgreSQL** | 16 — SGBD relationnel |
| **psycopg2** | Connecteur PostgreSQL |
| **scikit-learn** | DecisionTreeClassifier (IA) |
| **pandas / numpy** | Traitement des données IA |
| **ReportLab** | Génération PDF des ordonnances |
| **Pillow** | Images et uploads |
| **Gunicorn** | Serveur WSGI en production |
| **WhiteNoise** | Fichiers statiques (admin Django) |
| **django-cors-headers** | CORS pour le frontend |
| **django-filter** | Filtres API |

### 5.2 Frontend

| Technologie | Usage |
|-------------|--------|
| **React** | 18 — interface utilisateur |
| **Vite** | Build et serveur de développement |
| **React Router** | Navigation SPA |
| **Tailwind CSS** | Design system responsive |
| **Axios** | Client HTTP + intercepteurs JWT |
| **Chart.js / react-chartjs-2** | Graphiques du tableau de bord |

### 5.3 DevOps

| Technologie | Usage |
|-------------|--------|
| **Docker** | Conteneurisation |
| **Docker Compose** | Orchestration multi-services |
| **Volumes Docker** | Persistance PostgreSQL et médias |

---

## 6. Fonctionnement de l'application

### 6.1 Rôles utilisateurs

#### Administrateur (`admin`)

- Vue globale : nombre de patients, médecins, rendez-vous, consultations ;
- Graphiques : répartition des rendez-vous par statut, diagnostics fréquents ;
- Gestion : liste des patients, médecins, rendez-vous, consultations ;
- Mise à jour des statuts de rendez-vous.

**Compte par défaut :** `admin` / `admin123` (créé au premier démarrage Docker).

#### Médecin (`doctor`)

- Liste et recherche des **patients** ;
- **Rendez-vous** : confirmer, terminer, annuler ;
- **Consultations** : créer (symptômes, diagnostic, plan de traitement) ;
- **Ordonnances** : créer à partir d'une consultation, exporter en PDF ;
- **Analyses labo** : saisir / mettre à jour les résultats ;
- **Assistant IA** : analyse indicative des symptômes.

#### Patient (`patient`)

- **Dossier médical** : modifier groupe sanguin, allergies, antécédents, contacts d'urgence ;
- **Documents** : téléverser carnet de santé, anciennes analyses (PDF, images) ;
- **Rendez-vous** : réserver avec un médecin, annuler si planifié ;
- **Consultations, ordonnances, analyses** : consultation en lecture seule ;
- Export PDF des ordonnances reçues.

> L'inscription publique propose les rôles **Patient** et **Médecin** uniquement. Le rôle **Admin** est créé automatiquement par le système.

### 6.2 Flux métier principal

```
Patient s'inscrit / se connecte
        │
        ▼
Patient complète son dossier médical (profil + fichiers)
        │
        ▼
Patient réserve un rendez-vous ──────────► Médecin confirme le RDV
        │
        ▼
Médecin crée une consultation (diagnostic, traitement)
        │
        ├──► Médecin utilise l'Assistant IA (optionnel, indicatif)
        │
        ▼
Médecin crée une ordonnance liée à la consultation
        │
        ▼
Patient consulte ordonnance et télécharge le PDF
```

### 6.3 Statuts des rendez-vous

| Statut | Description |
|--------|-------------|
| `scheduled` | Planifié |
| `confirmed` | Confirmé par le médecin |
| `completed` | Consultation terminée |
| `cancelled` | Annulé |
| `no_show` | Patient absent |

---

## 7. Module d'intelligence artificielle

### 7.1 Principe

Le module `ai_module` utilise un **DecisionTreeClassifier** (scikit-learn), entraîné sur un jeu de données CSV (`symptoms_dataset.csv`).

### 7.2 Entrées et sorties

**Symptômes (booléens) :**

- Fièvre (`fever`)
- Toux (`cough`)
- Fatigue (`fatigue`)
- Mal de tête (`headache`)

**Pathologies prédites (exemples) :** grippe, COVID-19, migraine, infection, etc.

**Sortie API :** pathologie suggérée + scores de confiance par classe.

### 7.3 Accès

- Endpoint : `POST /api/ai/predict/`
- **Réservé aux médecins** (et administrateurs côté API)
- Message de disclaimer : outil **indicatif**, non substitut au diagnostic médical

### 7.4 Entraînement

Le modèle est chargé / entraîné automatiquement au démarrage du conteneur backend (`entrypoint.sh`).

---

## 8. Sécurité et gestion des accès

| Mécanisme | Implémentation |
|-----------|----------------|
| **Authentification** | JWT (access + refresh tokens) |
| **Autorisation** | Rôles + permissions DRF personnalisées |
| **CORS** | Origines limitées (localhost:3000) |
| **Mots de passe** | Hash Django (PBKDF2) |
| **Uploads** | Taille limitée, stockage sur volume `media_data` |
| **Filtrage des données** | Chaque rôle ne voit que ses données (ex. patient → ses RDV uniquement) |

**Recommandations production :** `DEBUG=False`, clé secrète forte, HTTPS, rotation des tokens, audit RGPD.

---

## 9. Points forts du projet

### 9.1 Techniques

- **Architecture moderne** : séparation frontend / backend / base de données ;
- **API REST complète** et documentée par endpoints ;
- **Docker Compose** : installation en une commande, environnement reproductible ;
- **JWT + refresh** : sessions stateless adaptées aux SPA ;
- **RBAC fin** : permissions par vue et par objet ;
- **IA intégrée** : pipeline ML réel (entraînement + inférence) ;
- **Export PDF** : ordonnances professionnalisées (ReportLab).

### 9.2 Fonctionnels

- **Trois espaces distincts** cohérents avec la réalité hospitalière ;
- **Dossier patient numérique** : profil éditable + documents ;
- **Chaîne clinique complète** : RDV → consultation → ordonnance ;
- **Tableaux de bord analytiques** avec graphiques (admin) ;
- **Guide d'utilisation** intégré dans l'application.

### 9.3 Ergonomie (UX / UI)

- Interface **premium** (Tailwind, cartes, animations légères) ;
- **Thème clair / sombre** ;
- **Responsive** (menu mobile, sidebar) ;
- Boutons d'action explicites (confirmer RDV, exporter PDF, etc.) ;
- Messages et textes **adaptés au rôle** (ex. page Ordonnances).

---

## 10. Guide d'installation et d'exécution

### 10.1 Prérequis

- **Docker Desktop** installé et démarré (Windows, macOS ou Linux)
- Ports libres : **3000**, **8000**, **5432**
- Connexion Internet (premier build : téléchargement des images)

### 10.2 Lancement avec Docker (recommandé)

```powershell
cd chemin\vers\i-emr
docker compose up --build
```

Attendre dans les logs :

```
frontend-1  |   VITE v5.x.x  ready in ...
frontend-1  |   ➜  Local:   http://localhost:3000/
backend-1   | [INFO] Listening at: http://0.0.0.0:8000
backend-1   | Superuser admin created.
```

### 10.3 Accès aux services

| Service | URL |
|---------|-----|
| **Application (React)** | http://localhost:3000 |
| **API REST** | http://localhost:8000/api |
| **Admin Django** | http://localhost:8000/admin |

### 10.4 Comptes de test

| Rôle | Identifiant | Mot de passe | Comment obtenir |
|------|-------------|--------------|-----------------|
| Admin | `admin` | `admin123` | Créé automatiquement au 1er démarrage |
| Médecin | — | — | Inscription → rôle « Médecin » |
| Patient | — | — | Inscription → rôle « Patient » |

### 10.5 Commandes utiles

```powershell
# Arrêter les conteneurs
docker compose down

# Réinitialiser la base (⚠️ supprime toutes les données)
docker compose down -v
docker compose up --build

# Reconstruire uniquement le frontend (après modification)
docker compose build --no-cache frontend
docker compose up
```

### 10.6 Dépannage courant

| Problème | Solution |
|----------|----------|
| `ERR_CONNECTION_REFUSED` sur :3000 | Vérifier que `frontend-1` tourne ; rebuild `--no-cache frontend` |
| Erreur `package.json` vide | `docker compose build --no-cache frontend` |
| Admin Django sans CSS | Rebuild backend (WhiteNoise + `collectstatic`) |
| Tables manquantes | `docker compose down -v` puis `up --build` |
| `compose` non reconnu | Utiliser `docker compose` (avec **docker**) |

### 10.7 Développement local (sans Docker)

**Backend :**

```bash
cd backend
pip install -r requirements.txt
set POSTGRES_HOST=localhost
python manage.py migrate
python manage.py runserver
```

**Frontend :**

```bash
cd frontend
npm install
npm run dev
```

Variable frontend : `VITE_API_URL=http://localhost:8000/api`

---

## 11. Structure du projet

```
i-emr/
├── backend/
│   ├── config/              # settings.py, urls.py, wsgi.py
│   ├── accounts/            # User, JWT, register
│   ├── patients/            # Profil, fichiers médicaux
│   ├── doctors/
│   ├── appointments/
│   ├── consultations/
│   ├── prescriptions/       # PDF (ReportLab)
│   ├── analyses/
│   ├── ai_module/           # CSV + modèle sklearn
│   ├── dashboard/
│   ├── entrypoint.sh        # Migrations, superuser, collectstatic
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── pages/           # Dashboard, Patients, IA, etc.
│   │   ├── components/      # Layout, UI, StatCard
│   │   ├── context/         # Auth, Theme
│   │   └── api/             # Client Axios
│   ├── Dockerfile
│   └── package.json
├── docker-compose.yml
├── README.md
├── GUIDE_UTILISATION.md
└── RAPPORT_PROJET.md        # Ce document
```

---

## 12. API REST principale

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/auth/login/` | Connexion JWT |
| POST | `/api/auth/register/` | Inscription patient/médecin |
| POST | `/api/auth/refresh/` | Rafraîchir le token |
| GET | `/api/auth/me/` | Utilisateur connecté |
| GET/PATCH | `/api/patients/me/` | Profil patient (lecture / modification) |
| GET/POST | `/api/patients/files/` | Documents médicaux |
| CRUD | `/api/patients/` | Gestion patients (admin/médecin) |
| CRUD | `/api/doctors/` | Médecins |
| CRUD | `/api/appointments/` | Rendez-vous |
| CRUD | `/api/consultations/` | Consultations |
| CRUD | `/api/prescriptions/` | Ordonnances |
| GET | `/api/prescriptions/{id}/export_pdf/` | Télécharger PDF |
| CRUD | `/api/analyses/` | Analyses laboratoire |
| POST | `/api/ai/predict/` | Prédiction IA (médecin) |
| GET | `/api/dashboard/stats/` | Statistiques tableau de bord |

---

## 13. Interface utilisateur

### Pages principales par rôle

| Page | Admin | Médecin | Patient |
|------|:-----:|:-------:|:-------:|
| Tableau de bord | ✓ | ✓ | ✓ |
| Patients | ✓ | ✓ | — |
| Médecins | ✓ | — | — |
| Rendez-vous | ✓ | ✓ | ✓ |
| Consultations | ✓ | ✓ | lecture |
| Ordonnances | — | ✓ | ✓ |
| Analyses labo | — | ✓ | ✓ |
| Assistant IA | — | ✓ | — |
| Dossier médical | — | — | ✓ |
| Aide / Guide | ✓ | ✓ | ✓ |

### Parcours de démonstration suggéré (soutenance)

1. Connexion **admin** → montrer les statistiques et graphiques ;
2. Inscription **patient** → compléter le dossier médical + upload d'un fichier ;
3. Connexion **médecin** → confirmer un RDV, créer une consultation ;
4. Utiliser l'**Assistant IA** sur des symptômes ;
5. Créer une **ordonnance** et exporter le **PDF** ;
6. Reconnexion **patient** → vérifier consultation, ordonnance et PDF.

---

## 14. Limites et perspectives

### Limites actuelles

- Projet **non certifié** dispositif médical (CE, FDA, etc.) ;
- Jeu de données IA **limité** (4 symptômes, démonstration) ;
- Pas de messagerie médecin–patient en temps réel ;
- Pas de double authentification (2FA) ;
- Déploiement cloud / HTTPS non inclus par défaut ;
- Conformité RGPD/HIPAA à approfondir pour un usage réel.

### Perspectives d'évolution

- Enrichir le dataset IA et passer à des modèles plus robustes ;
- Notifications (e-mail / SMS) pour les rendez-vous ;
- Téléconsultation (vidéo) ;
- Interopérabilité HL7 FHIR ;
- Application mobile (React Native) ;
- Audit trail et journalisation des accès aux dossiers ;
- Hébergement cloud (AWS, Azure) avec CI/CD.

---

## 15. Conclusion

Le projet **I-EMR** démontre la mise en œuvre complète d'une solution de **dossier médical électronique** moderne : architecture **three-tier**, **API REST sécurisée**, interface **React** soignée, **intelligence artificielle** pour l'aide à la décision, et **déploiement Docker** reproductible.

Les objectifs pédagogiques du module biomédical sont atteints : modélisation des données de santé, gestion multi-acteurs, intégration d'un module IA, et présentation d'une application fonctionnelle prête pour une **démonstration** ou une **soutenance**.

---

**Documents complémentaires :**

- `README.md` — documentation technique rapide (anglais)
- `GUIDE_UTILISATION.md` — guide utilisateur détaillé (français)
- Page **Aide / Guide** dans l'application (`/help`)

---

*Rapport généré pour le projet I-EMR — Dossier médical électronique intelligent.*
