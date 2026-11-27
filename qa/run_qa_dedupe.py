#!/usr/bin/env python3
"""이름 중복 7건 정리 검증 — PC 1280×800 / 모바일 390×844 실측.

실행 (이 환경은 Chromium 시스템 라이브러리가 없어 로컬에 받아 둔 libs를 씁니다):
    LD_LIBRARY_PATH=/workspace/.chromelibs:/workspace/.libs7 python3 qa/run_qa_dedupe.py [URL]
URL 을 주지 않으면 file:// 로컬 index.html, 주면 그 주소(라이브)를 엽니다.
"""
import json, os, sys, collections

from playwright.sync_api import sync_playwright

URL = sys.argv[1] if len(sys.argv) > 1 else "file:///workspace/downloads/video-template-studio/index.html"
TAG = "LIVE" if URL.startswith("http") else "LOCAL"
OUT = "/workspace/downloads/video-template-studio/qa"
os.makedirs(OUT, exist_ok=True)

REMOVED = ["srm-happy-birthday-baby", "srm-cinema-vlog", "srm-daily-vlog",
           "srm-birthday-cinematic", "srm-wedding-teaser", "srm-2026-recap",
           "srm-thank-you-2026"]

report = {"url": URL, "desktop": {}, "mobile": {}, "duplicates": {}, "errors": []}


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


def title_map(page):
    """카드의 제목·크리에이터·원문 호스트를 모아 중복 이름을 점검합니다."""
    return page.evaluate("""async () => {
        const rs = await fetch('data/templates.js').then(r => r.text()).catch(() => '');
        return { ok: rs.length > 0 };
    }""")


