"""Contrôle automatique des plans d'un build.py (règle ajoutée en v3).

Pour chaque plan, y compris le final, on décode la source exactement comme le montage :
même départ, même nombre d'images, même cadrage ordinateur et cadrage mobile complet,
mais sans les flashs (ils sont voulus).

Un plan est REJETÉ si, sur l'un des deux cadrages :
  - l'une des images 1 à 3 diffère de la précédente de plus de 40 (moyenne absolue, niveaux 0-255) ;
  - ou la luminosité moyenne change brusquement (plus de 12 niveaux) entre deux de ces images.
Cela couvre une coupe du reel, la fin d'un « whoosh » ou un flash au début du plan.

Pour information, le script donne aussi le saut maximal dans le reste du plan (seuil 40)
et la proportion d'images figées (différence < 1).

Usage, depuis montage/ :
  python -I iterations/v3/controle.py sources/outils/ffmpeg.exe sources/reels iterations/v3/build.py
Code de sortie 1 si au moins un plan est rejeté.
"""
import ast
import re
import subprocess
import sys
from pathlib import Path

import numpy as np

FF, REELS, BUILD = str(Path(sys.argv[1]).resolve()), Path(sys.argv[2]), sys.argv[3]
SEUIL_DIFF, SEUIL_LUM = 40.0, 12.0
src = open(BUILD, encoding="utf-8").read()
plans = ast.literal_eval(re.search(r"PLANS = (\[.*?\n\])", src, re.S).group(1))
final = ast.literal_eval(re.search(r"FINAL = (\(.*?\))", src).group(1))
fin = int(re.search(r"DUREE_FIN = (\d+)", src).group(1))
U0 = float(re.search(r"U0 = ([-\d.]+)", src).group(1))


def source(sc):
    hd = REELS / f"{sc}_hd.mp4"
    return hd if hd.exists() else REELS / f"{sc}.mp4"


def images(sc, t, n, y, ordi):
    w, h = (320, 180) if ordi else (180, 320)
    crop = f"crop=iw:trunc(iw*9/16/2)*2:0:(ih-oh)*{y}," if ordi else ""
    raw = subprocess.run([FF, "-nostdin", "-v", "error", "-ss", f"{t:.3f}", "-i", str(source(sc)),
                          "-vf", f"fps=30,{crop}scale={w}:{h},format=gray", "-frames:v", str(n),
                          "-f", "rawvideo", "-"], capture_output=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(-1, h, w).astype(np.float32)


liste, u = [], U0
for sc, t, n, y, _ in plans:
    k = int(round((u + n - U0) * 5)) - int(round((u - U0) * 5))
    liste.append((sc, t, k, y)); u += n
liste.append((final[0], final[1], fin, final[2]))

rejets = 0
for i, (sc, t, k, y) in enumerate(liste, 1):
    msgs = []
    for ordi in (True, False):
        fr = images(sc, t, k, y, ordi)
        d = np.abs(np.diff(fr, axis=0)).mean((1, 2))
        lum = np.abs(np.diff(fr.mean((1, 2))))
        debut_d, debut_l = d[:3].max(), lum[:3].max()
        ko = debut_d > SEUIL_DIFF or debut_l > SEUIL_LUM
        reste = d[3:].max() if len(d) > 3 else 0
        msgs.append(f"{'ordi' if ordi else 'mobile'}: début diff {debut_d:5.1f} lum {debut_l:4.1f}"
                    f" | reste max {reste:5.1f} figées {(d < 1).mean():4.2f}"
                    + ("  <-- REJET (début)" if ko else "")
                    + ("  <-- saut interne" if reste > SEUIL_DIFF else ""))
        rejets += ko
    nom = "FINAL" if i == len(liste) else f"{i:2d}"
    print(f"{nom} {sc} {t:6.2f} ({k} im.)  " + "  ||  ".join(msgs))
print("REJETS :", rejets)
sys.exit(1 if rejets else 0)
