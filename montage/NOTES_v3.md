# Itération v3 : notes du générateur

La v3 corrige les derniers points de `v2/RELECTURE.md` en changeant le moins de choses possible. La musique, la
structure, le minutage, la façade, les flashs et les plans 1-6, 8-12, 14-17 et 19-20 sont identiques à la v2.

- `montage-ordi.mp4` : 1600×900, 23,03 s (691 images à 30 i/s), H.264 + AAC 160k, `+faststart`, 8,1 Mo
- `montage-mobile.mp4` : 540×960, mêmes plans, même bande son, 4,7 Mo
- `montage-ordi.webp` / `montage-mobile.webp` : 1re image (la façade JoyTime). `montage-ordi-fin.webp` /
  `montage-mobile-fin.webp` : dernière image (le café plein, enseigne néon JOY TIME entière)
- Script : `build.py`, autonome et relançable. Commande depuis `montage/` :
  `python -I iterations/v3/build.py sources/outils/ffmpeg.exe sources/reels sources/musique/sportrock.mp3 iterations/v3`
  (ajouter `apercu` à la fin pour ne rendre que la version ordinateur et garder `tmp/`)

## ⏱ Impact final (titre du site) : **20,100 s**

C'est le coup final du morceau. Le plan final (café plein) entre à cet instant avec un flash blanc de 0,4 s.
Ensuite, la résonance naturelle du morceau s'éteint, et le plan reste à l'écran jusqu'à 23,03 s.

## Musique

- **« Sports - Sport Rock »**, de JonasBlakewood, sur Pixabay :
  https://pixabay.com/music/rock-sports-sport-rock-622907/ (version de 56 s, avec une vraie fin).
- Licence : **Pixabay Content License**, qui autorise l'usage commercial sans attribution obligatoire.
- Fichier : `sources/musique/sportrock.mp3`.
- Le tempo est de 90 BPM, avec une rythmique 3-3-2. La double-croche dure 1/6 s, soit exactement 5 images.
  L'unité u du morceau correspond au temps 0,174 + u/6 s.

### Structure réelle (temps dans la vidéo)

La v2 est montée en 4 blocs du morceau, contre 3 en v1. Le refrain est plus court et un couplet stop-and-go
est ajouté avant le drop.

| Vidéo | Morceau | Section | RMS mesuré (mp4) | Montage |
|---|---|---|---|---|
| 0 – 5,43 s | mesures 0-1 (u 0–32) | intro en stabs 3-3-2, fill | -20 dB | plans de 1,1 à 1,7 s, puis deux plans de 0,67 s sur le fill |
| 5,43 – 9,83 s | mesures 8-9 (u 128–154) | **couplet stop-and-go**, puis montée filtrée | -15 à -19 dB | coupes sur les coups du couplet (5,43 / 6,77 / 8,60 s) |
| 9,83 – 10,77 s | fin de la mesure 9 | **silence avant le drop** (0,9 s) | -21 dB (demi-mesure) | dunk au trampoline, suspendu dans le vide |
| 10,77 – 16,10 s | mesures 10-11 (u 160–192) | **drop**, puis refrain plein (5,3 s, au lieu de 13 s en v1) | -15 dB | flash sur le drop, puis l'alternance 0,5 / 0,83 s sur les accents 3-3-2 |
| 16,10 – 18,77 s | mesure 18 (u 288–304) | le refrain s'arrête : stabs (u 291, 294, 296, 299, 302) puis arrêt | -18 à -19 dB | coupes isolées sur les stabs |
| 18,77 – 19,77 s | mesure 19 (u 312–318) | **silence d'environ 1 s** (2,3 s en v1) | -28 dB (demi-mesure, levée comprise) | fillette qui rebondit au trampoline |
| 19,77 s | u 318 | levée | | garçon qui lève le ballon (0,33 s) |
| **20,10 s** | u 320 (53,51 s) | **coup final**, puis résonance naturelle | crête -2,7 dBFS | flash blanc, puis le café plein, calme et large |

- Les raccords audio sont à 5,43 s, 16,10 s et 18,77 s. Ils tombent sur des mesures ou sur un silence,
  12 ms avant le temps, avec un fondu de 8 ms. Je n'ai mesuré aucun clic : la plus forte variation
  d'échantillon est le crash du drop, à 10,79 s.
- **Le coup final est au niveau du drop, et même un peu au-dessus** :
  - crête : -2,7 dBFS pour le coup final, contre -3,6 dBFS pour le drop ;
  - RMS sur 150 ms : -11,7 dB, contre -12,6 dB.

  Il est relevé de 4 dB par un simple gain, avec une rampe de 5 ms juste avant le coup. Il n'y a ni limiteur,
  ni écho, ni fondu.
