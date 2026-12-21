"""Montage JoyTime v3 : coupes calées sur « Sports - Sport Rock » (JonasBlakewood, Pixabay Content License).

Le morceau est à 90 BPM avec une rythmique 3-3-2 (accents sur les doubles-croches 0, 3 et 6 de chaque
demi-mesure). Unité de travail : la double-croche = 1/6 s = exactement 5 images à 30 i/s, donc toutes les
coupes tombent pile sur la grille, sans arrondi ni dérive.
Temps du morceau d'une unité u : 0.174 + u/6 (mesure k = unité 16k).

Bande son = 4 blocs du morceau, recollés sur la grille :
  A  mesures 0-1    (intro en stabs + fill)                 unités vidéo -0.6 → 32
  B  mesures 8-11   (couplet stop-and-go, montée filtrée,    unités vidéo 32 → 96
                     silence, DROP mesure 10, refrain 10-11)
  C  mesure 18      (fin du refrain, stabs, arrêt)          unités vidéo 96 → 112
  D  mesure 19, 2e moitié + coup final mesure 20 + résonance naturelle (unités morceau 312 → fin)
Le coup final (mesure 20, 53,51 s du morceau) tombe à l'unité vidéo 120 : IMPACT = 120.6/6 = 20,100 s.
Le coup final seul reçoit +GAIN_FINAL_DB (rampe de 5 ms, sans limiteur ni écho) pour égaler le drop.

Usage (depuis montage/) :
  python -I iterations/v3/build.py sources/outils/ffmpeg.exe sources/reels sources/musique/sportrock.mp3 iterations/v3 [apercu]
Les reels sont lus en 1080×1920 : <code>_hd.mp4 si présent, sinon <code>.mp4.
"""
import shutil
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np

FF, REELS, MUSIQUE, OUT = str(Path(sys.argv[1]).resolve()), Path(sys.argv[2]), sys.argv[3], Path(sys.argv[4])
APERCU = len(sys.argv) > 5
TMP = OUT / "tmp"
TMP.mkdir(parents=True, exist_ok=True)

FPS = 30
U0 = -0.6                    # la vidéo commence 0,1 s avant le premier coup du morceau
T0 = 0.174                   # premier temps fort du morceau (s)
SR = 44100
# blocs audio : (unité vidéo de début, unité morceau de début)
BLOCS = [(U0, U0), (32, 128), (96, 288), (112, 312)]
IMPACT_U = 120
GAIN_FINAL_DB = 4.0
CRETE_DBFS = -2.6            # crête PCM ; l'AAC décodé reste sous -1,5 dBFS
DUREE_FIN = 88               # images du plan final (2,93 s)

# (reel, départ en s, durée en unités, cadrage vertical 0=haut 1=bas, effet)
PLANS = [
    # --- intro : mesures 0-1, coupes sur les cycles 3-3-2 puis accélération sur le fill ---
    ("DaXuZP8o3tu", 13.88, 6.6, 0.42, ""),       # façade JoyTime en plein jour (1080p, vitesse réelle)
    ("DOTeLUADADW", 0.20, 10, 0.42, ""),         # café lumineux, baies vitrées
    ("DbLazrYsYzU", 0.60, 8, 0.22, ""),          # allée des jeux d'arcade
    ("DbQMQSjMjhr", 2.00, 4, 0.50, ""),          # fillette au volant d'un simulateur
    ("DeWfDvHoFf8", 3.00, 4, 0.50, ""),          # garçon et ballon de basket
    # --- couplet stop-and-go, montée et silence avant le drop : mesures 8-9 ---
    ("DaVpEMVsDcW", 17.00, 8, 0.75, ""),         # fillette qui descend le toboggan en bouée
    ("DgP2IVNHgjK", 33.12, 11, 0.50, ""),        # fête, mascottes, enfants qui dansent
    ("Dbx0IsXshXL", 10.30, 5, 0.82, ""),         # pizza entière sur la table
    ("DfP9G2WvHev", 0.00, 8, 0.20, ""),          # dunk au trampoline basket (sur le silence)
    # --- drop + refrain : mesures 10-11 ---
    ("DfP9G2WvHev", 3.25, 8, 0.62, "flash"),     # toboggans multipistes + piscine à balles
    ("DgP2IVNHgjK", 9.50, 3, 0.45, ""),          # simulateurs « Connection »
    ("DeUAkdeoJYy", 12.00, 5, 0.55, ""),         # enfants sur les trampolines
    ("DbLazrYsYzU", 10.12, 3, 0.60, ""),         # enfant sur la moto
    ("Dfwdoozkd81", 8.60, 5, 0.60, ""),          # piscine à balles
    ("DemNDWIIiCX", 0.00, 11, 0.60, ""),         # manège voiture (enjambe le raccord vers la mesure 18)
    # --- fin du refrain, stabs, arrêt : mesure 18 ---
    ("DcnqQWfoYS9", 18.00, 5, 0.55, ""),         # enfants au trampoline
    ("DgP2IVNHgjK", 40.35, 3, 0.40, ""),         # confettis
    ("DgdHzRqBbnE", 7.10, 3, 0.55, ""),          # air hockey
    ("DaVpEMVsDcW", 26.45, 8, 0.55, ""),         # fillette qui rebondit (sur le silence)
    ("DeWfDvHoFf8", 4.50, 2, 0.40, ""),          # garçon qui lève le ballon (levée)
]
FINAL = ("DPb6mwXjIzV", 27.00, 0.42)             # café plein, enseigne néon JOY TIME entière, clients
UNSHARP_FINAL = "unsharp=5:5:0.6"

