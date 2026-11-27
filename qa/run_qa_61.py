#!/usr/bin/env python3
"""61건(허브 2 — 1번 CapCut 공식 탐색기, 2번 rasooliarts) 검증 — PC 1280×800 / 모바일 390×844 실측.

실행:
    LD_LIBRARY_PATH=/workspace/.chromelibs python3 qa/run_qa_61.py [URL]
URL 을 주지 않으면 file:// 로컬 index.html, 주면 그 주소(라이브)를 엽니다.
"""
import json, os, sys

from playwright.sync_api import sync_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else "file:///workspace/downloads/video-template-studio/index.html"
TAG = "LIVE" if URL.startswith("http") else "LOCAL"
OUT = "/workspace/downloads/video-template-studio/qa"
os.makedirs(OUT, exist_ok=True)

HUB1 = "official-capcut-explorer"
HUB1_URL = "https://www.capcut.com/template-explorer?enter_from=page_header&from_page=work_space"
HUB2 = "rasooliarts-reels-hub"
HUB2_URL = "https://www.instagram.com/rasooliarts/reels/"

report = {"url": URL, "desktop": {}, "mobile": {}, "errors": []}


def attach(page, bucket):
    page.on("console", lambda m: bucket.setdefault("console", []).append({"type": m.type, "text": m.text})
            if m.type == "error" else None)
    page.on("pageerror", lambda e: bucket.setdefault("pageerrors", []).append(str(e)))


def cards(page):
    return page.eval_on_selector_all("#grid article.tpl", "els => els.length")


def ids(page, n=4):
    return page.eval_on_selector_all("#grid article.tpl", f"els => els.slice(0,{n}).map(e => e.getAttribute('data-id'))")


def overflow(page):
    return page.evaluate("() => ({sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, diff: document.documentElement.scrollWidth - document.documentElement.clientWidth})")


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


def card_probe(page, cid):
    return page.evaluate("""(cid) => {
        const c = document.querySelector(`#grid article.tpl[data-id="${cid}"]`);
        if (!c) return null;
        const t = s => { const e = c.querySelector(s); return e ? e.textContent.trim() : null; };
        return {
            title: t('.tpl-title'),
            creator: t('.tpl-creator'),
            pills: [...c.querySelectorAll('.thumb-meta .pill')].map(e => e.textContent.trim()),
            badges: [...c.querySelectorAll('.badge-tool, .badge-official')].map(e => e.textContent.trim()),
            tags: [...c.querySelectorAll('.tpl-tags .tag')].map(e => e.textContent.trim()),
            footTool: t('.tpl-foot > span'),
            footDate: t('.tpl-date'),
            className: c.className,
            thumb: (c.querySelector('.tpl-thumb img') || {}).currentSrc || null,
        };
    }""", cid)


def detail_probe(page):
    return page.evaluate("""() => {
        const q = s => document.querySelector(s);
        const btn = q('#detailModal .detail-actions a.btn-ink');
        return {
            title: q('#detailTitle') && q('#detailTitle').textContent.trim(),
            kicker: q('#detailModal .detail-heading .kicker') && q('#detailModal .detail-heading .kicker').textContent.trim(),
            creator: q('#detailModal .detail-creator') && q('#detailModal .detail-creator').textContent.trim(),
            facts: [...document.querySelectorAll('#detailModal .facts .fact')].map(f => f.querySelector('dt').textContent.trim() + ': ' + f.querySelector('dd').textContent.trim()),
            note: q('#detailModal .detail-note') ? q('#detailModal .detail-note').textContent.trim() : null,
            summary: q('#detailModal .detail-summary') ? q('#detailModal .detail-summary').textContent.trim() : null,
            tipsCount: document.querySelectorAll('#detailModal .tips li').length,
            primaryText: btn ? btn.textContent.trim() : null,
            primaryHref: btn ? btn.getAttribute('href') : null,
            source: q('#detailModal .detail-source') ? q('#detailModal .detail-source').textContent.trim() : null,
        };
    }""")