- Crête de l'AAC décodé : **-2,07 dBFS** sur l'ordinateur comme sur le mobile, pour un objectif de -1,5 dBFS
  au maximum. La crête PCM est réglée à -2,6 dBFS avant l'encodage.
- Les coupes ont été vérifiées par détection d'attaques sur le mp4 final. Toutes les coupes tombent sur une
  attaque, à moins de 5 ms près : 15,77 / 16,61 / 17,11 / 17,44 / 17,94 / 18,44 / 19,77 / 20,10 s… Hausse
  d'énergie au moment de la coupe :
  - drop : +36 dB ;
  - levée : +28 dB ;
  - coup final : +24 dB ;
  - couplet : +15 à +19 dB ;
  - refrain : +3 à +8 dB, car le groove est déjà continu ;
  - coupe de 18,43 s : seulement +0,5 dB. C'est un stab plus faible que les autres, mais l'attaque est
    détectée à 18,437 s.

## Plans

Toutes les sources sont en 1080×1920. Il n'y a **aucun zoom ni ralenti** ajouté. Le cadrage indique la position
verticale du recadrage 16:9 (0 = haut, 1 = bas).

| # | Vidéo (s) | Reel | Départ | Cadrage | Contenu |
|---|---|---|---|---|---|
| 1 | 0,00 – 1,10 | DaXuZP8o3tu | 13,88 | **0,42** | façade : enseigne JOY TIME et vitrine, en plein jour |
| 2 | 1,10 – 2,77 | DOTeLUADADW | 0,20 | 0,42 | café lumineux, baies vitrées |
| 3 | 2,77 – 4,10 | DbLazrYsYzU | 0,60 | 0,22 | allée des jeux d'arcade |
| 4 | 4,10 – 4,77 | DbQMQSjMjhr | 2,00 | 0,50 | fillette au volant d'un simulateur |
| 5 | 4,77 – 5,43 | DeWfDvHoFf8 | 3,00 | 0,50 | garçon avec un ballon de basket |
| 6 | 5,43 – 6,77 | DaVpEMVsDcW | 17,00 | 0,75 | **nouveau** : fillette qui descend le toboggan en bouée, entière dans le cadre |
| 7 | 6,77 – 8,60 | DgP2IVNHgjK | **33,12** | 0,50 | fête, mascottes Stitch, enfants qui dansent |
| 8 | 8,60 – 9,43 | Dbx0IsXshXL | 10,30 | 0,82 | **nouveau** : pizza entière sur la table |
| 9 | 9,43 – 10,77 | DfP9G2WvHev | 0,00 | 0,20 | dunk au trampoline basket, pendant le silence avant le drop |
| 10 | 10,77 – 12,10 | DfP9G2WvHev | **3,25** | 0,62 | **drop** (flash) : toboggans multipistes et piscine à balles |
| 11 | 12,10 – 12,60 | DgP2IVNHgjK | **9,50** | 0,45 | simulateurs « Connection » |
| 12 | 12,60 – 13,43 | DeUAkdeoJYy | 12,00 | 0,55 | enfants sur les trampolines |
| 13 | 13,43 – 13,93 | DbLazrYsYzU | **10,12** | 0,60 | enfant sur la moto |
| 14 | 13,93 – 14,77 | Dfwdoozkd81 | 8,60 | 0,60 | piscine à balles |
| 15 | 14,77 – 16,60 | DemNDWIIiCX | 0,00 | 0,60 | manège voiture « Cars » |
| 16 | 16,60 – 17,43 | DcnqQWfoYS9 | 18,00 | 0,55 | **nouveau** : enfants au trampoline, en plan large |
| 17 | 17,43 – 17,93 | DgP2IVNHgjK | **40,35** | 0,40 | confettis, sans coupe interne (contrôlé image par image) |
| 18 | 17,93 – 18,43 | DgdHzRqBbnE | **7,10** | 0,55 | air hockey |
| 19 | 18,43 – 19,77 | DaVpEMVsDcW | 26,45 | 0,55 | fillette qui rebondit au trampoline, pendant le silence |
| 20 | 19,77 – 20,10 | DeWfDvHoFf8 | 4,50 | 0,40 | **nouveau** : garçon qui lève le ballon au-dessus de sa tête (levée) |
| 21 | **20,10** – 23,03 | DPb6mwXjIzV | 27,00 | **0,42** | **final** (flash) : café plein, enseigne néon JOY TIME entière, clients ; `unsharp=5:5:0.6` |

