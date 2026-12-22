# Journal des itérations du montage vidéo d'accueil

Process : génération (agent `montage-generateur`), puis relecture (agent `montage-relecteur`),
jusqu'à 4 tours (voir `BRIEF.md`). Détails de chaque tour : `iterations/vN/NOTES.md`
(génération) et `iterations/vN/RELECTURE.md` (relecture).

## v0 (avant le process, 21/12/2026)
- Musique : « Hype » (ARPMedia).
- Retours de l'utilisateur :
  - la musique est répétitive et finit mal (écho artificiel) ;
  - la façade du premier plan est floue (source 720p ralentie et zoomée) ;
  - des plans sont trop zoomés ;
  - le fond blanc derrière le texte final déplaît. Ce fond a été corrigé directement dans le site.

## v1 (21/12/2026)
### Génération (environ 36 min)
- **Sources :** 188 vidéos Instagram examinées (23 existantes et 165 nouvelles, de juin 2025 à
  décembre 2026). Elles sont téléchargées dans la meilleure définition disponible (1080p quand elle
  existe) et la v1 n'utilise que des sources en 1080p. Les points d'accès `feed`/`clips` de l'API
  répondent 404 : les vidéos ont été listées en faisant défiler le profil.
- **Musique :** « Sports - Sport Rock » de JonasBlakewood (Pixabay Content License), 90 BPM.
  - Elle est recollée en 3 blocs de mesures entières : intro, drop/refrain, outro avec la vraie fin
    du morceau. Les raccords tombent à 5,42 s et 16,09 s.
  - Il n'y a ni écho, ni fondu, ni limiteur.
- **Façade :** nouvelle source (DaXuZP8o3tu, 13,88 à 14,98 s), en 1080p et à vitesse réelle,
  avec l'enseigne nette.
- **Plans :** 23 plans plus le plan final (café, plafond néon), sans ralenti ni zoom ajouté. Les
  plans trop zoomés sont remplacés par des plans larges.
- **Durée :** 24,37 s. L'impact final, où le titre apparaît, tombe à **21,433 s**.
- **Limite :** le générateur ne peut pas écouter le son. Le rendu des raccords audio est à
  confirmer à l'écoute.

### Relecture : À REFAIRE (environ 15 min)
Les numéros de plan suivent la liste de `iterations/v1/NOTES.md`.
1. **Plan 22 figé** (19,60 à 20,93 s) : le reel DcV2ob5oNoy est une photo fixe à cet endroit. Ce
   temps mort tombe pendant le silence de la musique.
2. **Changement de scène dans le plan 6** (flash du drop, 5,43 à 5,63 s) : le reel DfP9G2WvHev a
   une coupe à 3,17 s.
3. **Changement de scène dans le plan 12** (10,87 s) : le reel DgP2IVNHgjK a une coupe à 9,40 s.
4. **Texte « Bowling 🎳 » incrusté** sur la version mobile (plan 20, 17,93 s).
5. **Plans flous ou trop serrés** (netteté comparée à la médiane des plans) :
   - frites, plan 14 : 0,11 ;
   - visage, plan 23 : 0,12 ;
   - pizza, plan 10 : 0,21 ;
   - trampoline quasi figé, plan 17 ;
   - enfant coupé sur le toboggan, plan 13 ;
   - confettis, plan 16 : seulement après 13,9 s.
6. **Plan final saccadé** : le reel est un ralenti à mi-cadence après 7,7 s, sur l'image qui sert
   de fond au titre.
7. **Musique :**
   - même motif pendant 13 s, de 5,4 à 18,8 s, à volume constant ;
   - puis un trou presque silencieux de 2,3 s (18,8 à 21,05 s) ;
   - la structure annoncée dans NOTES.md est décalée par rapport à l'audio.
8. **Impact final plus faible que le drop** : 0,42 contre 0,77.
9. **Défauts mineurs :**
   - 2 coupes sans attaque nette (11,27 et 16,10 s) ;
   - façade très serrée sur l'ordinateur ;
   - crête du son à −0,34 dBFS.

**À garder :**
- la façade en 1080p, nette ;
- les sources en 1080p ;
- le calage des coupes : 21 sur 23 à moins de 15 ms d'une attaque ;
- les raccords audio : sans clic ni saut ;
- la vraie fin du morceau, qui s'éteint proprement ;
- les plans 2-5, 7-9, 11, 15, 18, 19 et 21.

→ Rapport renvoyé au générateur pour la v2.

## v2 (21/12/2026)
### Génération (environ 11 min)
- **Durée :** 23,03 s. L'impact final, où le titre apparaît, tombe à **20,100 s**. 21 plans.
- **Corrections des points 1 à 6 de la relecture v1 :**
  - le plan figé et le sticker « Bowling » sont supprimés ;
  - les plans 6 et 12 démarrent après la coupe interne de leur reel ;
  - les plans flous ou trop serrés sont remplacés : pizza entière, trampoline large, toboggan
    avec la fillette entière, confettis ;
  - nouveau plan final, fluide : café plein (DPb6mwXjIzV à 27 s).
- **Musique, toujours « Sport Rock », montée en 4 blocs :**
  - un couplet stop-and-go est ajouté ;
  - le refrain dure 5,3 s au lieu de 13 s ;
  - le silence ne dure plus que 1 s environ, au lieu de 2,3 s ;
  - le coup final est un peu plus fort que le drop.
