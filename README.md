# Site JoyTime

Site vitrine de **JoyTime** (restaurant · café · parc de jeux) : accueil, menu
(flipbook / carrousel), anniversaires et contact.

- **Frontend** : React 19 + Vite + React Router.
- **Backend** (optionnel) : API FastAPI qui envoie les demandes de réservation
  d'anniversaire par e-mail.

## Prérequis

- [Node.js](https://nodejs.org/) 18 ou plus (fournit `npm`).
- [Python](https://www.python.org/) 3.10+ (uniquement si tu lances le backend).

## Lancer le site (frontend)

```bash
# À la racine du dépôt (Site-joytime/)
npm install        # à faire une seule fois (installe les dépendances)
npm run dev        # démarre le serveur de dev → http://localhost:5173
```

Autres commandes utiles :

```bash
npm run build      # build de production dans dist/
npm run preview    # sert le build de production en local
npm run lint       # analyse ESLint
```

## Lancer le backend (API réservations)

Le backend est dans `backend/main.py`. Il expose une route `POST` qui envoie un
e-mail de réservation via SMTP.

```bash
cd backend

# 1) Environnement virtuel
python -m venv .venv
.venv\Scripts\activate        # Windows (PowerShell/cmd)
# source .venv/bin/activate   # macOS / Linux

# 2) Dépendances
pip install "fastapi[standard]" uvicorn python-dotenv

# 3) Configuration : créer un fichier backend/.env (voir ci-dessous)

# 4) Démarrer l'API → http://localhost:8000  (docs : /docs)
uvicorn main:app --reload --port 8000
```

Fichier `backend/.env` :

```dotenv
# Origine autorisée pour le CORS (l'URL du frontend en dev)
FRONTEND_ORIGIN=http://localhost:5173

# Configuration SMTP pour l'envoi des e-mails
SMTP_HOST=smtp.exemple.com
SMTP_PORT=465
SMTP_USER=ton-adresse@exemple.com
SMTP_PASSWORD=mot-de-passe-ou-cle-app
MAIL_TO=adresse-de-reception@exemple.com
```

> `backend/.env` contient des secrets : ne pas le committer.

## Régénérer les images du menu

Les pages du menu affichées dans le flipbook proviennent du PDF `menu.pdf`
converti en `.webp` par le script `conversion_img/pdf_to_webp.py` (hors dépôt).
Il génère deux jeux d'images :

- `pages_webp/` (pages entières) → à copier dans `src/assets/menu/` (desktop) ;
- `pages_webp_mobile/` (panneaux découpés) → à copier dans
  `src/assets/menu_mobile/` (mobile / tablette portrait).

## Structure

```
src/
  components/   Navbar, Card…
  pages/        Home, Menu, Anniversaire, Contact
  styles/       CSS par page/section
  assets/       images (.webp), menu/ et menu_mobile/
backend/
  main.py       API FastAPI (réservations e-mail)
```
