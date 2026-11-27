#!/usr/bin/env python3
"""@justcreate_1 39건 추가분 검증 — PC 1280×800 / 모바일 390×844 실측.

실행 (이 환경은 Chromium 시스템 라이브러리가 없어 로컬에 받아 둔 libs를 씁니다):
    LD_LIBRARY_PATH=/workspace/.work-vts/syslibs python3 qa/run_qa_justcreate.py
"""
import json, os

from playwright.sync_api import sync_playwright

BASE = "file:///workspace/downloads/video-template-studio/index.html"
OUT = "/workspace/downloads/video-template-studio/qa"
os.makedirs(OUT, exist_ok=True)

report = {"desktop": {}, "mobile": {}, "errors": []}


def attach(page, bucket):
    page.on("console", lambda m: bucket.setdefault("console", []).append({"type": m.type, "text": m.text})
            if m.type == "error" else None)
    page.on("pageerror", lambda e: bucket.setdefault("pageerrors", []).append(str(e)))


def cards(page):
    return page.eval_on_selector_all("#grid article.tpl", "els => els.length")


def overflow(page):
    return page.evaluate("() => ({sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth})")


def scroll_all(page):
    page.evaluate("""() => new Promise(r => { let y = 0; const step = () => {
        y += 600; window.scrollTo(0, y);
        if (y < document.body.scrollHeight) setTimeout(step, 50); else setTimeout(r, 600);
    }; step(); })""")


def img_stats(page):
    return page.evaluate("""() => {
        const im = [...document.images];
        const broken = im.filter(i => !(i.complete && i.naturalWidth > 0)).map(i => i.getAttribute('src'));
        return { total: im.length, loaded: im.length - broken.length, broken };
    }""")



