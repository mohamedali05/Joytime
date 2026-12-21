"""Montage JoyTime v4 : coupes calées sur « Hype » (ARPMedia, Pixabay Content License).

Morceau à 153 BPM (1 temps = 0,3922 s). Structure utilisée (temps du morceau) :
  6,23 s  intro (16 temps)      : 4 plans larges de 4 temps
 12,51 s  drop (27 temps)       : plans de 2 temps, « coup de zoom » à chaque coupe
 23,10 s  coupure (2 temps)     : ralenti qui s'assombrit
 23,88 s  impact final          : flash blanc, plan final lent, la musique s'éteint en écho
Le titre du site apparaît sur l'impact final (FIN_IMPACT secondes dans la vidéo).

Usage : python build4.py <ffmpeg> <dossier reels> <musique.mp3> <dossier sortie> [apercu]
"""
import subprocess
import sys
from pathlib import Path

FF, REELS, MUSIQUE, OUT = sys.argv[1], Path(sys.argv[2]), sys.argv[3], Path(sys.argv[4])
APERCU = len(sys.argv) > 5
TMP = OUT / "tmp4"
TMP.mkdir(parents=True, exist_ok=True)

FPS = 30
BEAT = 60 / 153
DEBUT = 6.23            # début du morceau utilisé
IMPACT = 23.88          # impact final dans le morceau
FIN_IMPACT = IMPACT - DEBUT
DUREE_FIN = 3.6         # durée du plan final

# (reel, départ, temps, cadrage vertical 0=haut 1=bas, effet)
# effet : "" | "punch" (coup de zoom) | "flash" (flash blanc + punch) | "ralenti" | "final"
PLANS = [
    # intro
    ("DcDuinLIbjB", 0.0, 4, 0.33, "", 0.35),    # façade JoyTime (ralenti, le plan est court)
    ("DcgPoCYIxzk", 3.0, 4, 0.55, ""),          # café, salle et suspensions
    ("DgP2IVNHgjK", 3.2, 4, 0.55, ""),          # salle d'arcade
    ("Dfwdoozkd81", 13.2, 4, 0.6, ""),          # salon PS5
    # drop
    ("DfP9G2WvHev", 3.3, 2, 0.6, "flash"),      # toboggans + piscine à balles
    ("DgP2IVNHgjK", 9.5, 2, 0.6, "punch"),      # rangée de simulateurs
    ("DbLazrYsYzU", 10.3, 2, 0.62, "punch"),    # enfant sur la moto SEGA
    ("DfP9G2WvHev", 6.4, 2, 0.5, "punch"),      # trampoline basket
    ("DcDuinLIbjB", 4.2, 2, 0.7, "punch"),      # PS5 + pizza
    ("Dfwdoozkd81", 8.5, 2, 0.6, "punch"),      # piscine à balles
    ("DaiZE3QoXLP", 6.6, 2, 0.6, "punch"),      # crêpe
    ("DgdHzRqBbnE", 1.3, 2, 0.6, "punch"),      # moto + jeu du clown
    ("DemNDWIIiCX", 0.5, 2, 0.55, "punch"),     # manège voiture
    ("DcV2ob5oNoy", 7.8, 2, 0.62, "punch"),     # toboggan bouée, 3 enfants
    ("Dbx0IsXshXL", 10.0, 2, 0.72, "punch"),    # pizza
    ("DgdHzRqBbnE", 7.05, 2, 0.6, "punch"),     # air hockey
    ("Dfwdoozkd81", 17.2, 2, 0.6, "punch"),     # milkshake au comptoir
    ("DcDuinLIbjB", 2.8, 1, 0.55, "punch"),     # coin café
    # coupure
    ("DcDuinLIbjB", 3.35, 2, 0.32, "ralenti", 0.5),  # saut sur le trampoline
]
FINAL = ("DeEYKcQIqAT", 7.4, 0.78)              # café, plafond néon et clients

ENC = ["-an", "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p", "-r", str(FPS)]
GRADE = "eq=saturation=1.15:contrast=1.06"


def run(args):
    r = subprocess.run([FF, "-nostdin", "-hide_banner", "-loglevel", "error", "-y", *args], capture_output=True, text=True)
    if r.returncode:
        sys.exit(r.stderr)