def duplicates_from_data(page):
    return page.evaluate("""() => {
        const list = (window.VTS_SEED && window.VTS_SEED.templates) || [];
        const byTitle = {};
        list.forEach(t => { (byTitle[t.title] = byTitle[t.title] || []).push({
            id: t.id, source: /instagram\\.com/.test(t.sourceUrl || '') ? 'instagram' : 'capcut',
            aspect: t.aspect, clips: t.clipCount }); });
        const sameName = Object.entries(byTitle).filter(([, v]) => v.length > 1)
            .map(([title, v]) => ({ title, items: v }));
        // 인스타 릴스 항목과 CapCut 항목이 같은 이름으로 겹치는 경우
        const cross = sameName.filter(({ items }) =>
            items.some(i => i.source === 'instagram') && items.some(i => i.source === 'capcut'));
        const srm = list.filter(t => t.creator && t.creator.handle === '@srm.template');
        const srmByTitle = {};
        srm.forEach(t => { srmByTitle[t.title] = (srmByTitle[t.title] || 0) + 1; });
        return {
            total: list.length,
            sameName,
            crossInstagramCapcut: cross,
            srmTotal: srm.length,
            srmCrossInstagramCapcut: cross.filter(c => c.items.some(i => i.id.startsWith('srm-'))).map(c => c.title),
            srmSameName: Object.entries(srmByTitle).filter(([, n]) => n > 1).map(([t, n]) => t + '×' + n),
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
    page.wait_for_timeout(800)

    d["cards"] = cards(page)
    d["statTotal"] = page.inner_text("#statTotal")
    d["heroCount"] = page.inner_text("#heroCount")
    d["resultCount"] = page.inner_text("#resultCount")
    d["creators"] = page.inner_text("#statCreators")
    d["tools"] = page.inner_text("#statTools")
    d["overflow"] = overflow(page)
    d["aspectChips"] = page.eval_on_selector_all("#aspectChips .chip", "els => els.map(e => e.textContent.trim())")
    d["creatorOptions"] = page.eval_on_selector_all("#creatorSelect option", "els => els.map(e => e.textContent.trim())")
    d["metaDescription"] = page.get_attribute('meta[name="description"]', "content")
    d["removedCardsPresent"] = page.evaluate(
        "(ids) => ids.filter(id => document.querySelector('#grid article.tpl[data-id=\"' + id + '\"]'))",
        REMOVED)
    d["duplicates"] = duplicates_from_data(page)
    page.screenshot(path=f"{OUT}/{TAG}_PC1280_01_hero.png")

    # aspect filter counts
    page.evaluate("() => document.getElementById('catalog').scrollIntoView()")
    page.wait_for_timeout(200)
    for asp, key in (("9:16", "aspect_9_16"), ("16:9", "aspect_16_9"), ("1:1", "aspect_1_1")):
        page.click(f'button[data-aspect="{asp}"]')
        page.wait_for_timeout(300)
        d[key] = cards(page)
        d[key + "_badges"] = page.eval_on_selector_all(
            "#grid .badge-aspect", "els => [...new Set(els.map(e => e.textContent))]")
    page.click('button[data-aspect="all"]')
    page.wait_for_timeout(250)

    # @srm.template 필터
    page.select_option("#creatorSelect", "@srm.template")
    page.wait_for_timeout(350)
    d["creator_srm"] = cards(page)
    d["srm_titles"] = page.eval_on_selector_all("#grid article.tpl .tpl-title", "els => els.map(e => e.textContent.trim())")
    page.screenshot(path=f"{OUT}/{TAG}_PC1280_02_srm.png")

    # 상세 모달 — 구 항목 안내 문구가 사라졌는지 (srmc-02 HAPPY BIRTHDAY BABY)
    page.click('#grid article.tpl[data-id="srmc-02"] .tpl-open')
    page.wait_for_timeout(400)
    d["detailTitle"] = page.inner_text("#detailTitle")
    d["detailFacts"] = page.inner_text("#detailModal .facts").replace("\n", " | ")
    d["detailNoteVisible"] = page.is_visible("#detailModal .detail-note")
    d["detailBodyText"] = page.inner_text("#detailModal").replace("\n", " | ")
    page.screenshot(path=f"{OUT}/{TAG}_PC1280_03_srmc02_detail.png")
    page.click("[data-close-detail]")
    page.wait_for_timeout(250)
    page.select_option("#creatorSelect", "")
    page.wait_for_timeout(300)

    # 검색으로 사라진 이름이 남지 않았는지
    for q, key in (("birthday", "search_birthday"), ("Wedding", "search_wedding"), ("Mini", "search_mini")):
        page.fill("#searchInput", q)
        page.wait_for_timeout(300)
        d[key] = page.eval_on_selector_all("#grid article.tpl .tpl-title", "els => els.map(e => e.textContent.trim())")
    page.fill("#searchInput", "")
    page.wait_for_timeout(300)

    # 이미지 전수 로드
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
    m["overflow"] = overflow(mp)
    m["gridCols"] = mp.evaluate("() => getComputedStyle(document.getElementById('grid')).gridTemplateColumns.split(' ').length")
    mp.screenshot(path=f"{OUT}/{TAG}_MOBILE390_01_top.png")

    scroll_all(mp)
    mp.wait_for_timeout(800)
    m["images"] = img_stats(mp)
    m["overflowAfterScroll"] = overflow(mp)
    mp.evaluate("window.scrollTo(0,0)")
    mp.wait_for_timeout(200)

    mp.evaluate("() => document.getElementById('catalog').scrollIntoView()")
    mp.wait_for_timeout(250)
    mp.tap('button[data-aspect="16:9"]')
    mp.wait_for_timeout(350)
    m["aspect_16_9"] = cards(mp)
    m["overflowWithFilter"] = overflow(mp)
    mp.screenshot(path=f"{OUT}/{TAG}_MOBILE390_02_aspect.png")
    mp.tap('button[data-aspect="all"]')
    mp.wait_for_timeout(250)

    mp.tap('#grid article.tpl[data-id="srmc-01"] .tpl-open')
    mp.wait_for_timeout(450)
    m["detailOpen"] = mp.is_visible("#detailModal")
    m["detailTitle"] = mp.inner_text("#detailTitle")
    m["detailNoteVisible"] = mp.is_visible("#detailModal .detail-note")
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

report["duplicates"] = report["desktop"]["duplicates"]
print(json.dumps(report, ensure_ascii=False, indent=1))
