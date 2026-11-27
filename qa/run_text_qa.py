#!/usr/bin/env python3
"""문구·메타 정비 후 QA — 데스크톱 1280 / 모바일 390 캡처, 메타·문구·콘솔 확인."""
import json
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path("/workspace/downloads/video-template-studio")
OUT = ROOT / "qa"
URL = (ROOT / "index.html").as_uri()

META = r"""
() => {
  const meta = (sel, attr='content') => { const el = document.querySelector(sel); return el ? el.getAttribute(attr) : null; };
  const out = {
    title: document.title,
    desc: meta('meta[name="description"]'),
    canonical: document.querySelector('link[rel="canonical"]')?.href || null,
    ogTitle: meta('meta[property="og:title"]'),
    ogDesc: meta('meta[property="og:description"]'),
    ogUrl: meta('meta[property="og:url"]'),
    ogImage: meta('meta[property="og:image"]'),
    twCard: meta('meta[name="twitter:card"]'),
    twImage: meta('meta[name="twitter:image"]'),
    brand: document.querySelector('.brand-text em')?.textContent,
    brandBox: (() => { const b = document.querySelector('.brand').getBoundingClientRect(); return {w: Math.round(b.width), h: Math.round(b.height)}; })(),
    topbarOverflow: (() => { const t = document.querySelector('.topbar-inner'); return t ? t.scrollWidth - t.clientWidth : null; })(),
    h1: document.querySelector('#heroTitle')?.innerText,
    h2: document.querySelector('#catalogTitle')?.textContent,
    secLead: document.querySelector('.catalog .sec-lead')?.textContent,
    footer: document.querySelector('.footer-brand')?.textContent,
    bodyOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    brokenImgs: [...document.images].filter(i => i.complete && i.naturalWidth === 0).map(i => i.getAttribute('src'))
  };
  return out;
}
"""

report = {}
with sync_playwright() as p:
    b = p.chromium.launch()
    for label, w, h in (("pc", 1280, 800), ("mo", 390, 844)):
        ctx = b.new_context(viewport={"width": w, "height": h})
        pg = ctx.new_page()
        errs = []
        pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
        pg.on("pageerror", lambda e: errs.append("pageerror: " + str(e)))
        pg.goto(URL, wait_until="load")
        pg.wait_for_selector("#grid article.tpl")
        pg.wait_for_timeout(700)
        pg.screenshot(path=str(OUT / f"VTS_{label}_01_hero.png"))
        data = pg.evaluate(META)
        data["console_errors"] = errs
        report[label] = data
        if label == "pc":
            pg.screenshot(path=str(OUT / "VTS_pc_02_catalog.png"), clip={"x": 0, "y": 560, "width": 1280, "height": 800})
        ctx.close()
    b.close()

print(json.dumps(report, ensure_ascii=False, indent=1))