def filtre(w, h, y, effet, duree, ordi):
    """Chaîne de filtres pour un plan : recadrage (ordi), zoom, effets."""
    f = [f"fps={FPS}", GRADE]
    if ordi:
        f.append(f"crop=720:405:0:(ih-405)*{y}")
    else:
        f.append("crop=720:1280")
    if effet in ("punch", "flash"):
        z = "(1+0.09*max(0\\,1-t/0.22))"
    elif effet == "final":
        z = f"(1+0.07*t/{duree:.3f})"
    elif effet == "ralenti":
        z = f"(1.04+0.06*t/{duree:.3f})"
    else:
        z = f"(1.02+0.04*t/{duree:.3f})"   # lente poussée dans les plans d'intro
    f.append(f"scale=w='trunc({w}*{z}/2)*2':h='trunc({h}*{z}/2)*2':eval=frame:flags=bicubic")
    f.append(f"crop={w}:{h}")
    f.append("setsar=1")
    if effet == "flash":
        f.append("fade=t=in:st=0:d=0.3:color=white")
    if effet == "ralenti":
        f.append(f"fade=t=out:st={duree - 0.35:.3f}:d=0.35")
    if effet == "final":
        f.append("fade=t=in:st=0:d=0.45:color=white")
    f.append("format=yuv420p")
    return ",".join(f)


def segment(i, sc, t, images, y, effet, vitesse, ordi, w, h):
    nom = f"{'o' if ordi else 'm'}_{i:02d}.mp4"
    duree = images / FPS
    vf = filtre(w, h, y, effet, duree, ordi)
    if vitesse != 1:
        vf = f"setpts=PTS/{vitesse},fps={FPS}," + vf
    run(["-ss", str(t), "-t", f"{duree * vitesse + 0.2:.4f}", "-i", str(REELS / f"{sc}.mp4"),
         "-vf", vf, "-frames:v", str(images), *ENC, str(TMP / nom)])
    return nom


def construire(ordi, w, h, sortie, crf):
    # Bornes de chaque plan arrondies à l'image près sur la grille des temps :
    # pas de dérive entre l'image et la musique au fil des coupes.
    segs, temps = [], 0
    for i, (sc, t, n, y, effet, *v) in enumerate(PLANS):
        debut = round(temps * BEAT * FPS)
        temps += n
        images = round(temps * BEAT * FPS) - debut
        segs.append(segment(i, sc, t, images, y, effet, v[0] if v else 1, ordi, w, h))
    sc, t, y = FINAL
    segs.append(segment(len(PLANS), sc, t, round(DUREE_FIN * FPS), y, "final", 1, ordi, w, h))
    total = round(temps * BEAT * FPS) / FPS + round(DUREE_FIN * FPS) / FPS
    corps = round(temps * BEAT * FPS) / FPS
    lst = TMP / (sortie + ".txt")
    lst.write_text("".join(f"file '{s}'\n" for s in segs))
    # Musique : intro + drop jusqu'à l'impact, puis l'impact seul qui s'éteint en écho.
    audio = (
        f"[1:a]atrim=0:{corps:.4f},asetpts=N/SR/TB,afade=t=in:d=0.02[a1];"
        f"[2:a]atrim=0:{4 * BEAT:.4f},asetpts=N/SR/TB,"
        f"afade=t=out:st={0.8 * BEAT:.4f}:d={3.2 * BEAT:.4f},apad=pad_dur=4,"
        "aecho=1.0:0.9:230|460|700:0.42|0.28|0.18,"
        f"atrim=0:{total - corps:.4f},afade=t=out:st={total - corps - 1.5:.4f}:d=1.5[a2];"
        "[a1][a2]concat=n=2:v=0:a=1,volume=0.85,alimiter=limit=0.9[a]"
    )
    run(["-f", "concat", "-safe", "0", "-i", str(lst),
         "-ss", f"{DEBUT}", "-i", MUSIQUE,
         "-ss", f"{DEBUT + corps:.4f}", "-i", MUSIQUE,
         "-filter_complex", audio,
         "-map", "0:v", "-map", "[a]", "-t", f"{total:.4f}",
         "-c:v", "libx264", "-preset", "slow", "-crf", str(crf), "-pix_fmt", "yuv420p",
         "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", str(OUT / sortie)])
    return total, corps


tot, impact = construire(True, 1600, 900, "montage-ordi.mp4", 26)
if not APERCU:
    construire(False, 540, 960, "montage-mobile.mp4", 27)
print(f"ok {tot:.3f}s, impact a {impact:.3f}s")
