#!/usr/bin/env python3
"""60건(공식 CapCut 탐색기 맨 앞) + 필터 UI 정리 검증 — PC 1280×800 / 모바일 390×844 실측.

실행:
    LD_LIBRARY_PATH=/workspace/.tmp/chromelibs/libs/usr/lib/x86_64-linux-gnu python3 qa/run_qa_60.py [URL]
URL 을 주지 않으면 file:// 로컬 index.html, 주면 그 주소(라이브)를 엽니다.
"""
import json, os, sys

from playwright.sync_api import sync_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else "file:///workspace/downloads/video-template-studio/index.html"
TAG = "LIVE" if URL.startswith("http") else "LOCAL"
OUT = "/workspace/downloads/video-template-studio/qa"
os.makedirs(OUT, exist_ok=True)

HUB_ID = "official-capcut-explorer"
HUB_URL = "https://www.capcut.com/template-explorer?enter_from=page_header&from_page=work_space"

report = {"url": URL, "desktop": {}, "mobile": {}, "errors": []}


def attach(page, bucket):
    page.on("console", lambda m: bucket.setdefault("console", []).append({"type": m.type, "text": m.text})
            if m.type == "error" else None)
    page.on("pageerror", lambda e: bucket.setdefault("pageerrors", []).append(str(e)))


def cards(page):
    return page.eval_on_selector_all("#grid article.tpl", "els => els.length")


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


