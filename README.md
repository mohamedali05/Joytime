# Site JoyTime

Site vitrine de **JoyTime** (restaurant · café · parc de jeux) : accueil, menu
(livre à feuilleter sur les écrans larges, défilement vertical sur les autres),
anniversaires et contact.

- **Frontend** : React 19 + Vite + React Router.
- **Réservations** : fonction serverless Vercel (`api/reservation.js`) qui envoie
  les demandes de réservation d'anniversaire par e-mail.

## Prérequis

- [Node.js](https://nodejs.org/) 22.12 ou plus (fournit `npm`). La version 20 convient
  aussi à partir de la 20.19.

## Lancer le site (frontend)

```bash
# À la racine du dépôt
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
`page_007.webp`, triées par nom de fichier. Les mêmes images servent aux deux
affichages, choisis selon la taille de la fenêtre et non selon l'appareil :

- **livre à feuilleter** : fenêtre en paysage d'au moins 900 px de large
  (ordinateur, mais aussi tablette à l'horizontale) ;
- **défilement vertical** : dans tous les autres cas.

Les images sont tirées de `src/data/Menu_Joytime.pdf` ; la 8e page du PDF
(dos avec QR code) n'est pas affichée sur le site.

Attention : dans ce PDF, les prix de Family Box et Menu Play (page 3) sont
inversés. L'image `page_003.webp` a été corrigée à la main (Family Box
59,000 DT, Menu Play 15,000 DT) : à refaire si on la régénère depuis ce PDF.

Pour changer la carte :

1. Exporter chaque page du PDF en `.webp`, rognée au format fini (sans les
   marges de coupe), en 1600 px de large environ.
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
    video/      vidéos de la page d'accueil et leurs images fixes
  data/         textes du site, PDF du menu
api/
  reservation.js  fonction Vercel (réservations par e-mail)
public/         icônes du site, image de partage, robots.txt, sitemap.xml
montage/        scripts et notes de fabrication de la vidéo d'accueil
```
