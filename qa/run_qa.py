import json, os, sys, re
from playwright.sync_api import sync_playwright

BASE = "file:///workspace/downloads/video-template-studio/index.html"
OUT = "/workspace/downloads/video-template-studio/qa"
os.makedirs(OUT, exist_ok=True)

report = {"desktop": {}, "mobile": {}, "errors": []}

def attach(page, bucket):
    page.on("console", lambda m: bucket.setdefault("console", []).append({"type": m.type, "text": m.text}) if m.type in ("error", "warning") else None)
    page.on("pageerror", lambda e: bucket.setdefault("pageerrors", []).append(str(e)))

def count_cards(page):
    return page.eval_on_selector_all("#grid article.tpl", "els => els.length")

def no_overflow(page):
    return page.evaluate("() => ({sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth})")

with sync_playwright() as p:
    browser = p.chromium.launch()
    # ---------------- DESKTOP ----------------
    ctx = browser.new_context(viewport={"width": 1280, "height": 800}, accept_downloads=True)
    page = ctx.new_page()
    d = report["desktop"]
    attach(page, d)
    page.goto(BASE)
    page.wait_for_selector("#grid article.tpl")
    page.wait_for_timeout(700)

    d["initialCards"] = count_cards(page)
    d["resultCount"] = page.inner_text("#resultCount")
    d["heroStats"] = page.inner_text(".hero-chips")
    d["overflow"] = no_overflow(page)
    page.screenshot(path=f"{OUT}/PC1280_01_hero.png")
    page.evaluate("() => new Promise(r => { let y=0; const step=()=>{ y+=600; window.scrollTo(0,y); if (y < document.body.scrollHeight) setTimeout(step, 60); else setTimeout(r, 500); }; step(); })")
    page.wait_for_timeout(700)
    d["images"] = page.evaluate("() => { const im=[...document.images]; return {total: im.length, loaded: im.filter(i=>i.complete && i.naturalWidth>0).length}; }")
    page.screenshot(path=f"{OUT}/PC1280_02_full.png", full_page=True)
    page.evaluate("window.scrollTo(0,0)")
    page.wait_for_timeout(300)

    # filters
    page.click('button[data-purpose="celebration"]')
    page.wait_for_timeout(250)
    d["filter_celebration"] = count_cards(page)
    page.click('button[data-purpose="all"]')

    page.click('button[data-tool="capcut"]')
    page.wait_for_timeout(200)
    d["filter_capcut"] = count_cards(page)
    page.click('button[data-tool="all"]')

    page.click('button[data-clip="many"]')
    page.wait_for_timeout(200)
    d["filter_many"] = count_cards(page)
    page.click('button[data-clip="all"]')
    page.wait_for_timeout(150)

    # search
    page.fill("#searchInput", "vlog")
    page.wait_for_timeout(400)
    d["search_vlog"] = count_cards(page)
    page.fill("#searchInput", "")
    page.wait_for_timeout(400)

    # empty state
    page.fill("#searchInput", "zzzz")
    page.wait_for_timeout(400)
    d["emptyVisible"] = page.is_visible("#emptyState")
    page.fill("#searchInput", "")
    page.wait_for_timeout(400)

    # detail modal
    page.click("#grid article.tpl:first-child .tpl-open")
    page.wait_for_timeout(350)
    d["detailOpen"] = page.is_visible("#detailModal")
    d["detailTitle"] = page.inner_text("#detailTitle")
    d["detailFacts"] = page.inner_text("#detailModal .facts").replace("\n", " | ")
    d["detailHasTips"] = page.is_visible("#detailModal .tips")
    d["detailHasDmCopy"] = page.is_visible('#detailModal [data-copy-dm]')
    page.screenshot(path=f"{OUT}/PC1280_03_detail.png")
    page.click("[data-close-detail]")
    page.wait_for_timeout(250)
    d["detailClosed"] = not page.is_visible("#detailModal")

    # favorite
    page.click("#grid article.tpl:nth-child(2) .fav-btn")
    page.wait_for_timeout(200)
    d["savedCount"] = page.inner_text("#savedCount")
    page.click("#favToggle + .switch-track")
    page.wait_for_timeout(250)
    d["favOnlyCards"] = count_cards(page)
    page.click("#favToggle + .switch-track")
    page.wait_for_timeout(200)

    # scroll reset on filter change
    page.evaluate("window.scrollTo(0, 1600)")
    page.wait_for_timeout(150)
    before = page.evaluate("window.scrollY")
    page.select_option("#sortSelect", "clips-desc")
    page.wait_for_timeout(350)
    after = page.evaluate("window.scrollY")
    cat_top = page.evaluate("() => { const c=document.getElementById('catalog'); const h=document.querySelector('.topbar').offsetHeight; return Math.round(c.getBoundingClientRect().top + window.pageYOffset - h - 12); }")
    d["scrollBefore"] = before
    d["scrollAfter"] = after
    d["catalogTop"] = cat_top
    d["scrollResetOk"] = before > 800 and abs(after - cat_top) <= 3
    page.select_option("#sortSelect", "verified")

    # add template
    page.click("#mine [data-open-form]")
    page.wait_for_timeout(300)
    d["formOpen"] = page.is_visible("#formModal")
    page.fill("#f-title", "겨울 산책 감성 템플릿")
    page.fill("#f-creator", "kusari_test")
    page.select_option("#f-tool", "vllo")
    page.check('#f-purposes input[value="daily"]')
    page.fill("#f-clips", "9")
    page.fill("#f-duration", "18")
    page.fill("#f-aspect", "9:16")
    page.fill("#f-dm", "TEMPLATE")
    page.fill("#f-source", "https://www.instagram.com/reel/TESTONLY123/")
    page.fill("#f-thumb", "assets/thumbs/mini-vlog.jpg")
    page.fill("#f-summary", "QA 검증용으로 추가한 템플릿입니다.")
    page.fill("#f-tips", "첫 줄 팁\n둘째 줄 팁")
    page.screenshot(path=f"{OUT}/PC1280_04_form.png")
    page.click("#saveBtn")
    page.wait_for_timeout(400)
    d["formClosedAfterSave"] = not page.is_visible("#formModal")
    d["formError"] = page.inner_text("#formError") if page.is_visible("#formError") else None
    d["afterAddCards"] = count_cards(page)
    d["mineStatus"] = page.inner_text("#mineStatus")
    d["mineRows"] = page.eval_on_selector_all("#mineList .mine-row", "e=>e.length")
    d["vlloFilter"] = None
    page.click('button[data-tool="vllo"]')
    page.wait_for_timeout(250)
    d["vlloFilter"] = count_cards(page)
    page.click('button[data-tool="all"]')
    page.wait_for_timeout(150)

    # edit my template
    page.click("#mineList .mine-row [data-edit]")
    page.wait_for_timeout(300)
    page.fill("#f-title", "겨울 산책 감성 템플릿 (수정)")
    page.click("#saveBtn")
    page.wait_for_timeout(350)
    d["editedTitle"] = page.eval_on_selector_all("#mineList .mine-info h3", "e=>e.map(x=>x.textContent)")

    # export
    with page.expect_download() as dl:
        page.click("#exportBtn")
    download = dl.value
    export_path = os.path.join(OUT, "export-test.json")
    download.save_as(export_path)
    with open(export_path, encoding="utf-8") as f:
        exported = json.load(f)
    d["exportFile"] = os.path.basename(export_path)
    d["exportKeys"] = sorted(exported.keys())
    d["exportTemplates"] = len(exported.get("templates", []))

    # delete with 2-step confirm
    page.click("#mineList .mine-row [data-edit]")
    page.wait_for_timeout(300)
    page.click("#deleteBtn")
    page.wait_for_timeout(200)
    d["confirmVisible"] = page.is_visible("#confirmBox")
    d["cardsBeforeConfirm"] = count_cards(page)
    page.click("#confirmYes")
    page.wait_for_timeout(400)
    d["afterDeleteCards"] = count_cards(page)
    d["mineRowsAfterDelete"] = page.eval_on_selector_all("#mineList .mine-row", "e=>e.length")

    # import back
    page.set_input_files("#importInput", export_path)
    page.wait_for_timeout(600)
    d["afterImportCards"] = count_cards(page)
    d["afterImportMine"] = page.eval_on_selector_all("#mineList .mine-row", "e=>e.length")

    # dark mode
    page.click("#themeToggle")
    page.wait_for_timeout(300)
    d["theme"] = page.get_attribute("html", "data-theme")
    page.screenshot(path=f"{OUT}/PC1280_05_dark.png")
    page.click("#themeToggle")
    page.wait_for_timeout(200)

    # clean my template again for a clean deliverable state screenshot
    page.click("#mineList .mine-row [data-edit]")
    page.wait_for_timeout(300)
    page.click("#deleteBtn")
    page.wait_for_timeout(150)
    page.click("#confirmYes")
    page.wait_for_timeout(300)
    d["cleanCards"] = count_cards(page)
    d["finalMine"] = page.eval_on_selector_all("#mineList .mine-row", "e=>e.length")
    d["localStorageKeys"] = page.evaluate("() => Object.keys(localStorage)")
    ctx.close()

    # ---------------- MOBILE ----------------
    mctx = browser.new_context(viewport={"width": 390, "height": 844}, accept_downloads=True, is_mobile=True, has_touch=True, device_scale_factor=2)
    mpage = mctx.new_page()
    m = report["mobile"]
    attach(mpage, m)
    mpage.goto(BASE)
    mpage.wait_for_selector("#grid article.tpl")
    mpage.wait_for_timeout(800)
    m["cards"] = count_cards(mpage)
    m["overflow"] = no_overflow(mpage)
    m["gridCols"] = mpage.evaluate("() => getComputedStyle(document.getElementById('grid')).gridTemplateColumns.split(' ').length")
    mpage.screenshot(path=f"{OUT}/MOBILE390_01_top.png")
    mpage.evaluate("() => new Promise(r => { let y=0; const step=()=>{ y+=600; window.scrollTo(0,y); if (y < document.body.scrollHeight) setTimeout(step, 60); else setTimeout(r, 500); }; step(); })")
    mpage.wait_for_timeout(800)
    m["images"] = mpage.evaluate("() => { const im=[...document.images]; return {total: im.length, loaded: im.filter(i=>i.complete && i.naturalWidth>0).length}; }")
    mpage.screenshot(path=f"{OUT}/MOBILE390_02_full.png", full_page=True)
    mpage.evaluate("window.scrollTo(0,0)")
    mpage.wait_for_timeout(300)

    mpage.evaluate("() => document.getElementById('catalog').scrollIntoView()")
    mpage.wait_for_timeout(300)
    mpage.screenshot(path=f"{OUT}/MOBILE390_03_filters.png")

    mpage.click('button[data-purpose="celebration"]')
    mpage.wait_for_timeout(250)
    m["filter_celebration"] = count_cards(mpage)
    mpage.click('button[data-purpose="all"]')
    mpage.wait_for_timeout(200)

    mpage.click("#grid article.tpl:first-child .tpl-open")
    mpage.wait_for_timeout(400)
    m["detailOpen"] = mpage.is_visible("#detailModal")
    box = mpage.evaluate("() => { const r=document.getElementById('detailModal').getBoundingClientRect(); return {l:Math.round(r.left), r:Math.round(r.right), w:Math.round(r.width), h:Math.round(r.height)}; }")
    m["detailBox"] = box
    mpage.screenshot(path=f"{OUT}/MOBILE390_04_detail.png")
    mpage.click("[data-close-detail]")
    mpage.wait_for_timeout(250)

    mpage.click("#mine [data-open-form]")
    mpage.wait_for_timeout(350)
    m["formOpen"] = mpage.is_visible("#formModal")
    mpage.screenshot(path=f"{OUT}/MOBILE390_05_form.png")
    mpage.click("[data-close-form]")
    mpage.wait_for_timeout(250)
    m["overflowAfter"] = no_overflow(mpage)
    mctx.close()
    browser.close()

# summarize errors
for k in ("desktop", "mobile"):
    b = report[k]
    report["errors"] += [{"where": k, "type": "console", **c} for c in b.get("console", [])]
    report["errors"] += [{"where": k, "type": "pageerror", "text": e} for e in b.get("pageerrors", [])]

open(os.path.join(OUT, "report.json"), "w", encoding="utf-8").write(json.dumps(report, ensure_ascii=False, indent=1))
print(json.dumps(report, ensure_ascii=False, indent=1))