def ui_probe(page):
    return page.evaluate("""() => {
        const q = s => document.querySelector(s);
        const labels = [...document.querySelectorAll('.controls .filter-label')].map(e => e.textContent.trim());
        const box = el => { if (!el) return null; const b = el.getBoundingClientRect(); return {x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height)}; };
        const first = q('#grid article.tpl');
        return {
            toolChips: !!q('#toolChips'),
            creatorSelect: !!q('#creatorSelect'),
            sortSelect: !!q('#sortSelect'),
            statTools: !!q('#statTools'),
            filterLabels: labels,
            controlsBox: box(q('.controls')),
            topRowBox: box(q('.filter-row-top')),
            favToggleBox: box(q('.filter-row-top .switch')),
            resetBtnBox: box(q('#resetFilters')),
            purposeRowBox: box(q('#purposeTabs')),
            firstCardId: first && first.getAttribute('data-id'),
            firstCardTitle: first && first.querySelector('.tpl-title').textContent.trim(),
            firstCardPills: first ? [...first.querySelectorAll('.thumb-meta .pill')].map(e => e.textContent.trim()) : [],
            firstCardBadges: first ? [...first.querySelectorAll('.badge-tool, .badge-official')].map(e => e.textContent.trim()) : [],
            firstCardTags: first ? [...first.querySelectorAll('.tpl-tags .tag')].map(e => e.textContent.trim()) : [],
            firstHubClass: first ? first.className : null,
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
    d["heroChips"] = page.eval_on_selector_all(".hero-chips li span", "els => els.map(e => e.textContent.trim())")
    d["heroLead"] = page.inner_text(".hero .lead").replace("\n", " ")
    d["overflow"] = overflow(page)
    d["purposeChips"] = page.eval_on_selector_all("#purposeTabs .chip", "els => els.map(e => e.textContent.trim().replace(/\\s+/g,' '))")
    d["aspectChips"] = page.eval_on_selector_all("#aspectChips .chip", "els => els.map(e => e.textContent.trim().replace(/\\s+/g,' '))")
    d["clipChips"] = page.eval_on_selector_all("#clipChips .chip", "els => els.map(e => e.textContent.trim().replace(/\\s+/g,' '))")
    d["metaDescription"] = page.get_attribute('meta[name="description"]', "content")
    d["ui"] = ui_probe(page)
    page.screenshot(path=f"{OUT}/{TAG}_PC1280_01_hero.png")

    # 허브 카드 상세 모달
    page.click(f'#grid article.tpl[data-id="{HUB_ID}"] .tpl-open')
    page.wait_for_timeout(450)
    d["hub_detail"] = {
        "title": page.inner_text("#detailTitle"),
        "kicker": page.inner_text("#detailModal .detail-heading .kicker"),
        "facts": page.inner_text("#detailModal .facts").replace("\n", " | "),
        "note": page.inner_text("#detailModal .detail-note") if page.is_visible("#detailModal .detail-note") else None,
        "primaryHref": page.get_attribute("#detailModal .detail-actions a.btn-ink", "href"),
        "primaryText": page.inner_text("#detailModal .detail-actions a.btn-ink"),
        "sourceText": page.inner_text("#detailModal .detail-source"),
        "overflow": overflow(page),
    }
    page.screenshot(path=f"{OUT}/{TAG}_PC1280_02_hub_detail.png")
    page.click("[data-close-detail]")
    page.wait_for_timeout(250)

    # 필터 동작: 용도 → 60건 복귀, 허브는 맨 앞 고정
    page.evaluate("() => document.getElementById('catalog').scrollIntoView()")
    page.wait_for_timeout(200)
    page.click('button[data-purpose="celebration"]')
    page.wait_for_timeout(350)
    d["purpose_celebration"] = cards(page)
    d["purpose_celebration_ids"] = page.eval_on_selector_all("#grid article.tpl", "els => els.map(e => e.getAttribute('data-id'))")
    page.click('#resetFilters')
    page.wait_for_timeout(400)
    d["afterReset_cards"] = cards(page)
    d["afterReset_firstId"] = page.eval_on_selector("#grid article.tpl", "e => e.getAttribute('data-id')")

    # 저장함만 보기 토글 (허브 카드 담기)
    page.click(f'#grid article.tpl[data-id="{HUB_ID}"] [data-fav]')
    page.wait_for_timeout(250)
    page.click('.filter-row-top .switch-label')
    page.wait_for_timeout(350)
    d["favToggleChecked"] = page.is_checked("#favToggle")
    d["favOnly_cards"] = cards(page)
    page.click('.filter-row-top .switch-label')
    page.wait_for_timeout(300)
    d["favToggleUnchecked"] = page.is_checked("#favToggle")
    page.click(f'#grid article.tpl[data-id="{HUB_ID}"] [data-fav]')
    page.wait_for_timeout(200)

    # 검색
    page.fill("#searchInput", "공식")
    page.wait_for_timeout(350)
    d["search_official"] = page.eval_on_selector_all("#grid article.tpl", "els => els.map(e => e.getAttribute('data-id'))")
    page.fill("#searchInput", "")
    page.wait_for_timeout(300)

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
    m["overflow"] = overflow(mp)
    m["gridCols"] = mp.evaluate("() => getComputedStyle(document.getElementById('grid')).gridTemplateColumns.split(' ').length")
    m["ui"] = ui_probe(mp)
    mp.evaluate("() => document.getElementById('catalog').scrollIntoView()")
    mp.wait_for_timeout(250)
    m["ui_catalog"] = ui_probe(mp)
    mp.screenshot(path=f"{OUT}/{TAG}_MOBILE390_01_top.png")
    mp.screenshot(path=f"{OUT}/{TAG}_MOBILE390_02_filters.png", clip={"x": 0, "y": 0, "width": 390, "height": 700})

    scroll_all(mp)
    mp.wait_for_timeout(800)
    m["images"] = img_stats(mp)
    m["overflowAfterScroll"] = overflow(mp)
    mp.evaluate("window.scrollTo(0,0)")
    mp.wait_for_timeout(200)

    mp.tap(f'#grid article.tpl[data-id="{HUB_ID}"] .tpl-open')
    mp.wait_for_timeout(500)
    m["hub_detail_title"] = mp.inner_text("#detailTitle")
    m["hub_detail_primaryText"] = mp.inner_text("#detailModal .detail-actions a.btn-ink")
    m["overflowWithDetail"] = overflow(mp)
    m["detailModalOverflow"] = mp.evaluate("""() => {
        const b = document.querySelector('#detailModal .modal-body');
        return { sw: b.scrollWidth, cw: b.clientWidth };
    }""")
    mp.screenshot(path=f"{OUT}/{TAG}_MOBILE390_03_detail.png")
    mp.tap("[data-close-detail]")
    mp.wait_for_timeout(300)
    mctx.close()
    browser.close()

print(json.dumps(report, ensure_ascii=False, indent=1))
