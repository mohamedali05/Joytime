# Montage vidéo d'accueil JoyTime : cahier des charges et process

## Contexte
En-tête de la page d'accueil du site JoyTime (restaurant · café · parc de jeux, El Aouina, Tunis).
Une vidéo courte (≈ 18 à 25 s), montée à partir des reels Instagram de JoyTime, jouée **une seule
fois** sans boucle, sans son au départ (le visiteur peut activer la musique : la vidéo repart alors du début).
À la fin de la vidéo, le site affiche par-dessus la dernière image le titre « Joytime, Jouez. Vibrez.
Partagez. » + une phrase, alignés à gauche sur ordinateur (dégradé sombre depuis la gauche) et en bas
sur téléphone. Le titre apparaît sur un **instant clé de la musique** (l'« impact final ») dont le
générateur doit donner le temps exact en secondes.

Deux fichiers à produire :
- `montage-ordi.mp4` : 1600×900 (16:9), plans recadrés plein cadre (pas de bandes floues).
- `montage-mobile.mp4` : 540×960 (9:16), reels plein cadre.
Plus les images : `montage-ordi.webp` / `montage-mobile.webp` (1re image), `montage-ordi-fin.webp` /
`montage-mobile-fin.webp` (dernière image).

## Critères de validation (vérifiés par l'agent de relecture)
1. **Qualité d'image** : aucun plan flou, pixelisé ou baveux, *en particulier le tout premier plan
   (façade avec le logo JoyTime)*, qui a souvent été de mauvaise qualité (trop zoomé + ralenti sur une
   source 720p). Pas de flou de bougé / « whoosh » de transition des reels d'origine, pas d'image figée.
2. **Images qui ont du sens** : sur l'ordinateur, chaque plan recadré en 16:9 doit montrer un sujet
   lisible et compréhensible (une salle, une machine entière, des enfants qui jouent, un plat entier…).
   Éliminer les plans trop zoomés où on ne comprend pas ce qu'on voit (bout de jambe, texture, mur…).
   Aucun plan ne doit changer de scène au milieu (coupe interne du reel). Aucun texte incrusté des
   reels (sous-titres, « Bon Plan », HUD de jeu, timers, cartes JOYO, logos animés…). Pas de doublon.
3. **Musique dynamique et calée sur l'image** : morceau énergique, **pas répétitif** (le rythme doit
   évoluer : montée, drop, variation / break…), coupes de plans sur les temps forts, et surtout une
   **vraie fin propre** (fin naturelle du morceau ou coup final net qui s'éteint proprement, pas un
   fondu bâclé ni un écho artificiel). Niveau sonore homogène, sans saturation.
4. **Technique** : bonne durée, même montage sur les deux formats, mp4 H.264 + AAC avec `+faststart`,
   taille raisonnable (ordi ≤ ~9 Mo, mobile ≤ ~5 Mo).

## Process
1. L'agent **générateur** produit une itération dans `montage/iterations/vN/` :
   les 2 mp4 + 4 webp + le script utilisé (`build.py`) + `NOTES.md` (musique choisie et licence,
   liste des plans avec reel/temps/cadrage, structure musicale, **temps de l'impact final** pour le titre,
   ce qui a changé depuis l'itération précédente).
2. L'agent de **relecture** vérifie l'itération selon les critères ci-dessus et écrit
   `montage/iterations/vN/RELECTURE.md` : verdict **OK** ou **À REFAIRE**, avec la liste précise des
   problèmes (plan n°, temps dans la vidéo, ce qui ne va pas, suggestion).
3. Si À REFAIRE, le rapport est renvoyé au générateur → itération suivante. Au plus 4 itérations
   (l'utilisateur peut en demander plus).

## Ressources (tout est local)
- ffmpeg : `montage/sources/outils/ffmpeg.exe` (pas de ffprobe : utiliser `ffmpeg -i` pour les infos).
- Python + numpy disponibles (`python -I script.py ...`).
- Reels Instagram téléchargés (720×1280, 30 i/s) : `montage/sources/reels/*.mp4` (23 fichiers).
- Musiques Pixabay déjà téléchargées : `montage/sources/musique/*.mp3`
  (trap2 = « Hype » ARPMedia, utilisée en v0 ; electro, house, upsport, traphype, rock, beats, action,
  klang, orch, funkytown = autres candidats). D'autres pistes Pixabay peuvent être cherchées.
- Script de la version précédente (v0) : `montage/build_v0.py` ; analyse audio : `montage/analyse.py`,
  `montage/detail.py` (lisent du PCM brut mono 16 bits 11025 Hz).
- Itération précédente acceptée par personne : `montage/iterations/v0/` (retours de l'utilisateur :
  musique trop répétitive, fin mal finie ; premier plan façade de mauvaise qualité ; certains plans
  trop zoomés).
