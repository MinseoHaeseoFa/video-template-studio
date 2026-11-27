/* ============================================================
   Video Template Studio · app.js
   - 시드 데이터 + 내 템플릿(localStorage) 병합
   - 필터/검색/정렬/저장함, 상세 모달, 추가·수정·삭제, JSON 백업
   ============================================================ */
(function () {
  "use strict";

  /* ---------------- constants ---------------- */
  var SEED = (window.VTS_SEED && window.VTS_SEED.templates) ? window.VTS_SEED.templates : [];

  var PURPOSES = [
    { key: "all", label: "전체" },
    { key: "travel", label: "여행/브이로그" },
    { key: "celebration", label: "생일/기념일" },
    { key: "cinematic", label: "시네마틱" },
    { key: "daily", label: "일상/감성" },
    { key: "transition", label: "릴스/쇼츠 전환" }
  ];
  var TOOLS = [
    { key: "all", label: "전체" },
    { key: "capcut", label: "CapCut" },
    { key: "reels", label: "Instagram Edits/Reels" },
    { key: "vllo", label: "VLLO" },
    { key: "other", label: "기타" }
  ];
  var ASPECT_ORDER = ["9:16", "16:9", "1:1"];
  var ASPECT_LABEL = { "9:16": "세로 9:16", "16:9": "가로 16:9", "1:1": "정방형 1:1" };
  var CLIP_BUCKETS = [
    { key: "all", label: "전체", min: 0, max: Infinity },
    { key: "small", label: "소량 (1~5컷)", min: 1, max: 5 },
    { key: "mid", label: "중량 (6~12컷)", min: 6, max: 12 },
    { key: "many", label: "다량 (13컷+)", min: 13, max: Infinity }
  ];

  var LS = {
    mine: "vts.mine.v1",
    favs: "vts.favs.v1",
    overrides: "vts.overrides.v1",
    hidden: "vts.hidden.v1",
    theme: "vts.theme.v1"
  };

  /* ---------------- storage ---------------- */
  function load(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      var val = JSON.parse(raw);
      return val === null || val === undefined ? fallback : val;
    } catch (err) { return fallback; }
  }
  function save(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (err) { /* 저장 불가(사생활 모드 등) */ }
  }

  var state = {
    purposes: "all",
    tool: "all",
    aspect: "all",
    clip: "all",
    creator: "",
    query: "",
    favOnly: false,
    sort: "verified"
  };

  var mine = load(LS.mine, []);
  var favs = load(LS.favs, []);
  var overrides = load(LS.overrides, {});
  var hidden = load(LS.hidden, []);
  if (!Array.isArray(mine)) mine = [];
  if (!Array.isArray(favs)) favs = [];
  if (!Array.isArray(hidden)) hidden = [];
  if (!overrides || typeof overrides !== "object") overrides = {};

  /* ---------------- helpers ---------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function esc(v) {
    if (v === null || v === undefined) return "";
    return String(v)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function safeUrl(u) {
    if (!u) return "";
    var s = String(u).trim();
    if (/^https?:\/\//i.test(s)) return s;
    if (/^assets\//.test(s)) return s;
    return "";
  }
  function num(v) {
    if (v === null || v === undefined || v === "") return null;
    var n = Number(v);
    return isFinite(n) ? n : null;
  }
  function fmtDuration(sec) {
    if (sec === null || sec === undefined) return null;
    var s = Math.round(Number(sec));
    if (!isFinite(s)) return null;
    var m = Math.floor(s / 60);
    var r = s % 60;
    return m > 0 ? m + ":" + (r < 10 ? "0" + r : r) : s + "초";
  }
  function purposeLabel(key) {
    var found = null;
    PURPOSES.forEach(function (p) { if (p.key === key) found = p.label; });
    return found || key;
  }
  function toolLabel(key) {
    var found = "기타";
    TOOLS.forEach(function (t) { if (t.key === key) found = t.label; });
    return found;
  }
  function clipBucketKey(count) {
    if (count === null || count === undefined) return null;
    if (count <= 5) return "small";
    if (count <= 12) return "mid";
    return "many";
  }
  function today() {
    var d = new Date();
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + "-" + (m < 10 ? "0" + m : m) + "-" + (day < 10 ? "0" + day : day);
  }
  function uid() {
    return "mine-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  var toastTimer = null;
  function toast(msg) {
    var el = $("#toast");
    el.textContent = msg;
    el.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("is-on"); }, 2400);
  }

  function copyText(text) {
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
      document.body.removeChild(ta);
      return ok;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(fallback);
    }
    return Promise.resolve(fallback());
  }

  /* ---------------- catalog merge ---------------- */
  function allTemplates() {
    var out = [];
    SEED.forEach(function (t) {
      if (hidden.indexOf(t.id) !== -1) return;
      var merged = Object.assign({}, t, overrides[t.id] || {});
      merged.origin = merged.origin || "seed";
      out.push(merged);
    });
    mine.forEach(function (t) {
      if (hidden.indexOf(t.id) !== -1) return;
      out.push(t);
    });
    return out;
  }

  function matches(t) {
    if (state.purposes !== "all" && (t.purposes || []).indexOf(state.purposes) === -1) return false;
    if (state.tool !== "all" && t.tool !== state.tool) return false;
    if (state.aspect !== "all" && t.aspect !== state.aspect) return false;
    if (state.clip !== "all") {
      var bucket = clipBucketKey(t.clipCount === null || t.clipCount === undefined ? null : Number(t.clipCount));
      if (bucket !== state.clip) return false;
    }
    if (state.creator && (t.creator && t.creator.handle) !== state.creator) return false;
    if (state.favOnly && favs.indexOf(t.id) === -1) return false;
    if (state.query) {
      var hay = [
        t.title, t.label || "", t.capcutTitle || "", t.aspect || "",
        (t.creator && t.creator.handle) || "", (t.creator && t.creator.name) || "",
        (t.summary || ""), (t.tags || []).join(" "), toolLabel(t.tool),
        (t.purposes || []).map(purposeLabel).join(" ")
      ].join(" ").toLowerCase();
      if (hay.indexOf(state.query) === -1) return false;
    }
    return true;
  }

  function sortList(list) {
    var arr = list.slice();
    var byTitle = function (a, b) { return String(a.title).localeCompare(String(b.title), "ko"); };
    var val = function (v) { return v === null || v === undefined ? null : Number(v); };
    switch (state.sort) {
      case "clips-asc":
        arr.sort(function (a, b) { var x = val(a.clipCount), y = val(b.clipCount);
          if (x === null) return 1; if (y === null) return -1; if (x !== y) return x - y; return byTitle(a, b); });
        break;
      case "clips-desc":
        arr.sort(function (a, b) { var x = val(a.clipCount), y = val(b.clipCount);
          if (x === null) return 1; if (y === null) return -1; if (x !== y) return y - x; return byTitle(a, b); });
        break;
      case "short":
        arr.sort(function (a, b) { var x = val(a.durationSec), y = val(b.durationSec);
          if (x === null) return 1; if (y === null) return -1; if (x !== y) return x - y; return byTitle(a, b); });
        break;
      case "long":
        arr.sort(function (a, b) { var x = val(a.durationSec), y = val(b.durationSec);
          if (x === null) return 1; if (y === null) return -1; if (x !== y) return y - x; return byTitle(a, b); });
        break;
      case "used":
        arr.sort(function (a, b) {
          var x = val(a.usageCount), y = val(b.usageCount);
          if (x === null) return 1; if (y === null) return -1;
          if (x !== y) return y - x; return byTitle(a, b);
        });
        break;
      case "title":
        arr.sort(byTitle);
        break;
      default:
        arr.sort(function (a, b) {
          var da = a.publishedAt || "";
          var db = b.publishedAt || "";
          if (!da && !db) return byTitle(a, b);
          if (!da) return 1;
          if (!db) return -1;
          if (da !== db) return String(db).localeCompare(String(da));
          return byTitle(a, b);
        });
    }
    return arr;
  }

  /* ---------------- rendering: filters ---------------- */
  function chipHtml(key, label, active, count, dataAttr) {
    var attr = dataAttr + '="' + esc(key) + '"';
    var aria = dataAttr === "data-purpose" ? ' role="tab" aria-selected="' + (active ? "true" : "false") + '"' : ' aria-pressed="' + (active ? "true" : "false") + '"';
    var cls = dataAttr === "data-purpose" ? "chip" : "chip" + (active ? " is-on" : "");
    return '<button type="button" class="' + cls + '" ' + attr + aria + '>' +
      esc(label) + ' <small>' + count + "</small></button>";
  }

  function renderFilters() {
    var list = allTemplates();

    $("#purposeTabs").innerHTML = PURPOSES.map(function (p) {
      var n = p.key === "all" ? list.length : list.filter(function (t) { return (t.purposes || []).indexOf(p.key) !== -1; }).length;
      return chipHtml(p.key, p.label, state.purposes === p.key, n, "data-purpose");
    }).join("");

    $("#toolChips").innerHTML = TOOLS.map(function (t) {
      var n = t.key === "all" ? list.length : list.filter(function (x) { return x.tool === t.key; }).length;
      return chipHtml(t.key, t.label, state.tool === t.key, n, "data-tool");
    }).join("");

    var aspects = ASPECT_ORDER.filter(function (a) {
      return list.some(function (t) { return t.aspect === a; });
    });
    $("#aspectChips").innerHTML = [{ key: "all", label: "전체" }].concat(aspects.map(function (a) {
      return { key: a, label: ASPECT_LABEL[a] || a };
    })).map(function (a) {
      var n = a.key === "all" ? list.length : list.filter(function (t) { return t.aspect === a.key; }).length;
      return chipHtml(a.key, a.label, state.aspect === a.key, n, "data-aspect");
    }).join("");

    $("#clipChips").innerHTML = CLIP_BUCKETS.map(function (b) {
      var n = b.key === "all" ? list.length : list.filter(function (t) {
        return clipBucketKey(t.clipCount === null || t.clipCount === undefined ? null : Number(t.clipCount)) === b.key;
      }).length;
      return chipHtml(b.key, b.label, state.clip === b.key, n, "data-clip");
    }).join("");

    var sel = $("#creatorSelect");
    var counts = {};
    list.forEach(function (t) {
      var h = (t.creator && t.creator.handle) || "미기재";
      counts[h] = (counts[h] || 0) + 1;
    });
    var handles = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a] || a.localeCompare(b); });
    sel.innerHTML = '<option value="">전체 (' + list.length + ")</option>" + handles.map(function (h) {
      return '<option value="' + esc(h) + '">' + esc(h) + " (" + counts[h] + ")</option>";
    }).join("");
    sel.value = handles.indexOf(state.creator) !== -1 ? state.creator : "";
    if (!sel.value) state.creator = "";

    $("#favToggle").checked = state.favOnly;
    $("#sortSelect").value = state.sort;
    $("#searchInput").value = state.query;
    $("#searchClear").hidden = !state.query;

    $("#statTotal").textContent = list.length;
    var creators = {};
    var tools = {};
    list.forEach(function (t) { creators[(t.creator && t.creator.handle) || "-"] = 1; tools[t.tool] = 1; });
    $("#statCreators").textContent = Object.keys(creators).length;
    $("#statTools").textContent = Object.keys(tools).length;
    $("#statMine").textContent = mine.length;
    $("#heroCount").textContent = list.length;
    $("#savedCount").textContent = favs.length;
  }

  /* ---------------- rendering: cards ---------------- */
  function previewHtml(t) {
    var label = (t.clipCount ? t.clipCount + " CLIPS" : "NO CLIP INFO") + " · " + (fmtDuration(t.durationSec) || "—");
    return '<div class="preview">' +
      '<span class="preview-line"></span><span class="preview-line"></span><span class="preview-line"></span>' +
      '<span class="preview-line"></span><span class="preview-line"></span>' +
      '<span class="preview-label">CLIP PREVIEW · ' + esc(label) + "</span></div>";
  }

  function thumbHtml(t) {
    var src = safeUrl(t.thumbnail);
    return src
      ? '<img src="' + esc(src) + '" alt="' + esc(t.title) + ' 표지" loading="lazy" decoding="async">'
      : previewHtml(t);
  }

  function cardHtml(t) {
    var isFav = favs.indexOf(t.id) !== -1;
    var clips = (t.clipCount === null || t.clipCount === undefined)
      ? '<span class="pill is-empty">클립 미기재</span>'
      : '<span class="pill">' + esc(t.clipCount) + "컷</span>";
    var dur = fmtDuration(t.durationSec);
    var durHtml = dur ? '<span class="pill">' + esc(dur) + "</span>" : '<span class="pill is-empty">길이 미기재</span>';
    var tags = (t.purposes || []).slice(0, 2).map(function (p) {
      return '<span class="tag">' + esc(purposeLabel(p)) + "</span>";
    }).join("");
    if (t.origin === "user") tags += '<span class="tag mine-badge">내 템플릿</span>';

    return '<article class="tpl" data-id="' + esc(t.id) + '">' +
      '<div class="tpl-thumb">' +
        '<span class="badge-tool">' + esc(toolLabel(t.tool)) + "</span>" +
        (t.aspect ? '<span class="badge-aspect">' + esc(t.aspect) + "</span>" : "") +
        '<button type="button" class="fav-btn" aria-pressed="' + (isFav ? "true" : "false") + '" data-fav="' + esc(t.id) + '" aria-label="' + (isFav ? "저장함에서 빼기" : "저장함에 담기") + '">' + heartSvg(isFav) + "</button>" +
        thumbHtml(t) +
        '<div class="thumb-meta">' + clips + durHtml + "</div>" +
      "</div>" +
      '<div class="tpl-body">' +
        '<button type="button" class="tpl-open" data-open="' + esc(t.id) + '" aria-label="' + esc(t.title) + ' 상세 보기"></button>' +
        '<h3 class="tpl-title">' + esc(t.title) + "</h3>" +
        '<p class="tpl-creator">' + esc((t.creator && t.creator.handle) || "크리에이터 미기재") + "</p>" +
        '<div class="tpl-tags">' + tags + "</div>" +
        '<div class="tpl-foot">' +
          "<span>" + esc(toolLabel(t.tool)) + "</span>" +
          '<span class="tpl-date">' + esc(t.publishedAt ? t.publishedAt + " 게시" : "게시일 미기재") + "</span>" +
        "</div>" +
      "</div></article>";
  }

  function heartSvg(on) {
    return '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 20.3s-7.4-4.6-9.1-9A4.9 4.9 0 0 1 12 6.4a4.9 4.9 0 0 1 9.1 4.9c-1.7 4.4-9.1 9-9.1 9Z" fill="' + (on ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>';
  }

  function renderGrid() {
    var list = sortList(allTemplates().filter(matches));
    var grid = $("#grid");
    grid.innerHTML = list.map(cardHtml).join("");

    var total = allTemplates().length;
    $("#resultCount").innerHTML = (list.length === total)
      ? "수록 <b>" + total + "</b>건"
      : "<b>" + list.length + "</b>건 / 전체 " + total + "건";

    var empty = $("#emptyState");
    empty.hidden = list.length !== 0;
    if (!list.length) {
      var hint = state.favOnly
        ? "저장함이 비어 있습니다. 카드의 하트를 눌러 담아 보세요."
        : "필터를 조금 풀어 보시거나, 찾으시는 템플릿을 직접 추가해 보세요.";
      $("#emptyHint").textContent = hint;
    }
  }

  function renderMine() {
    var list = mine.slice().reverse();
    $("#mineStatus").textContent = list.length
      ? "내 템플릿 " + list.length + "건 · 이 브라우저에만 저장됩니다."
      : "저장된 내 템플릿이 없습니다.";

    $("#mineList").innerHTML = list.map(function (t) {
      var src = safeUrl(t.thumbnail);
      var meta = [
        (t.creator && t.creator.handle) || "크리에이터 미기재",
        toolLabel(t.tool),
        (t.clipCount === null || t.clipCount === undefined) ? "클립 미기재" : t.clipCount + "컷"
      ];
      return '<div class="mine-row" data-id="' + esc(t.id) + '">' +
        '<div class="mine-thumb">' + (src ? '<img src="' + esc(src) + '" alt="" loading="lazy">' : "") + "</div>" +
        '<div class="mine-info"><h3>' + esc(t.title) + "</h3><p>" +
          meta.map(function (m) { return "<span>" + esc(m) + "</span>"; }).join("") +
        "</p></div>" +
        '<div class="mine-row-actions">' +
          '<button type="button" class="btn btn-ghost btn-sm" data-open="' + esc(t.id) + '">보기</button>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-edit="' + esc(t.id) + '">수정</button>' +
        "</div></div>";
    }).join("");
  }

  function renderAll() {
    renderFilters();
    renderGrid();
    renderMine();
  }

  /* ---------------- scroll reset on filter change ---------------- */
  function settleScroll() {
    var head = document.querySelector(".topbar");
    var headH = head ? head.offsetHeight : 62;
    var cat = document.getElementById("catalog");
    if (!cat) return;
    var top = cat.getBoundingClientRect().top + window.pageYOffset - headH - 12;
    if (top < 0) top = 0;
    if (window.pageYOffset > top + 4) {
      var root = document.documentElement;
      var prev = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto";
      window.scrollTo({ top: top, left: 0, behavior: "instant" });
      root.style.scrollBehavior = prev;
    }
  }

  /* ---------------- detail modal ---------------- */
  var lastFocus = null;

  function findTemplate(id) {
    var found = null;
    allTemplates().forEach(function (t) { if (t.id === id) found = t; });
    if (found) return found;
    var raw = null;
    SEED.forEach(function (t) { if (t.id === id) raw = Object.assign({}, t, overrides[t.id] || {}); });
    return raw;
  }

  function factHtml(label, value, emptyText) {
    var has = value !== null && value !== undefined && value !== "";
    return '<div class="fact"><dt>' + esc(label) + "</dt><dd" + (has ? "" : ' class="is-empty"') + ">" +
      esc(has ? value : (emptyText || "미기재")) + "</dd></div>";
  }

  function altTitleHtml(t) {
    if (!t.capcutTitle) return "";
    var base = t.title.indexOf(" · ") !== -1 ? t.title.split(" · ").slice(1).join(" · ") : t.title;
    if (String(t.capcutTitle).toLowerCase() === String(base).toLowerCase()) return "";
    return '<p class="detail-alt">CapCut 페이지 표기 · ' + esc(t.capcutTitle) + "</p>";
  }

  function openDetail(id) {
    var t = findTemplate(id);
    if (!t) return;
    lastFocus = document.activeElement;
    var isFav = favs.indexOf(t.id) !== -1;
    var src = safeUrl(t.sourceUrl);
    var cap = safeUrl(t.capcutUrl);
    var thumb = safeUrl(t.thumbnail);
    var dur = fmtDuration(t.durationSec);

    var facts = [
      factHtml("필요 클립", t.clipCount === null || t.clipCount === undefined ? null : t.clipCount + "컷"),
      factHtml("길이", dur),
      factHtml("화면 비율", t.aspect || null),
      factHtml("편집 툴", toolLabel(t.tool)),
      factHtml("게시일", t.publishedAt || null),
      factHtml("확인일", t.verifiedAt || null)
    ].join("");

    var tips = (t.tips || []).map(function (tip) { return "<li>" + esc(tip) + "</li>"; }).join("");
    var tags = (t.tags || []).map(function (tag) { return '<span class="tag">' + esc(tag) + "</span>"; }).join("");
    var purposes = (t.purposes || []).map(function (p) { return '<span class="tag">' + esc(purposeLabel(p)) + "</span>"; }).join("");

    var actions = "";
    if (src) {
      actions += '<a class="btn btn-ink" href="' + esc(src) + '" target="_blank" rel="noopener noreferrer">' +
        (t.creator && t.creator.platform === "capcut" ? "CapCut 템플릿 페이지 열기" : "원문(인스타 릴스) 열기") + "</a>";
    }
    if (cap && cap !== src) {
      actions += '<a class="btn btn-ghost" href="' + esc(cap) + '" target="_blank" rel="noopener noreferrer">CapCut 템플릿 링크 열기</a>';
    }
    if (t.dmKeyword) {
      actions += '<button type="button" class="btn btn-ghost" data-copy-dm="' + esc(t.dmKeyword) + '">DM 키워드 “' + esc(t.dmKeyword) + '” 복사</button>';
    }
    actions += '<button type="button" class="btn btn-ghost" data-fav="' + esc(t.id) + '" aria-pressed="' + (isFav ? "true" : "false") + '">' +
      (isFav ? "★ 저장함에서 빼기" : "☆ 저장함에 담기") + "</button>";
    actions += '<button type="button" class="btn btn-ghost" data-edit="' + esc(t.id) + '">수정</button>';

    var dm = t.dmKeyword
      ? '<div class="dm-row"><p>원문에 이 키워드로 댓글을 남기면 크리에이터가 링크를 보내줍니다 →</p>' +
        '<span class="dm-key">' + esc(t.dmKeyword) + "</span>" +
        '<button type="button" class="btn btn-ink btn-sm" data-copy-dm="' + esc(t.dmKeyword) + '">복사</button></div>'
      : "";

    $("#detailBody").innerHTML =
      '<div class="detail-grid">' +
        '<div class="detail-visual"' + (thumb ? ' style="background-image:url(' + "'" + esc(thumb) + "'" + ')"' : "") + ">" +
          (thumb ? '<img src="' + esc(thumb) + '" alt="' + esc(t.title) + ' 표지">' : previewHtml(t)) + "</div>" +
        '<div class="detail-main">' +
          '<div class="detail-top"><div class="detail-heading">' +
            '<p class="kicker">' + esc((t.purposes || []).map(purposeLabel).join(" · ") || "템플릿") + "</p>" +
            "<h2 id=\"detailTitle\">" + esc(t.title) + "</h2>" +
            '<p class="detail-creator"><b>' + esc((t.creator && t.creator.handle) || "크리에이터 미기재") + "</b> · " +
              esc(toolLabel(t.tool)) + "</p>" +
            altTitleHtml(t) +
            (t.stats ? '<p class="detail-stats">' + esc(t.stats.label) + " " + esc(t.stats.value) + "</p>" : "") +
          "</div>" +
          '<button type="button" class="modal-close" data-close-detail aria-label="닫기">×</button></div>' +
          '<dl class="facts">' + facts + "</dl>" +
          (t.summary ? '<p class="detail-summary">' + esc(t.summary) + "</p>" : "") +
          (t.note ? '<p class="detail-note">' + esc(t.note) + "</p>" : "") +
          (tips ? '<div class="detail-block"><h3>추천 촬영·편집 팁</h3><ul class="tips">' + tips + "</ul></div>" : "") +
          (dm ? '<div class="detail-block">' + dm + "</div>" : "") +
          (tags || purposes ? '<div class="detail-block detail-tags">' + tags + purposes + "</div>" : "") +
          '<div class="detail-actions">' + actions + "</div>" +
          (src ? '<p class="detail-source">출처 · <a href="' + esc(src) + '" target="_blank" rel="noopener noreferrer">' + esc(src) + "</a></p>" : "") +
        "</div></div>";

    var dlg = $("#detailModal");
    if (typeof dlg.showModal === "function") dlg.showModal();
    else dlg.setAttribute("open", "");
    dlg.scrollTop = 0;
  }

  function closeDetail() {
    var dlg = $("#detailModal");
    if (dlg.open) dlg.close();
    else dlg.removeAttribute("open");
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  /* ---------------- form modal ---------------- */
  var editingId = null;

  function purposeChecks(selected) {
    return PURPOSES.filter(function (p) { return p.key !== "all"; }).map(function (p) {
      var on = (selected || []).indexOf(p.key) !== -1;
      return '<label><input type="checkbox" name="purpose" value="' + esc(p.key) + '"' + (on ? " checked" : "") + "><span>" + esc(p.label) + "</span></label>";
    }).join("");
  }

  function setFormError(msg) {
    var el = $("#formError");
    if (!msg) { el.hidden = true; el.textContent = ""; return; }
    el.hidden = false;
    el.textContent = msg;
  }

  function openForm(t) {
    editingId = t ? t.id : null;
    var f = $("#templateForm");
    f.reset();
    setFormError("");
    $("#confirmBox").hidden = true;
    $("#formKicker").textContent = t ? (t.origin === "user" ? "내 템플릿 수정" : "수록 템플릿 수정") : "내 템플릿";
    $("#formTitle").textContent = t ? "템플릿 수정" : "템플릿 추가";
    $("#deleteBtn").hidden = !t;
    $("#saveBtn").textContent = t ? "저장" : "추가하기";

    $("#f-purposes").innerHTML = purposeChecks(t ? t.purposes : []);

    if (t) {
      $("#f-title").value = t.title || "";
      $("#f-creator").value = (t.creator && t.creator.handle) || "";
      $("#f-tool").value = t.tool || "capcut";
      $("#f-clips").value = (t.clipCount === null || t.clipCount === undefined) ? "" : t.clipCount;
      $("#f-duration").value = (t.durationSec === null || t.durationSec === undefined) ? "" : t.durationSec;
      $("#f-aspect").value = t.aspect || "";
      $("#f-dm").value = t.dmKeyword || "";
      $("#f-source").value = t.sourceUrl || "";
      $("#f-capcut").value = t.capcutUrl || "";
      $("#f-thumb").value = t.thumbnail || "";
      $("#f-summary").value = t.summary || "";
      $("#f-tips").value = (t.tips || []).join("\n");
    }

    var dlg = $("#formModal");
    if (typeof dlg.showModal === "function") dlg.showModal();
    else dlg.setAttribute("open", "");
    setTimeout(function () { $("#f-title").focus(); }, 30);
  }

  function closeForm() {
    var dlg = $("#formModal");
    if (dlg.open) dlg.close();
    else dlg.removeAttribute("open");
    editingId = null;
  }

  function collectForm() {
    var purposes = $$('#f-purposes input[name="purpose"]:checked').map(function (i) { return i.value; });
    var title = $("#f-title").value.trim();
    var source = $("#f-source").value.trim();
    if (!title) { setFormError("템플릿 이름을 적어 주세요."); $("#f-title").focus(); return null; }
    if (!/^https?:\/\/.+\..+/.test(source)) { setFormError("원문 링크를 http(s):// 로 시작하는 주소로 적어 주세요."); $("#f-source").focus(); return null; }
    var thumb = $("#f-thumb").value.trim();
    if (thumb && !/^(https?:\/\/|assets\/)/.test(thumb)) { setFormError("대표 이미지 주소는 http(s):// 주소이거나 assets/ 폴더 안의 경로여야 합니다."); return null; }

    var handle = $("#f-creator").value.trim();
    if (handle && handle.charAt(0) !== "@") handle = "@" + handle;
    var clips = num($("#f-clips").value);
    var dur = num($("#f-duration").value);
    var tips = $("#f-tips").value.split("\n").map(function (s) { return s.trim(); }).filter(Boolean);

    setFormError("");
    return {
      title: title,
      creator: { handle: handle, name: handle.replace(/^@/, ""), platform: "custom" },
      purposes: purposes.length ? purposes : ["daily"],
      tool: $("#f-tool").value,
      clipCount: clips,
      durationSec: dur,
      aspect: $("#f-aspect").value.trim() || "9:16",
      sourceUrl: source,
      capcutUrl: $("#f-capcut").value.trim() || null,
      dmKeyword: $("#f-dm").value.trim() || null,
      thumbnail: thumb,
      summary: $("#f-summary").value.trim(),
      tips: tips,
      tags: [],
      stats: null,
      publishedAt: null,
      verifiedAt: today()
    };
  }

  function saveForm() {
    var data = collectForm();
    if (!data) return;

    if (!editingId) {
      data.id = uid();
      data.origin = "user";
      mine.push(data);
      save(LS.mine, mine);
      renderAll();
      closeForm();
      toast("내 템플릿에 추가했습니다.");
      return;
    }

    var existing = null;
    mine.forEach(function (t) { if (t.id === editingId) existing = t; });
    if (existing) {
      Object.assign(existing, data);
      save(LS.mine, mine);
      toast("템플릿을 수정했습니다.");
    } else {
      var base = null;
      SEED.forEach(function (s) { if (s.id === editingId) base = Object.assign({}, s, overrides[editingId] || {}); });
      var patch = Object.assign({}, base, data, {
        id: editingId,
        origin: "seed",
        stats: base && base.stats ? base.stats : null,
        tags: base && base.tags && base.tags.length ? base.tags : data.tags
      });
      overrides[editingId] = patch;
      save(LS.overrides, overrides);
      toast("수록 템플릿을 수정했습니다. (초기 데이터는 그대로 남아 있습니다)");
    }
    renderAll();
    closeForm();
  }

  function askDelete() {
    $("#confirmBox").hidden = false;
    $("#confirmYes").focus();
  }

  function doDelete() {
    if (!editingId) return;
    var wasMine = mine.some(function (t) { return t.id === editingId; });
    if (wasMine) {
      mine = mine.filter(function (t) { return t.id !== editingId; });
      save(LS.mine, mine);
    } else {
      if (hidden.indexOf(editingId) === -1) hidden.push(editingId);
      save(LS.hidden, hidden);
    }
    if (overrides[editingId]) { delete overrides[editingId]; save(LS.overrides, overrides); }
    if (favs.indexOf(editingId) !== -1) {
      favs = favs.filter(function (id) { return id !== editingId; });
      save(LS.favs, favs);
    }
    renderAll();
    closeForm();
    toast(wasMine ? "템플릿을 삭제했습니다." : "수록 목록에서 숨겼습니다.");
  }

  /* ---------------- favorites ---------------- */
  function toggleFav(id) {
    var i = favs.indexOf(id);
    var added = i === -1;
    if (added) favs.push(id); else favs.splice(i, 1);
    save(LS.favs, favs);
    $$('[data-fav="' + id + '"]').forEach(function (btn) {
      btn.setAttribute("aria-pressed", added ? "true" : "false");
      if (btn.classList.contains("fav-btn")) {
        btn.setAttribute("aria-label", added ? "저장함에서 빼기" : "저장함에 담기");
        btn.innerHTML = heartSvg(added);
      } else {
        btn.textContent = added ? "★ 저장함에서 빼기" : "☆ 저장함에 담기";
      }
    });
    $("#savedCount").textContent = favs.length;
    $("#statMine").textContent = mine.length;
    toast(added ? "저장함에 담았습니다." : "저장함에서 뺐습니다.");
  }

  /* ---------------- JSON backup ---------------- */
  function exportJson() {
    var payload = {
      schema: "video-template-studio",
      schemaVersion: 1,
      exportedAt: new Date().toISOString(),
      templates: mine,
      favorites: favs,
      overrides: overrides,
      hidden: hidden
    };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "video-template-studio-" + today() + ".json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    toast("JSON 파일로 내보냈습니다 (" + mine.length + "건)");
  }

  function importJson(file) {
    var reader = new FileReader();
    reader.onload = function () {
      var data = null;
      try { data = JSON.parse(String(reader.result)); } catch (err) { data = null; }
      if (!data || typeof data !== "object") { toast("JSON 파일을 읽지 못했습니다."); return; }
      var added = 0, updated = 0;
      var incoming = Array.isArray(data.templates) ? data.templates : (Array.isArray(data) ? data : []);
      incoming.forEach(function (t) {
        if (!t || !t.title) return;
        if (!t.id) t.id = uid();
        t.origin = "user";
        var idx = -1;
        mine.forEach(function (m, i) { if (m.id === t.id) idx = i; });
        if (idx === -1) { mine.push(t); added++; }
        else { Object.assign(mine[idx], t); updated++; }
      });
      if (Array.isArray(data.favorites)) {
        data.favorites.forEach(function (id) { if (favs.indexOf(id) === -1) favs.push(id); });
      }
      if (data.overrides && typeof data.overrides === "object") {
        Object.keys(data.overrides).forEach(function (k) { overrides[k] = data.overrides[k]; });
      }
      if (Array.isArray(data.hidden)) {
        data.hidden.forEach(function (id) { if (hidden.indexOf(id) === -1) hidden.push(id); });
      }
      save(LS.mine, mine); save(LS.favs, favs); save(LS.overrides, overrides); save(LS.hidden, hidden);
      renderAll();
      toast("가져오기 완료 · 새로 " + added + "건, 갱신 " + updated + "건");
    };
    reader.onerror = function () { toast("파일을 읽지 못했습니다."); };
    reader.readAsText(file);
  }

  /* ---------------- events ---------------- */
  function bind() {
    document.addEventListener("click", function (ev) {
      var el = ev.target.closest("[data-fav]");
      if (el) { ev.preventDefault(); ev.stopPropagation(); toggleFav(el.getAttribute("data-fav")); return; }

      el = ev.target.closest("[data-open]");
      if (el) { ev.preventDefault(); openDetail(el.getAttribute("data-open")); return; }

      el = ev.target.closest("[data-edit]");
      if (el) {
        ev.preventDefault();
        var id = el.getAttribute("data-edit");
        var t = findTemplate(id);
        if (t) { closeDetail(); openForm(t); }
        return;
      }

      el = ev.target.closest("[data-copy-dm]");
      if (el) {
        ev.preventDefault();
        var kw = el.getAttribute("data-copy-dm");
        copyText(kw).then(function (ok) {
          toast(ok ? "“" + kw + "” 를 복사했습니다." : "복사하지 못했습니다. 길게 눌러 복사해 주세요.");
        });
        return;
      }

      el = ev.target.closest('[data-purpose]');
      if (el) {
        state.purposes = el.getAttribute("data-purpose");
        renderFilters(); renderGrid(); settleScroll();
        return;
      }
      el = ev.target.closest("[data-tool]");
      if (el) {
        state.tool = el.getAttribute("data-tool");
        renderFilters(); renderGrid(); settleScroll();
        return;
      }
      el = ev.target.closest("[data-clip]");
      if (el) {
        state.clip = el.getAttribute("data-clip");
        renderFilters(); renderGrid(); settleScroll();
        return;
      }
      el = ev.target.closest("[data-aspect]");
      if (el) {
        state.aspect = el.getAttribute("data-aspect");
        renderFilters(); renderGrid(); settleScroll();
        return;
      }

      if (ev.target.closest("[data-open-form]")) { ev.preventDefault(); openForm(null); return; }
      if (ev.target.closest("[data-close-form]")) { ev.preventDefault(); closeForm(); return; }
      if (ev.target.closest("[data-close-detail]")) { ev.preventDefault(); closeDetail(); return; }
      if (ev.target.closest("#savedJump")) {
        if (!favs.length) { toast("저장한 템플릿이 아직 없습니다. 카드의 하트를 눌러 담아 보세요."); return; }
        state.favOnly = true;
        renderFilters(); renderGrid();
        settleScroll();
        return;
      }
    });

    $("#themeToggle").addEventListener("click", function () {
      var cur = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", cur);
      this.setAttribute("aria-pressed", cur === "dark" ? "true" : "false");
      save(LS.theme, cur);
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", cur === "dark" ? "#14130f" : "#f4efe6");
    });

    var searchTimer = null;
    $("#searchInput").addEventListener("input", function () {
      var v = this.value.trim().toLowerCase();
      clearTimeout(searchTimer);
      searchTimer = setTimeout(function () {
        state.query = v;
        renderFilters(); renderGrid();
        if (v) settleScroll();
      }, 120);
    });
    $("#searchClear").addEventListener("click", function () {
      $("#searchInput").value = "";
      state.query = "";
      renderFilters(); renderGrid();
      $("#searchInput").focus();
    });

    $("#creatorSelect").addEventListener("change", function () {
      state.creator = this.value; renderFilters(); renderGrid(); settleScroll();
    });
    $("#sortSelect").addEventListener("change", function () {
      state.sort = this.value; renderGrid(); settleScroll();
    });
    $("#favToggle").addEventListener("change", function () {
      state.favOnly = this.checked; renderGrid(); settleScroll();
    });

    function resetFilters() {
      state.purposes = "all"; state.tool = "all"; state.aspect = "all"; state.clip = "all";
      state.creator = ""; state.query = ""; state.favOnly = false; state.sort = "verified";
      renderFilters(); renderGrid(); settleScroll();
      toast("필터를 초기화했습니다.");
    }
    $("#resetFilters").addEventListener("click", resetFilters);
    $("#emptyReset").addEventListener("click", resetFilters);

    $("#exportBtn").addEventListener("click", exportJson);
    $("#importBtn").addEventListener("click", function () { $("#importInput").click(); });
    $("#importInput").addEventListener("change", function () {
      var f = this.files && this.files[0];
      if (f) importJson(f);
      this.value = "";
    });

    $("#templateForm").addEventListener("submit", function (ev) {
      ev.preventDefault();
      saveForm();
    });
    $("#deleteBtn").addEventListener("click", askDelete);
    $("#confirmNo").addEventListener("click", function () { $("#confirmBox").hidden = true; });
    $("#confirmYes").addEventListener("click", doDelete);

    $$("#detailModal, #formModal").forEach(function (dlg) {
      dlg.addEventListener("click", function (ev) {
        if (ev.target === dlg) {
          if (dlg.id === "detailModal") closeDetail(); else closeForm();
        }
      });
      dlg.addEventListener("cancel", function (ev) {
        ev.preventDefault();
        if (dlg.id === "detailModal") closeDetail(); else closeForm();
      });
    });

    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") {
        if ($("#detailModal").open) closeDetail();
        else if ($("#formModal").open) closeForm();
      }
    });
  }

  /* ---------------- init ---------------- */
  function initTheme() {
    var saved = load(LS.theme, null);
    var theme = saved === "dark" || saved === "light" ? saved
      : (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
    var btn = $("#themeToggle");
    if (btn) btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
  }

  function init() {
    initTheme();
    renderAll();
    bind();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
