#!/usr/bin/env python3
"""og-image.png 재생성 — qa/og-card.html 을 1200×630(DPR 2)으로 렌더해 1200×630 PNG로 저장."""
import io
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
SRC = (ROOT / "qa" / "og-card.html").as_uri()
OUT = ROOT / "og-image.png"

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 1200, "height": 630}, device_scale_factor=2)
    pg = ctx.new_page()
    pg.goto(SRC, wait_until="load")
    pg.wait_for_timeout(500)
    png = pg.screenshot(clip={"x": 0, "y": 0, "width": 1200, "height": 630})
    b.close()

im = Image.open(io.BytesIO(png)).convert("RGB").resize((1200, 630), Image.LANCZOS)
im.save(OUT, optimize=True)
print("saved", OUT, im.size)