GRADE = "eq=saturation=1.08:contrast=1.04"
ENC_TMP = ["-an", "-c:v", "libx264", "-preset", "fast", "-crf", "12", "-pix_fmt", "yuv420p", "-r", str(FPS)]


def run(args):
    r = subprocess.run([FF, "-nostdin", "-hide_banner", "-loglevel", "error", "-y", *args],
                       capture_output=True, text=True)
    if r.returncode:
        sys.exit(r.stderr)


def source(sc):
    hd = REELS / f"{sc}_hd.mp4"
    return hd if hd.exists() else REELS / f"{sc}.mp4"


def segment(nom, sc, t, images, y, effet, ordi, w, h):
    f = [f"fps={FPS}", GRADE]
    if ordi:
        f.append(f"crop=iw:trunc(iw*9/16/2)*2:0:(ih-oh)*{y}")
    f.append(f"scale={w}:{h}:flags=lanczos,setsar=1")
    if effet == "flash":
        f.append("fade=t=in:st=0:d=0.25:color=white")
    if effet == "final":
        f.append(UNSHARP_FINAL)   # source un peu molle : accentuation légère, sans halo visible
        f.append("fade=t=in:st=0:d=0.40:color=white")
    f.append("format=yuv420p")
    run(["-ss", f"{t:.3f}", "-i", str(source(sc)), "-vf", ",".join(f),
         "-frames:v", str(images), *ENC_TMP, str(TMP / nom)])
    return nom


def bande_son(total_s):
    """Recolle les blocs de mesures entières du morceau (fondu de 8 ms aux raccords)."""
    pcm = TMP / "musique.f32"
    run(["-i", MUSIQUE, "-ac", "2", "-ar", str(SR), "-f", "f32le", str(pcm)])
    x = np.fromfile(pcm, dtype=np.float32).reshape(-1, 2)
    n_total = int(round(total_s * SR))
    out = np.zeros((n_total, 2), np.float32)
    avance = 0.012                         # on coupe 12 ms avant le temps fort (transitoire intact)
    xf = int(0.008 * SR)
    for i, (uv, um) in enumerate(BLOCS):
        v0 = (uv - U0) / 6 - (avance if i else 0)
        s0 = T0 + um / 6 - (avance if i else 0)
        v1 = (BLOCS[i + 1][0] - U0) / 6 - avance if i + 1 < len(BLOCS) else total_s
        a, b = int(round(v0 * SR)), int(round(v1 * SR))
        src = x[int(round(s0 * SR)):int(round(s0 * SR)) + (b - a) + xf]
        bloc = np.zeros((b - a + xf, 2), np.float32)
        bloc[:len(src)] = src
        if i:
            bloc[:xf] *= np.linspace(0, 1, xf)[:, None]
        if i + 1 < len(BLOCS):
            bloc[b - a:] *= np.linspace(1, 0, xf)[:, None]
        fin = min(n_total, a + len(bloc))
        out[a:fin] += bloc[:fin - a]
    # coup final : gain seul sur le coup et sa résonance (rampe de 5 ms juste avant l'attaque)
    a = int(round(((IMPACT_U - U0) / 6 - 0.017) * SR))
    r = int(0.005 * SR)
    g = 10 ** (GAIN_FINAL_DB / 20)
    out[a:a + r] *= np.linspace(1, g, r)[:, None]
    out[a + r:] *= g
    out *= 10 ** (CRETE_DBFS / 20) / max(1e-6, np.abs(out).max())   # crête normalisée, pas de limiteur
    wav = TMP / "bande_son.wav"
    with wave.open(str(wav), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((out * 32767).astype("<i2").tobytes())
    return wav


def construire(ordi, w, h, sortie, crf, maxrate, wav):
    segs, u = [], U0
    for i, (sc, t, n, y, effet) in enumerate(PLANS):
        images = int(round((u + n - U0) * 5)) - int(round((u - U0) * 5))
        segs.append(segment(f"{'o' if ordi else 'm'}_{i:02d}.mp4", sc, t, images, y, effet, ordi, w, h))
        u += n
    assert abs(u - IMPACT_U) < 1e-9, u
    sc, t, y = FINAL
    segs.append(segment(f"{'o' if ordi else 'm'}_fin.mp4", sc, t, DUREE_FIN, y, "final", ordi, w, h))
    lst = TMP / (sortie + ".txt")
    lst.write_text("".join(f"file '{s}'\n" for s in segs))
    run(["-f", "concat", "-safe", "0", "-i", str(lst), "-i", str(wav),
         "-map", "0:v", "-map", "1:a", "-shortest",
         "-c:v", "libx264", "-preset", "slow", "-crf", str(crf), "-maxrate", f"{maxrate}k",
         "-bufsize", f"{2 * maxrate}k", "-pix_fmt", "yuv420p",
         "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", str(OUT / sortie)])


images_total = int(round((IMPACT_U - U0) * 5)) + DUREE_FIN
total = images_total / FPS
impact = (IMPACT_U - U0) / 6
wav = bande_son(total)
construire(True, 1600, 900, "montage-ordi.mp4", 21, 2600, wav)
if not APERCU:
    construire(False, 540, 960, "montage-mobile.mp4", 23, 1500, wav)
    for nom in ("ordi", "mobile"):
        run(["-i", str(OUT / f"montage-{nom}.mp4"), "-frames:v", "1", "-c:v", "libwebp", "-quality", "80",
             str(OUT / f"montage-{nom}.webp")])
        run(["-sseof", "-0.05", "-i", str(OUT / f"montage-{nom}.mp4"), "-frames:v", "1", "-c:v", "libwebp",
             "-quality", "80", str(OUT / f"montage-{nom}-fin.webp")])
    shutil.rmtree(TMP)
print(f"ok {total:.3f}s ({images_total} images), impact final a {impact:.3f}s")
