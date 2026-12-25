# Site JoyTime

Site vitrine de **JoyTime** (restaurant · café · parc de jeux) : accueil, menu
(livre à feuilleter sur ordinateur, défilement vertical sur mobile), anniversaires et contact.

- **Frontend** : React 19 + Vite + React Router.
- **Réservations** : fonction serverless Vercel (`api/reservation.js`) qui envoie
  les demandes de réservation d'anniversaire par e-mail.

## Prérequis

- [Node.js](https://nodejs.org/) 18 ou plus (fournit `npm`).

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

## Réservations par e-mail

Le formulaire anniversaire appelle `POST /api/reservation`, la fonction Vercel
`api/reservation.js`, qui vérifie la demande et l'envoie par SMTP. Variables
d'environnement à définir dans les réglages du projet Vercel :

```dotenv
SMTP_HOST=smtp.exemple.com
SMTP_PORT=465
SMTP_USER=ton-adresse@exemple.com
SMTP_PASSWORD=mot-de-passe-ou-cle-app
MAIL_TO=adresse-de-reception@exemple.com
```

`npm run dev` ne lance pas cette fonction. Pour la tester en local, mettre ces
variables dans `.env.local` (ignoré par git) et utiliser `vercel dev`
([Vercel CLI](https://vercel.com/docs/cli)).

## Mettre à jour le menu

Le menu affiché vient des images `src/assets/new_menu/page_001.webp` à
`page_007.webp` (le même jeu sur ordinateur et sur mobile), triées par nom de
fichier. Elles sont tirées de `src/data/Menu_Joytime.pdf` ; la 8e page du PDF
(dos avec QR code) n'est pas affichée sur le site.

Pour changer la carte :

1. Exporter chaque page du PDF en `.webp`, rognée au format fini (sans les
   marges de coupe), en 1200 px de large environ.
2. Remplacer les fichiers dans `src/assets/new_menu/`.
3. Mettre à jour les descriptions dans `src/data/menuText.js` (une par page,
   dans le même ordre).
4. Si le format des pages change, adapter `PAGE_RATIO` dans
   `src/pages/Menu.jsx` et `aspect-ratio` dans `src/styles/menu.css`.

## Structure

```
src/
  components/   Navbar, Card…
  pages/        Home, Menu, Anniversaire, Contact
  styles/       CSS par page/section
  assets/       images (.webp), dont new_menu/ (pages du menu)
  data/         textes du site, PDF du menu
api/
  reservation.js  fonction Vercel (réservations par e-mail)
```
