"""Grava um filme do site quadro a quadro e gera os MP4 (16:9 e 9:16).

Precisa do site rodando (npx vite --host 127.0.0.1 --port 5173).
Uso:
  python filme/gravar.py encaixe                  -> public/video/encaixe.mp4 e encaixe-cel.mp4
  python filme/gravar.py encaixe --previa 3,8,12  -> folhas de prévia em E:/Claude/tmp/filme-prev
"""
import os, shutil, subprocess, sys
sys.path.insert(0, "E:/Claude/pylibs/playwright")
os.environ.setdefault("PLAYWRIGHT_BROWSERS_PATH", "E:/Claude/playwright-browsers")
from playwright.sync_api import sync_playwright

FPS = 30
NOME = sys.argv[1] if len(sys.argv) > 1 else "encaixe"
URL = f"http://127.0.0.1:5173/filme/{NOME}.html?gravar"
TMP = f"E:/Claude/tmp/filme-{NOME}"
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public", "video")
PREVIA = sys.argv[sys.argv.index("--previa") + 1] if "--previa" in sys.argv else None
FORMATOS = {"pc": (1280, 720), "cel": (720, 1280)}

def abrir(p, w, h):
    br = p.chromium.launch(channel="msedge", headless=True, args=["--enable-gpu", "--ignore-gpu-blocklist", "--use-angle=d3d11"])
    pg = br.new_page(viewport={"width": w, "height": h})
    pg.goto(URL); pg.wait_for_function("window.ready === true", timeout=60000)
    return br, pg

def previa(p, tempos):
    out = "E:/Claude/tmp/filme-prev"; os.makedirs(out, exist_ok=True)
    for nome, (w, h) in FORMATOS.items():
        br, pg = abrir(p, w, h)
        for i, t in enumerate(tempos):
            pg.evaluate(f"renderAt({t})"); pg.screenshot(path=f"{out}/{nome}{i}.jpg", type="jpeg", quality=80)
        br.close()
        ins = sum([["-i", f"{out}/{nome}{i}.jpg"] for i in range(len(tempos))], [])
        pilha = "".join(f"[{i}]" for i in range(len(tempos))) + f"hstack=inputs={len(tempos)},scale={1800 if nome == 'pc' else 1500}:-1"
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *ins, "-filter_complex", pilha, f"{out}/folha-{nome}.jpg"], check=True)
    print("ok prévia", out)

def gravar(p, nome, w, h):
    pasta = os.path.join(TMP, nome)
    shutil.rmtree(pasta, ignore_errors=True); os.makedirs(pasta)
    br, pg = abrir(p, w, h)
    total = int(pg.evaluate("window.DUR") * FPS)
    for i in range(total):
        pg.evaluate(f"renderAt({i / FPS})")
        pg.screenshot(path=os.path.join(pasta, f"{i:04d}.jpg"), type="jpeg", quality=92)
    br.close()
    destino = os.path.abspath(os.path.join(OUT, f"{NOME}{'' if nome == 'pc' else '-cel'}.mp4"))
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS), "-i", os.path.join(pasta, "%04d.jpg"),
                    "-c:v", "libx264", "-preset", "slow", "-crf", "24", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an", destino], check=True)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", os.path.join(pasta, f"{int(18.5 * FPS):04d}.jpg"),
                    "-q:v", "4", destino.replace(".mp4", ".jpg")], check=True)
    print("ok", destino)

with sync_playwright() as p:
    if PREVIA:
        previa(p, [float(x) for x in PREVIA.split(",")])
    else:
        for nome, (w, h) in FORMATOS.items():
            gravar(p, nome, w, h)
