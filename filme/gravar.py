"""Grava o filme do manifesto quadro a quadro e gera os MP4 do site.

Precisa do site rodando (npx vite --host 127.0.0.1 --port 5173).
Uso: python filme/gravar.py
Saída: public/video/manifesto-filme.mp4 (16:9) e manifesto-filme-cel.mp4 (9:16)
"""
import os, shutil, subprocess, sys
sys.path.insert(0, "E:/Claude/pylibs/playwright")
os.environ.setdefault("PLAYWRIGHT_BROWSERS_PATH", "E:/Claude/playwright-browsers")
from playwright.sync_api import sync_playwright

FPS = 30
URL = "http://127.0.0.1:5173/filme/manifesto.html?gravar"
TMP = "E:/Claude/tmp/filme-manifesto"
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "video")

def gravar(p, nome, w, h):
    pasta = os.path.join(TMP, nome)
    shutil.rmtree(pasta, ignore_errors=True); os.makedirs(pasta)
    br = p.chromium.launch(channel="msedge", headless=True, args=["--enable-gpu", "--ignore-gpu-blocklist", "--use-angle=d3d11"])
    pg = br.new_page(viewport={"width": w, "height": h})
    pg.goto(URL); pg.wait_for_function("window.ready === true", timeout=60000)
    dur = pg.evaluate("window.DUR")
    total = int(dur * FPS)
    for i in range(total):
        pg.evaluate(f"renderAt({i / FPS})")
        pg.screenshot(path=os.path.join(pasta, f"{i:04d}.jpg"), type="jpeg", quality=92)
        if i % 60 == 0: print(nome, i, "/", total, flush=True)
    br.close()
    destino = os.path.abspath(os.path.join(OUT, f"manifesto-filme{'' if nome == 'pc' else '-cel'}.mp4"))
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-framerate", str(FPS), "-i", os.path.join(pasta, "%04d.jpg"),
                    "-c:v", "libx264", "-preset", "slow", "-crf", "24", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an", destino], check=True)
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", os.path.join(pasta, f"{int(16.5 * FPS):04d}.jpg"),
                    "-q:v", "4", destino.replace(".mp4", ".jpg")], check=True)
    print("ok", destino)

with sync_playwright() as p:
    gravar(p, "pc", 1280, 720)
    gravar(p, "cel", 720, 1280)