Remarque sur le plan 17 : le plan monté va de 40,35 à 40,85 s dans la source. En préversion, il partait de
40,25 s et la mesure trouvait un saut de 88 sur sa 2e image : c'était la fin du plan précédent de la source.
À partir de 40,35 s, on ne trouve plus aucun saut, avec une différence maximale de 22. J'ai aussi contrôlé
image par image de 40,62 à 40,89 s : même prise, même cadrage, aucune coupe. La coupe à environ 40,77 s
signalée par le relecteur n'est donc pas dans ce plan.

## Contrôles faits avant de rendre la v3 (mêmes mesures que le relecteur)

- **Règle automatique** (`controle.py`) : **0 rejet** sur les 21 plans, en cadrage ordinateur et mobile. Aucun
  saut au-dessus de 40, ni au début ni dans le reste des plans.
- **Différence entre images successives**, mesurée sur les vidéos finales (ordinateur en 800×450, mobile en
  270×480) :
  - aucune image figée : la proportion vaut 0,00 partout, sauf 0,03 sur le flash du drop ;
  - les débuts des plans 7, 13 et 18 sont propres : leurs 4 premières images montées ont été vérifiées à
    l'œil ;
  - le plan final est fluide : jitter 0,02, différence maximale de 16,9 (ordinateur).
- **Netteté** (variance du laplacien, rapportée à la médiane de la vidéo ordinateur, 329) :
  - le café final est à **0,75** sur ordinateur et à 0,97 sur mobile ;
  - les seuls plans sous 0,5 sont la pizza (0,34), le dunk (0,47) et le garçon au ballon (0,48). Le relecteur
    les a jugés acceptables, et je n'ai pas trouvé de meilleure source.
- **Audio** : identique à la v2.
  - crête de l'AAC décodé : -2,07 dBFS ;
  - coup final -2,7 dBFS contre -3,6 dBFS pour le drop ;
  - profil par mesure : voir le tableau ci-dessus.
- **Texte incrusté** : j'ai fait une planche de 3 images par plan sur les deux cadrages, ordinateur 16:9 et
  mobile 9:16. Je n'ai trouvé ni sticker, ni légende, ni tag de lieu. Les seuls textes visibles appartiennent
  au décor du lieu : enseigne JOY TIME, « Connection » sur les simulateurs, « Basketball » au-dessus du panier,
  marque « SPORTS » sur le ballon.

## Reels examinés

- **188 vidéos** examinées au total : les 23 reels de départ, plus 165 vidéos plus anciennes du compte. Le
  détail est dans `iterations/v1/NOTES.md`.

## Changements depuis v2 (réponse à v2/RELECTURE.md)

1. **Plan 13 (moto)** : il commençait sur la dernière image d'une crêpe (coupe du reel à 10,10 s). Il démarre
   maintenant à **10,12 s**. La 1re image montée est bien la moto (vérifié image par image).
