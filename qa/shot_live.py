#!/usr/bin/env python3
"""라이브 전체 화면 캡처 — PC 1280 / 모바일 390 그리드 전체를 타일로 이어 붙입니다."""
import io, os, sys
from PIL import Image
from playwright.sync_api import sync_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else "https://video-template-studio-six.vercel.app/"
OUT = "/workspace/downloads/video-template-studio/qa"


def full_shot(page, path):
    page.add_style_tag(content=".topbar{position:static !important;} .toast{display:none !important;}")
    page.wait_for_timeout(150)
    total = page.evaluate("document.documentElement.scrollHeight")
    vh = page.viewport_size["height"]
    vw = page.viewport_size["width"]
    y, tiles = 0, []
    while y < total:
        page.evaluate(f"window.scrollTo(0, {y})")
        page.wait_for_timeout(140)
        shot = page.screenshot(clip={"x": 0, "y": 0, "width": vw, "height": vh})
        tiles.append((y, Image.open(io.BytesIO(shot)).convert("RGB")))
        y += vh
        total = page.evaluate("document.documentElement.scrollHeight")
    scale = tiles[0][1].width / vw
    canvas = Image.new("RGB", (tiles[0][1].width, round(total * scale)), (244, 239, 230))
    for off, im in tiles:
        canvas.paste(im, (0, round(off * scale)))
    canvas.save(path, optimize=True)
    print("saved", path, canvas.size)


with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width": 1280, "height": 800})
    pg = ctx.new_page()
    pg.goto(URL, wait_until="load")
    pg.wait_for_selector("#grid article.tpl")
    pg.wait_for_timeout(900)
    pg.evaluate("""() => new Promise(r => { let y = 0; const step = () => {
        y += 700; window.scrollTo(0, y);
        if (y < document.body.scrollHeight) setTimeout(step, 40); else setTimeout(r, 600);
    }; step(); })""")
    full_shot(pg, f"{OUT}/LIVE_PC1280_04_grid_full.png")
    ctx.close()

    mctx = b.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True, device_scale_factor=2)
    mp = mctx.new_page()
    mp.goto(URL, wait_until="load")
    mp.wait_for_selector("#grid article.tpl")
    mp.wait_for_timeout(900)
    mp.evaluate("""() => new Promise(r => { let y = 0; const step = () => {
        y += 700; window.scrollTo(0, y);
        if (y < document.body.scrollHeight) setTimeout(step, 40); else setTimeout(r, 600);
    }; step(); })""")
    full_shot(mp, f"{OUT}/LIVE_MOBILE390_04_full.png")
    mctx.close()
    b.close()