- **Contrôles faits par le générateur :**
  - aucune image figée, aucune coupe interne, aucun texte incrusté, sur les deux cadrages ;
  - les coupes tombent à moins de 5 ms d'une attaque ;
  - crête du son à −2,07 dBFS.
- **Réserve :** la netteté mesurée du café final est de 0,38 par rapport à la médiane. Le générateur
  l'attribue aux grands aplats de sol et de murs.

### Relecture : À REFAIRE, il reste peu de points
- **Points de la v1 :** tous corrigés.
  - Plus aucune image figée.
  - Les coupes tombent sur les temps (20 sur 20, à 14 ms près).
  - La musique varie d'une mesure à l'autre.
  - Le coup final est plus fort que le drop.
  - La fin est propre.
  - La façade est nette (1,14 fois la médiane).
- **Problèmes restants :**
  1. **Plan 13 (moto, 13,43 s) :** la 1re image montre une crêpe, à cause d'une coupe dans le reel
     DbLazrYsYzU à 10,10 s. Ce défaut existait déjà en v1 et était passé inaperçu. Correction :
     démarrer à 10,12 s.
  2. **Café final (fond du titre) :** c'est le plan le plus mou de la vidéo (0,29 fois la médiane
     sur ordinateur), et sur ordinateur l'enseigne murale est coupée. Correction : trouver un café
     plus net ou remonter le cadrage, avec un léger renforcement de netteté.
  3. **Air hockey (17,93 s) :** les 3 premières images sont la fin d'une transition « whoosh » du
     reel. Correction : démarrer à 7,10 s.
  4. **Facultatif :** sur mobile, l'écran de télévision du plan pizza affiche du texte.
  5. **Mineur :** la pizza et le dunk sont un peu mous sur ordinateur.

→ Renvoyé au générateur pour la v3.

## v3 (21/12/2026)
### Génération
- **Plans corrigés :**
  - moto : démarre à 10,12 s ;
  - air hockey : démarre à 7,10 s ;
  - fête avec les mascottes : démarre à 33,12 s. Ce défaut a été trouvé par le nouveau contrôle
    automatique `controle.py` (rejet si l'une des images 1 à 3 a un saut de plus de 40 ou un saut
    de luminosité).
- **Café final :**
  - aucun café plus net n'a été trouvé parmi les 109 reels en 1080p, après avoir testé 6 candidats ;
  - solution de repli : cadrage remonté (enseigne « JOY TIME » entière) et léger renforcement de
    netteté ;
  - netteté : 0,29 → 0,75 fois la médiane sur ordinateur.
- **Inchangé :**
  - la musique et l'impact (20,100 s), la durée (23,03 s) ;
  - la pizza et le dunk, faute de meilleure source ;
  - l'écran de télévision sur la pizza en mobile : l'enlever obligerait à zoomer.
- **Résultat du contrôle automatique :** 0 rejet sur les 21 plans, dans les deux formats.

### Relecture : OK ✅
- **Points 1 à 3 de la relecture v2 :** corrigés.
  - Moto : plus d'image parasite.
  - Café final : netteté 0,55 de la médiane (0,29 en v2), enseigne entière, sans halo.
  - Air hockey : luminosité stable.
- **Plan 7 :** propre.
- **Aucune régression :** son identique à la v2, 20 coupes sur les temps, aucune image figée,
  aucun changement de scène dans un plan.
- **Fond du titre :**
  - sur ordinateur, lisible mais un peu chargé, avec un client debout ;
  - le relecteur suggère de foncer légèrement le dégradé : c'est fait (0,85 puis 0,55 à 38 %) ;
  - sur mobile, la table en bois en bas de l'image fait un très bon fond.
- **Restes non bloquants :** pizza et dunk un peu mous, écran de télévision visible sur la pizza en
  mobile.

**Intégré au site le 21/12/2026 :**
- vidéos et images copiées dans `src/assets/video/` ;
- `IMPACT` = 20,1 s dans `HeroMontage.jsx` ;
- lint et build OK ;
- vérifié dans le navigateur.

## v4 (22/12/2026), demande de l'utilisateur
- **Plan retiré :** le dernier plan (café plein avec une famille, de 20,10 à 23,03 s).
- **À la place :** sur le coup final (20,10 s), un flash blanc qui retombe au noir en 0,5 s, puis du
  noir jusqu'à la fin. La musique de la v3 est inchangée, avec sa résonance finale.
  - Script : `montage/fin_noir.py`, qui part de la v3.
  - Poids : ordinateur 9,2 Mo, mobile 4,6 Mo.
- **Écran de fin dans le site, sur le noir :**
  - sur ordinateur : texte à gauche, logo JoyTime à droite ;
  - sur téléphone : logo en haut, texte en bas.
  - Le logo est détouré, sans son fond bleu ni le liseré du bord :
    `src/assets/Joytime_logo_neon.webp`.
  - Il apparaît en fondu avec un léger zoom, juste après le titre.
- **Vérifications :**
  - écran de fin contrôlé dans le navigateur, sur ordinateur et sur téléphone ;
  - lint et build OK.