with sync_playwright() as p:
    browser = p.chromium.launch()

    # ---------------- DESKTOP 1280×800 ----------------
    ctx = browser.new_context(viewport={"width": 1280, "height": 800})
    page = ctx.new_page()
    d = report["desktop"]
    attach(page, d)
    page.goto(URL, wait_until="load")
    page.wait_for_selector("#grid article.tpl")
    page.wait_for_timeout(900)

    d["cards"] = cards(page)
    d["statTotal"] = page.inner_text("#statTotal")
    d["heroCount"] = page.inner_text("#heroCount")
    d["resultCount"] = page.inner_text("#resultCount")
    d["statCreators"] = page.inner_text("#statCreators")
    d["heroLead"] = page.inner_text(".hero .lead").replace("\n", " ")
    d["overflow"] = overflow(page)
    d["purposeChips"] = page.eval_on_selector_all("#purposeTabs .chip", "els => els.map(e => e.textContent.trim().replace(/\\s+/g,' '))")
    d["aspectChips"] = page.eval_on_selector_all("#aspectChips .chip", "els => els.map(e => e.textContent.trim().replace(/\\s+/g,' '))")
    d["clipChips"] = page.eval_on_selector_all("#clipChips .chip", "els => els.map(e => e.textContent.trim().replace(/\\s+/g,' '))")
    d["metaDescription"] = page.get_attribute('meta[name="description"]', "content")
    d["firstIds"] = ids(page)
    d["hub1_card"] = card_probe(page, HUB1)
    d["hub2_card"] = card_probe(page, HUB2)
    page.screenshot(path=f"{OUT}/{TAG}_PC1280_01_hero.png")

    page.evaluate("() => document.getElementById('catalog').scrollIntoView()")
    page.wait_for_timeout(300)
    page.screenshot(path=f"{OUT}/{TAG}_PC1280_02_grid_top.png")

    # 허브 2 상세 모달
    page.click(f'#grid article.tpl[data-id="{HUB2}"] .tpl-open')
    page.wait_for_timeout(450)
    d["hub2_detail"] = detail_probe(page)
    d["hub2_detail"]["overflow"] = overflow(page)
    page.screenshot(path=f"{OUT}/{TAG}_PC1280_03_rasooliarts_detail.png")
    page.click("[data-close-detail]")
    page.wait_for_timeout(250)

    # 허브 1 상세 모달 (기존 동작 유지 확인)
    page.click(f'#grid article.tpl[data-id="{HUB1}"] .tpl-open')
    page.wait_for_timeout(400)
    d["hub1_detail"] = detail_probe(page)
    page.screenshot(path=f"{OUT}/{TAG}_PC1280_04_hub1_detail.png")
    page.click("[data-close-detail]")
    page.wait_for_timeout(250)

    # 필터: 용도 → 허브 제외, 초기화 → 1·2번 복귀
    page.click('button[data-purpose="celebration"]')
    page.wait_for_timeout(350)
    d["purpose_celebration"] = cards(page)
    d["purpose_celebration_first"] = ids(page, 2)
    page.click('#resetFilters')
    page.wait_for_timeout(400)
    d["afterReset_cards"] = cards(page)
    d["afterReset_first"] = ids(page)

    # 화면 비율 필터 → 허브 제외 확인, 초기화
    page.click('button[data-aspect="9:16"]')
    page.wait_for_timeout(350)
    d["aspect_916_cards"] = cards(page)
    d["aspect_916_has_hub"] = page.eval_on_selector_all(f'#grid article.tpl[data-id="{HUB2}"]', "els => els.length")
    page.click('#resetFilters')
    page.wait_for_timeout(350)

    # 검색: 허브 둘 다 '허브'로 걸리고 1·2번 순서 유지
    page.fill("#searchInput", "허브")
    page.wait_for_timeout(400)
    d["search_hub_ids"] = page.eval_on_selector_all("#grid article.tpl", "els => els.map(e => e.getAttribute('data-id'))")
    page.fill("#searchInput", "rasooliarts")
    page.wait_for_timeout(400)
    d["search_rasooliarts"] = page.eval_on_selector_all("#grid article.tpl", "els => els.map(e => e.getAttribute('data-id'))")
    page.fill("#searchInput", "")
    page.wait_for_timeout(350)

    # 저장함만 보기 (허브 2 담기)
    page.click(f'#grid article.tpl[data-id="{HUB2}"] [data-fav]')
    page.wait_for_timeout(250)
    page.click('.filter-row-top .switch-label')
    page.wait_for_timeout(350)
    d["favOnly_ids"] = page.eval_on_selector_all("#grid article.tpl", "els => els.map(e => e.getAttribute('data-id'))")
    page.click('.filter-row-top .switch-label')
    page.wait_for_timeout(300)
    page.click(f'#grid article.tpl[data-id="{HUB2}"] [data-fav]')
    page.wait_for_timeout(200)

    # 다크 모드
    page.click("#themeToggle")
    page.wait_for_timeout(300)
    d["theme"] = page.get_attribute("html", "data-theme")
    page.evaluate("() => document.getElementById('catalog').scrollIntoView()")
    page.wait_for_timeout(200)
    page.screenshot(path=f"{OUT}/{TAG}_PC1280_05_dark.png")
    page.click("#themeToggle")
    page.wait_for_timeout(250)

    scroll_all(page)
    page.wait_for_timeout(700)
    d["images"] = img_stats(page)
    d["thumbs"] = page.evaluate("""() => {
        const srcs = [...document.querySelectorAll('#grid .tpl-thumb img')].map(i => i.getAttribute('src'));
        return { count: srcs.length, unique: new Set(srcs).size };
    }""")
    d["overflowAfterScroll"] = overflow(page)
    page.evaluate("window.scrollTo(0,0)")
    page.wait_for_timeout(200)
    page.screenshot(path=f"{OUT}/{TAG}_PC1280_06_full.png", full_page=True)
    ctx.close()

    # ---------------- MOBILE 390×844 ----------------
    mctx = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True,
                               device_scale_factor=2)
    mp = mctx.new_page()
    m = report["mobile"]
    attach(mp, m)
    mp.goto(URL, wait_until="load")
    mp.wait_for_selector("#grid article.tpl")
    mp.wait_for_timeout(900)
    m["cards"] = cards(mp)
    m["statTotal"] = mp.inner_text("#statTotal")
    m["heroCount"] = mp.inner_text("#heroCount")
    m["overflow"] = overflow(mp)
    m["gridCols"] = mp.evaluate("() => getComputedStyle(document.getElementById('grid')).gridTemplateColumns.split(' ').length")
    m["firstIds"] = ids(mp)
    m["hub2_card"] = card_probe(mp, HUB2)
    mp.screenshot(path=f"{OUT}/{TAG}_MOBILE390_01_top.png")
    mp.evaluate("() => document.getElementById('catalog').scrollIntoView()")
    mp.wait_for_timeout(250)
    mp.screenshot(path=f"{OUT}/{TAG}_MOBILE390_02_grid_top.png")

    scroll_all(mp)
    mp.wait_for_timeout(800)
    m["images"] = img_stats(mp)
    m["overflowAfterScroll"] = overflow(mp)
    mp.evaluate("window.scrollTo(0,0)")
    mp.wait_for_timeout(200)

    mp.tap(f'#grid article.tpl[data-id="{HUB2}"] .tpl-open')
    mp.wait_for_timeout(500)
    m["hub2_detail"] = detail_probe(mp)
    m["overflowWithDetail"] = overflow(mp)
    m["detailModalBody"] = mp.evaluate("""() => {
        const b = document.querySelector('#detailModal .modal-body');
        return { sw: b.scrollWidth, cw: b.clientWidth };
    }""")
    mp.screenshot(path=f"{OUT}/{TAG}_MOBILE390_03_detail.png")
    mp.tap("[data-close-detail]")
    mp.wait_for_timeout(300)
    mctx.close()
    browser.close()

json.dump(report, open(f"{OUT}/report_61_{TAG.lower()}.json", "w"), ensure_ascii=False, indent=1)
print(json.dumps(report, ensure_ascii=False, indent=1))
