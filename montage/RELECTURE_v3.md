**OK**

# Relecture de l'itération v3

## Méthode
Même méthode que pour la v1 et la v2 :
- **Mesures image par image** sur les 691 images des deux formats : netteté (variance du laplacien), différence entre images successives, différence d'histogramme et luminance.
- **Images examinées une à une** : les 4 premières images des plans modifiés (7, 13, 18) dans les deux formats, et la dernière image en pleine résolution.
- **Recherche de halos** : agrandissement ×2 au pixel près de la dernière image ordinateur.
- **Lisibilité du titre** : mesure de la luminance des zones où il s'affiche.
- **Comparaison audio** : PCM de la v2 et de la v3 comparés octet par octet.
- **Vérifications techniques** : ordre des atomes mp4 et correspondance des webp avec les images de la vidéo.

Les temps sont ceux de la vidéo. n est le numéro d'image (30 i/s).

## Suivi des points de la relecture v2

| Point v2 | État | Mesure |
|---|---|---|
| 1. Plan 13 (moto) : image d'une crêpe à 13,43 s | **corrigé** | Aucune détection hors coupe. Les images 1 à 3 du plan ont une différence de 12 / 16 / 7 et une luminance stable (85 / 84 / 84). On voit la moto dès la 1re image, sur les deux formats. |
| 2. Plan 21 : café final mou, enseigne coupée | **corrigé** | Netteté : ordinateur 0,29 → **0,55** de la médiane, mobile 0,42 → **0,90**. L'enseigne JOY TIME est maintenant entière en ordinateur. Pas de halo visible (voir ci-dessous). |
| 3. Plan 18 (air hockey) : baisse de luminosité au début | **corrigé** | Luminance 81 / 81 / 81 sur les images 1 à 3, contre 98 → 81 en v2. Différence d'histogramme maximale du plan : 0,04, contre 0,60 en v2. |
| 4 et 5. Pizza (écran de télé sur mobile), pizza et dunk un peu mous | inchangés, acceptés | Netteté de la pizza : 0,27 en ordinateur et 0,24 en mobile. Dunk : 0,29 en ordinateur. Même niveau qu'en v2, donc pas de dégradation. |

## Plans modifiés
- **Plan 7 (fête, mascottes), à partir de 33,12 s** : début propre, sans saut de luminosité (luminance 142 / 141 / 141 sur les images 1 à 3, différences de 5 à 6). La différence maximale dans le plan est de 13,05, contre 21,35 en v2. Les mascottes et les enfants qui dansent sont bien lisibles.
- **Plan 13 (moto), à partir de 10,12 s** : propre, voir le point 1.
- **Plan 18 (air hockey), à partir de 7,10 s** : propre, voir le point 3. Netteté de 1,20 en ordinateur et 1,03 en mobile.
- **Plan 21 (café final), cadrage 0,42 et unsharp 5:5:0.6.**
  - **Halos** : à ×2 au pixel près, les bords (t-shirt sombre devant la vitre bleue, renard, néon) ne montrent ni liseré clair ni anneau. Le renforcement reste discret, et l'image est toujours un peu douce dans l'absolu (source VP9 agrandie ×1,48). Elle est maintenant au niveau des plans acceptés.
  - **Mesure** : je mesure 0,55 de la médiane en ordinateur, contre 0,75 annoncé par le générateur. Ma médiane porte sur tout le plan, flash compris, et sur une autre médiane de référence. Le résultat reste au-dessus des plans acceptés (0,27 à 0,29).
  - **Contenu de l'image** : l'enseigne néon JOY TIME est entière, avec le renard, les clients attablés et les ballons. Une suspension lumineuse passe devant le « J ».

## Fond du titre
- **Ordinateur, titre à gauche.**
  - **Ce qu'on voit à gauche** : la zone de gauche (45 % de la largeur) a une luminance moyenne de 113, avec un écart-type de 59. La bande où s'affiche le titre (y de 250 à 650) est à 128 en moyenne et ne compte que 5,4 % de pixels très clairs (> 200). On y voit un homme debout, de face, qui sourit (x ≈ 200 à 430), et l'enseigne néon (x ≈ 380 à 550).
  - **Effet du dégradé du site** : avec le dégradé actuel (`rgba(26,11,46,0.78)` à 0 %, 0,45 à 38 %, transparent à 65 %), cette zone est assombrie de 55 à 75 %. Un titre blanc y reste bien lisible.
  - **Avis : pas gênant pour la lisibilité.** C'est un peu chargé derrière le titre : un visage et une seconde mention « JOY TIME » derrière « Joytime ». L'enseigne peut même renforcer la marque. Le client debout est la seule vraie distraction.
  - **Option facultative** : légèrement renforcer le dégradé du site sur ordinateur, par exemple 0,85 → 0,55 à 38 %. Je ne la juge pas nécessaire.
- **Mobile, titre en bas** : en bas (y > 620), il y a une grande table en bois clair et uniforme : luminance moyenne de 138, écart-type de 40, 5,9 % de pixels très clairs. Avec le dégradé du site (0,85 en bas), c'est un **très bon fond** : calme et sans détail qui gêne.

## Absence de régression
- **Plans non modifiés** : pour les plans 1 à 6, 8 à 12, 14 à 17, 19 et 20, les mesures sont identiques à la v2 à ±2 % (netteté, différences, histogrammes).
- **Détections hors coupe** : il n'en reste que deux séries, qui correspondent aux fondus des deux flashs voulus (drop : n = 324 à 330 ; impact : n = 604 à 611).
- **Images figées** : aucune.
- **Audio** : le PCM de la v3 est **identique octet pour octet** à celui de la v2, et identique entre l'ordinateur et le mobile. L'analyse musicale de la relecture v2 reste donc valable :
  - structure variée ;
  - 20 coupes sur 20 sur une attaque, à 5–14 ms près ;
  - raccords propres ;
  - coup final à −10 dB à 20,108 s ;
  - fin naturelle ;
  - crête à −2,07 dBFS.
- **Technique** :
  - durée de 23,03 s (691 images à 30 i/s) sur les deux formats ;
  - H.264 + AAC ;
  - atomes dans l'ordre ftyp → moov → free → mdat (faststart) ;
  - poids : ordinateur 8,06 Mo, mobile 4,71 Mo ;
  - les 4 webp correspondent à la 1re et à la dernière image (écart moyen de 0,23 à 0,45 niveau de gris).
- **Impact final** : 20,100 s, sans changement.

## Remarques non bloquantes, pour une éventuelle v4
1. **Café final en ordinateur (0,55)** : il reste la plus douce des images qui durent. Si un café large plus net en 1080p apparaît un jour, il faut le préférer.
2. **Fond du titre en ordinateur** : un client debout, de face, se trouve dans la zone du titre. Si on veut un fond plus calme, deux options : renforcer un peu le dégradé du site, ou décaler le cadrage horizontal. Ce n'est pas nécessaire pour la lisibilité.
3. **Pizza et dunk** : toujours un peu mous, mais lisibles. Écran de télévision dans la pizza mobile : accepté.

## À garder
Tout le montage v3, tel quel :
- la façade nette au cadrage 0,42 ;
- la structure musicale complète : intro, couplet stop-and-go, silence, drop, refrain court, stabs, silence, levée, coup final et vraie fin ;
- le calage des coupes ;
- les flashs du drop et de l'impact ;
- les 21 plans ;
- le café final avec l'enseigne JOY TIME entière.