def full_shot(page, path):
    """이 환경에서는 full_page 캡처가 실패해(큰 캔버스 메모리 한계) 뷰포트 단위로 찍어 이어 붙입니다."""
    from PIL import Image
    import io as _io
    page.add_style_tag(content=".topbar{position:static !important;} .toast{display:none !important;}")
    page.wait_for_timeout(120)
    total = page.evaluate("document.documentElement.scrollHeight")
    vh = page.viewport_size["height"]
    vw = page.viewport_size["width"]
    y, tiles = 0, []
    while y < total:
        page.evaluate(f"window.scrollTo(0, {y})")
        page.wait_for_timeout(120)
        shot = page.screenshot(clip={"x": 0, "y": 0, "width": vw, "height": vh})
        tiles.append((y, Image.open(_io.BytesIO(shot)).convert("RGB")))
        y += vh
    canvas = Image.new("RGB", (tiles[0][1].width, total * tiles[0][1].width // vw), (244, 239, 230))
    scale = tiles[0][1].width / vw
    for off, im in tiles:
        canvas.paste(im, (0, round(off * scale)))
    canvas.save(path, optimize=True)
    page.evaluate("() => { document.querySelectorAll('style').forEach(s => { if (s.textContent.includes('.topbar{position:static')) s.remove(); }); }")
    page.evaluate("window.scrollTo(0, 0)")


with sync_playwright() as p:
    browser = p.chromium.launch()

    # ---------------- DESKTOP 1280×800 ----------------
    ctx = browser.new_context(viewport={"width": 1280, "height": 800})
    page = ctx.new_page()
    d = report["desktop"]
    attach(page, d)
    page.goto(BASE)
    page.wait_for_selector("#grid article.tpl")
    page.wait_for_timeout(600)

    d["cards"] = cards(page)
    d["statTotal"] = page.inner_text("#statTotal")
    d["heroCount"] = page.inner_text("#heroCount")
    d["creators"] = page.inner_text("#statCreators")
    d["resultCount"] = page.inner_text("#resultCount")
    d["overflow"] = overflow(page)
    d["aspectChips"] = page.eval_on_selector_all("#aspectChips .chip", "els => els.map(e => e.textContent.trim())")
    page.screenshot(path=f"{OUT}/JC_PC1280_01_hero.png")

    scroll_all(page)
    page.wait_for_timeout(600)
    d["images"] = img_stats(page)
    full_shot(page, f"{OUT}/JC_PC1280_02_grid.png")
    page.evaluate("window.scrollTo(0,0)")
    page.wait_for_timeout(300)

    # aspect filter
    page.click('button[data-aspect="9:16"]')
    page.wait_for_timeout(300)
    d["aspect_9_16"] = cards(page)
    d["aspect_9_16_badges"] = page.eval_on_selector_all("#grid .badge-aspect", "els => [...new Set(els.map(e => e.textContent))]")
    page.evaluate("() => document.getElementById('catalog').scrollIntoView()")
    page.wait_for_timeout(200)
    page.screenshot(path=f"{OUT}/JC_PC1280_03_aspect_portrait.png")

    page.click('button[data-aspect="16:9"]')
    page.wait_for_timeout(300)
    d["aspect_16_9"] = cards(page)
    d["aspect_16_9_badges"] = page.eval_on_selector_all("#grid .badge-aspect", "els => [...new Set(els.map(e => e.textContent))]")

    page.click('button[data-aspect="1:1"]')
    page.wait_for_timeout(300)
    d["aspect_1_1"] = cards(page)
    d["aspect_1_1_title"] = page.inner_text("#grid article.tpl:first-child .tpl-title")
    page.click('button[data-aspect="all"]')
    page.wait_for_timeout(200)

    # creator filter
    page.select_option("#creatorSelect", "@justcreate_1")
    page.wait_for_timeout(300)
    d["creator_justcreate"] = cards(page)
    page.click('button[data-aspect="9:16"]')
    page.wait_for_timeout(300)
    d["creator_justcreate_9_16"] = cards(page)
    page.click('button[data-aspect="all"]')
    page.select_option("#creatorSelect", "")
    page.wait_for_timeout(300)

    # sort by usage
    page.select_option("#sortSelect", "used")
    page.wait_for_timeout(300)
    d["sortUsedTop3"] = page.eval_on_selector_all(
        "#grid article.tpl .tpl-title", "els => els.slice(0, 3).map(e => e.textContent.trim())")
    page.select_option("#sortSelect", "verified")
    page.wait_for_timeout(300)

    # detail modal — a justcreate card
    page.select_option("#creatorSelect", "@justcreate_1")
    page.wait_for_timeout(300)
    page.click('#grid article.tpl[data-id="jc-13p"] .tpl-open')
    page.wait_for_timeout(400)
    d["detailOpen"] = page.is_visible("#detailModal")
    d["detailTitle"] = page.inner_text("#detailTitle")
    d["detailFacts"] = page.inner_text("#detailModal .facts").replace("\n", " | ")
    d["detailStats"] = page.inner_text("#detailModal .detail-stats")
    d["detailTips"] = page.eval_on_selector_all("#detailModal .tips li", "e => e.length")
    d["detailSourceHref"] = page.get_attribute("#detailModal .detail-source a", "href")
    d["detailOverflow"] = overflow(page)
    page.screenshot(path=f"{OUT}/JC_PC1280_04_detail.png")
    page.click("[data-close-detail]")
    page.wait_for_timeout(250)

    # 21L note (1:1 exception)
    page.click('#grid article.tpl[data-id="jc-21l"] .tpl-open')
    page.wait_for_timeout(350)
    d["note21l"] = page.inner_text("#detailModal .detail-note") if page.is_visible("#detailModal .detail-note") else None
    d["facts21l"] = page.inner_text("#detailModal .facts").replace("\n", " | ")
    page.click("[data-close-detail]")
    page.wait_for_timeout(200)
    page.select_option("#creatorSelect", "")
    page.wait_for_timeout(200)

    # @srm.template CapCut 16건
    page.select_option("#creatorSelect", "@srm.template")
    page.wait_for_timeout(300)
    d["creator_srm"] = cards(page)
    page.click('#grid article.tpl[data-id="srmc-02"] .tpl-open')
    page.wait_for_timeout(400)
    d["srm_detail_title"] = page.inner_text("#detailTitle")
    d["srm_detail_facts"] = page.inner_text("#detailModal .facts").replace("\n", " | ")
    d["srm_detail_note"] = page.inner_text("#detailModal .detail-note") if page.is_visible("#detailModal .detail-note") else None
    d["srm_detail_source"] = page.get_attribute("#detailModal .detail-source a", "href")
    page.screenshot(path=f"{OUT}/JC_PC1280_05_srm_detail.png")
    page.click("[data-close-detail]")
    page.wait_for_timeout(250)
    page.click('#grid article.tpl[data-id="srmc-11"] .tpl-open')
    page.wait_for_timeout(350)
    d["srm_11_title"] = page.inner_text("#detailTitle")
    d["srm_11_hasNote"] = page.is_visible("#detailModal .detail-note")
    page.click("[data-close-detail]")
    page.wait_for_timeout(200)
    page.select_option("#creatorSelect", "")
    page.wait_for_timeout(250)

    # every card's thumbnail actually resolves to a local file
    d["thumbs"] = page.evaluate("""() => {
        const srcs = [...document.querySelectorAll('#grid .tpl-thumb img')].map(i => i.getAttribute('src'));
        return { count: srcs.length, unique: new Set(srcs).size };
    }""")
    ctx.close()

    # ---------------- MOBILE 390×844 ----------------
    mctx = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True,
                               device_scale_factor=2)
    mp = mctx.new_page()
    m = report["mobile"]
    attach(mp, m)
    mp.goto(BASE)
    mp.wait_for_selector("#grid article.tpl")
    mp.wait_for_timeout(700)
    m["cards"] = cards(mp)
    m["overflow"] = overflow(mp)
    m["gridCols"] = mp.evaluate("() => getComputedStyle(document.getElementById('grid')).gridTemplateColumns.split(' ').length")
    mp.screenshot(path=f"{OUT}/JC_MOBILE390_01_top.png")

    scroll_all(mp)
    mp.wait_for_timeout(700)
    m["images"] = img_stats(mp)
    m["overflowAfterScroll"] = overflow(mp)
    full_shot(mp, f"{OUT}/JC_MOBILE390_02_full.png")
    mp.evaluate("window.scrollTo(0,0)")
    mp.wait_for_timeout(200)

    mp.evaluate("() => document.getElementById('catalog').scrollIntoView()")
    mp.wait_for_timeout(250)
    mp.tap('button[data-aspect="16:9"]')
    mp.wait_for_timeout(350)
    m["aspect_16_9"] = cards(mp)  # 41 (기존 25 + srm 16)
    m["overflowWithFilter"] = overflow(mp)
    mp.screenshot(path=f"{OUT}/JC_MOBILE390_03_aspect.png")
    mp.tap('button[data-aspect="all"]')
    mp.wait_for_timeout(250)

    mp.tap('#grid article.tpl[data-id="jc-17l"] .tpl-open')
    mp.wait_for_timeout(450)
    m["detailOpen"] = mp.is_visible("#detailModal")
    m["detailTitle"] = mp.inner_text("#detailTitle")
    m["overflowWithDetail"] = overflow(mp)
    m["detailModalOverflow"] = mp.evaluate("""() => {
        const b = document.querySelector('#detailModal .modal-body');
        return { sw: b.scrollWidth, cw: b.clientWidth };
    }""")
    mp.screenshot(path=f"{OUT}/JC_MOBILE390_04_detail.png")
    mp.tap("[data-close-detail]")
    mp.wait_for_timeout(250)

    # dark mode sanity
    mp.tap("#themeToggle")
    mp.wait_for_timeout(300)
    m["theme"] = mp.get_attribute("html", "data-theme")
    mp.screenshot(path=f"{OUT}/JC_MOBILE390_05_dark.png")
    mctx.close()
    browser.close()

print(json.dumps(report, ensure_ascii=False, indent=1))