2. **Plan 21 (café final, fond du titre)** :
   - J'ai cherché un café large plus net. J'ai refait une planche de toutes les vidéos en 1080p (109 sur 188)
     et mesuré les candidats :
     - DPb6mwXjIzV de 28 à 35 s : la transition en déchirure arrive à 30,8 s, et les plans suivants ne
       dépassent pas 0,25 de netteté ;
     - DOTeLUADADW après le panoramique : café vide, puis gros plan sur une étagère, netteté de 0,46 au mieux ;
     - DcgPoCYIxzk : entrée dans le café, mais en 720p et avec une forte dominante jaune ;
     - DZxppKoINiL de 16,5 à 19,5 s : travelling le long des baies vitrées, net (0,74) et en 1080p. Mais en
       16:9, on voit surtout des reflets, et la dernière image (l'affiche de fin) tombe sur un pilier et un mur
       vide. Je l'ai testé dans un montage complet, puis écarté ;
     - DdgS2Y6oYNV et DaFl98SMUBJ : coupes toutes les 1,2 à 2 s, donc trop courts pour un plan de 2,93 s.
   - J'ai donc appliqué la solution de repli demandée :
     - DPb6mwXjIzV à 27,0 s (vitesse réelle, fluide) ;
     - cadrage ordinateur remonté de 0,60 à **0,42** : l'enseigne néon « JOY TIME » est entière, avec la
       mascotte ;
     - accentuation légère `unsharp=5:5:0.6`, appliquée seulement à ce plan, après la mise à l'échelle.
       Je n'ai pas vu de halo, y compris sur l'enseigne, sur les silhouettes et sur la dernière image ;
     - netteté sur la vidéo finale : **0,75** de la médiane sur ordinateur (0,29 en v2) et **0,97** sur mobile.
   - **Zones du titre** :
     - sur mobile, le bas de l'image est une table en bois unie, donc calme ;
     - sur ordinateur, la gauche contient l'enseigne JOY TIME et un client debout. C'est moins calme que la
       droite, mais le mouvement est lent (différence moyenne entre images : 12 ; jitter : 0,02).
3. **Plan 18 (air hockey)** : il démarre maintenant à **7,10 s**, après le « whoosh ».
4. **Contrôle automatique** : la règle demandée est dans `iterations/v3/controle.py`. Pour chaque plan, le
   script décode la source au même départ et au même cadrage, sur ordinateur et sur mobile, sans les flashs
   voulus. Il **rejette** le plan si, sur l'une des images 1 à 3 :
   - la différence avec l'image précédente dépasse 40 ;
   - ou la luminosité moyenne varie de plus de 12 niveaux.

   Le script signale aussi les sauts dans le reste du plan. Commande :
   `python -I iterations/v3/controle.py sources/outils/ffmpeg.exe sources/reels iterations/v3/build.py`
   - **Ce que la règle a trouvé en plus** : le plan 7 (fête avec mascottes, DgP2IVNHgjK à 33,00 s) commençait
     juste après une coupe du reel à 32,97 s. Ses premières images avaient un saut de luminosité de 13 à 15
     niveaux (le reel passe de 110 à 148 puis se stabilise à 124). Je l'ai déplacé à **33,12 s**.
   - Résultat final : **0 rejet**. Aucun plan n'a de saut interne au-dessus de 40.
5. **Points facultatifs et mineurs, non modifiés** :
   - **pizza sur mobile** : le cadrage mobile est l'image 9:16 entière. Pour descendre sous l'écran, il
     faudrait zoomer, et l'utilisateur ne veut pas de zoom ;
   - **pizza et dunk un peu mous** : je n'ai pas trouvé de meilleure source. Les autres pizzas sont plus
     floues (DUf7jRkjN5v : 0,15) ou filmées dans le four (DSz4voVjDj4) ;
   - **plans 4 et 15** : leur jitter de 0,5 est inchangé. C'est le mouvement naturel de la caméra, sans
     image dupliquée.

**Durée** : 23,03 s, inchangée. **Impact final : 20,100 s**, inchangé. Il n'y a rien à modifier dans le site
par rapport à la v2.

## Historique : changements de la v2 par rapport à la v1

1. **Plan 22 figé** (DcV2ob5oNoy) : supprimé. Le seul plan pendant le silence est maintenant le rebond au
   trampoline, qui bouge. Le silence lui-même est raccourci (point 7).
2. **Coupe interne du plan 6** (DfP9G2WvHev) : le plan commence maintenant à 3,25 s, après la coupe de 3,17 s.
3. **Coupe interne du plan 12** (DgP2IVNHgjK) : le plan commence maintenant à 9,50 s, après la coupe de 9,40 s.
4. **Bowling avec le sticker « Bowling 🎳 »** : supprimé. Les deux cadrages ont été vérifiés pour le texte.
5. **Plans flous ou trop serrés** :
   - frites, visage de fillette, toboggan lumineux, « deux enfants » : supprimés ;
   - pizza : remplacée par la pizza entière (Dbx0IsXshXL à 10,3 s) ;
   - trampoline : plan large DcnqQWfoYS9 à 18 s ;
   - toboggan : la fillette en bouée est entière dans le cadre (DaVpEMVsDcW à 17 s) ;
   - confettis : le plan commence à 40,35 s ; il a été contrôlé image par image jusqu'à 40,89 s, sans coupe.
6. **Plan final saccadé** : DeEYKcQIqAT est remplacé par DPb6mwXjIzV de 27,0 à 29,93 s, à vitesse réelle et
   sans saut (jitter 0,03).
7. **Musique** :
   - le refrain dure 2 mesures (5,3 s) au lieu de 13 s ;
   - un couplet stop-and-go, avec montée filtrée et silence avant le drop, est ajouté entre l'intro et le
     drop. Le profil varie donc à chaque mesure : -20 / -15 / -19 / -21 / -15 / -18 / -28 dB ;
   - le trou presque silencieux passe de 2,3 s à environ 1 s ;
   - les NOTES décrivent maintenant l'audio réel.
8. **Coup final** : il est maintenant au niveau du drop, et même légèrement au-dessus (+0,9 dB en crête et en
   RMS), sans limiteur ni écho.
9. **Points mineurs** :
   - les coupes manquant d'attaque, à 11,27 s et 16,10 s, n'existent plus : toutes les coupes tombent sur une
     attaque détectée ;
   - le cadrage de la façade passe de 0,33 à 0,42 : on voit l'enseigne et la vitrine ;
   - la crête de l'AAC décodé est à -2,07 dBFS.

