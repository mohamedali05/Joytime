"""v4 : le montage v3 jusqu'au coup final (20,100 s = image 603), puis, à la place du dernier plan
(café plein), un flash blanc qui retombe au noir jusqu'à la fin. La bande son de la v3 est gardée.
Le logo et le texte de fin sont affichés par le site par-dessus le noir.

Usage (depuis montage/) : python -I fin_noir.py sources/outils/ffmpeg.exe iterations/v3 iterations/v4
"""
import subprocess
import sys
from pathlib import Path

FF, V3, OUT = sys.argv[1], Path(sys.argv[2]), Path(sys.argv[3])
FPS, COUPE, TOTAL = 30, 603, 691          # images : coup final, fin de la vidéo
NOIR = (TOTAL - COUPE) / FPS


def run(args):
    r = subprocess.run([FF, "-nostdin", "-hide_banner", "-loglevel", "error", "-y", *args], capture_output=True, text=True)
    if r.returncode:
        sys.exit(r.stderr)


for nom, taille, crf in (("ordi", "1600x900", 23), ("mobile", "540x960", 23)):
    src = V3 / f"montage-{nom}.mp4"
    run(["-i", str(src),
         "-f", "lavfi", "-i", f"color=c=black:s={taille}:r={FPS}:d={NOIR:.4f}",
         "-filter_complex",
         f"[0:v]trim=end_frame={COUPE},setpts=PTS-STARTPTS[a];"
         "[1:v]fade=t=in:st=0:d=0.5:color=white,format=yuv420p,setsar=1[b];"
         "[a][b]concat=n=2:v=1:a=0[v]",
         "-map", "[v]", "-map", "0:a", "-c:a", "copy",
         "-c:v", "libx264", "-preset", "slow", "-crf", str(crf), "-pix_fmt", "yuv420p",
         "-movflags", "+faststart", str(OUT / f"montage-{nom}.mp4")])
    run(["-ss", "0.15", "-i", str(OUT / f"montage-{nom}.mp4"), "-frames:v", "1", "-c:v", "libwebp", "-quality", "80", str(OUT / f"montage-{nom}.webp")])
    run(["-sseof", "-0.1", "-i", str(OUT / f"montage-{nom}.mp4"), "-frames:v", "1", "-c:v", "libwebp", "-quality", "80", str(OUT / f"montage-{nom}-fin.webp")])
print("ok")
