"""Static templates for the model-browser website.

Plain HTML + CSS + vanilla JS — no build step, no dependencies. The data
is injected separately as ``data.js`` (``window.REPORT_DATA = {...}``) so
the site also works when opened directly via ``file://``.
"""

INDEX_HTML = r'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Model Browser &middot; llm-eval-harness</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="#/">Model Browser</a>
    <span class="tagline">llm-eval-harness results</span>
    <button id="theme-toggle" class="theme-toggle" type="button" title="Toggle light / dark mode">Dark mode</button>
  </div>
</header>
<nav id="breadcrumbs" class="wrap breadcrumbs" aria-label="Breadcrumb"></nav>
<main id="main" class="wrap"></main>
<footer class="wrap site-footer">
  <span id="footer-note"></span>
</footer>
<div id="tooltip" class="tooltip" role="tooltip"></div>
<script src="data.js"></script>
<script src="app.js"></script>
</body>
</html>
'''

STYLE_CSS = r'''/* Model Browser — light / dark via CSS variables. */
:root {
  --bg: #f4f5f7;
  --fg: #191c22;
  --muted: #68707d;
  --card: #ffffff;
  --border: #e2e5ea;
  --th-bg: #eceef2;
  --hover: #f1f2f6;
  --accent: #4f46e5;
  --accent-soft: rgba(79, 70, 229, 0.12);
  --link: #4f46e5;
  --shadow: 0 1px 3px rgba(16, 24, 40, 0.08);
  color-scheme: light;
}
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --bg: #0e1013;
    --fg: #e7e9ee;
    --muted: #9aa1ad;
    --card: #171a20;
    --border: #2a2f38;
    --th-bg: #1e222a;
    --hover: #1d212a;
    --accent: #818cf8;
    --accent-soft: rgba(129, 140, 248, 0.16);
    --link: #a5b4fc;
    --shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
    color-scheme: dark;
  }
}
:root[data-theme="dark"] {
  --bg: #0e1013;
  --fg: #e7e9ee;
  --muted: #9aa1ad;
  --card: #171a20;
  --border: #2a2f38;
  --th-bg: #1e222a;
  --hover: #1d212a;
  --accent: #818cf8;
  --accent-soft: rgba(129, 140, 248, 0.16);
  --link: #a5b4fc;
  --shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
  color-scheme: dark;
}
:root[data-theme="light"] {
  color-scheme: light;
}

* { box-sizing: border-box; }
body {
  margin: 0;
  background: var(--bg);
  color: var(--fg);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  font-size: 15px;
  line-height: 1.5;
}
.wrap { max-width: 1280px; margin: 0 auto; padding: 0 20px; }

.site-header {
  background: var(--card);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 10;
}
.header-inner { display: flex; align-items: center; gap: 14px; height: 58px; }
.brand {
  font-size: 18px;
  font-weight: 700;
  color: var(--fg);
  text-decoration: none;
  letter-spacing: 0.2px;
}
.tagline { color: var(--muted); font-size: 13px; }
.theme-toggle {
  margin-left: auto;
  background: var(--accent-soft);
  color: var(--accent);
  border: 1px solid transparent;
  border-radius: 8px;
  padding: 6px 12px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}
.theme-toggle:hover { border-color: var(--accent); }

.breadcrumbs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  padding-top: 18px;
  padding-bottom: 4px;
  font-size: 14px;
  color: var(--muted);
  min-height: 44px;
}
.breadcrumbs a { color: var(--link); text-decoration: none; }
.breadcrumbs a:hover { text-decoration: underline; }
.breadcrumbs .sep { color: var(--muted); opacity: 0.6; }
.breadcrumbs .current { color: var(--fg); font-weight: 600; }

main { padding-bottom: 40px; }

.page-title { font-size: 24px; font-weight: 700; margin: 8px 0 2px; }
.page-sub { color: var(--muted); margin: 0 0 18px; font-size: 14px; }

.card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: 12px;
  box-shadow: var(--shadow);
  overflow-x: auto;
}
table { width: 100%; border-collapse: collapse; min-width: 560px; }
thead th {
  background: var(--th-bg);
  text-align: left;
  padding: 10px 14px;
  font-size: 12.5px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--muted);
  border-bottom: 1px solid var(--border);
  white-space: nowrap;
  user-select: none;
}
th.sortable { cursor: pointer; }
th.sortable:hover { color: var(--fg); }
th .arrow { display: inline-block; margin-left: 4px; font-size: 10px; }
th .dot {
  display: inline-block;
  width: 8px; height: 8px;
  border-radius: 50%;
  margin-right: 7px;
  vertical-align: 1px;
}
tbody td { padding: 10px 14px; border-bottom: 1px solid var(--border); }
tbody tr:last-child td { border-bottom: none; }
tbody tr:hover { background: var(--hover); }
td.name { font-weight: 600; white-space: nowrap; }
a.model-link { color: inherit; text-decoration: none; }
a.model-link:hover { color: var(--link); text-decoration: underline; }
td.name .drill {
  display: inline-block;
  margin-left: 8px;
  color: var(--accent);
  font-weight: 700;
  font-size: 12px;
}
tr.clickable { cursor: pointer; }
tr.clickable:hover td.name { color: var(--link); }
.help {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 15px; height: 15px;
  margin-left: 7px;
  border: 1px solid var(--border);
  border-radius: 50%;
  color: var(--muted);
  font-size: 10px;
  font-weight: 700;
  line-height: 1;
  cursor: help;
  vertical-align: 1px;
}
.help:hover { color: var(--accent); border-color: var(--accent); }
/* Tooltip lives on <body> (see #tooltip) so .card's overflow cannot clip it. */
.tooltip {
  position: fixed;
  display: none;
  width: max-content;
  max-width: 280px;
  padding: 8px 10px;
  background: var(--fg);
  color: var(--bg);
  border-radius: 6px;
  font-size: 12px;
  font-weight: 400;
  line-height: 1.45;
  text-align: left;
  box-shadow: var(--shadow);
  pointer-events: none;
  z-index: 100;
}
.tooltip.show { display: block; }

.cell-val { display: flex; align-items: center; gap: 10px; justify-content: flex-end; }
.cell-val .num { font-variant-numeric: tabular-nums; font-weight: 600; min-width: 56px; text-align: right; }
.cell-val .num.missing { color: var(--muted); font-weight: 400; }
.bar {
  flex: 0 0 90px;
  height: 7px;
  border-radius: 4px;
  background: var(--border);
  overflow: hidden;
}
.bar > i { display: block; height: 100%; border-radius: 4px; background: var(--bar, var(--accent)); }
td.model-name { font-weight: 600; }

.group-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; margin: 0 0 20px; }
.group-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-top: 3px solid var(--gc, var(--accent));
  border-radius: 10px;
  padding: 12px 14px;
  box-shadow: var(--shadow);
}
.group-card .gc-name { font-weight: 700; font-size: 14px; }
.group-card .gc-blurb { color: var(--muted); font-size: 12px; margin-top: 2px; }

.empty {
  background: var(--card);
  border: 1px dashed var(--border);
  border-radius: 12px;
  padding: 40px;
  text-align: center;
  color: var(--muted);
}
.site-footer { color: var(--muted); font-size: 12.5px; padding-top: 8px; padding-bottom: 28px; }
'''

APP_JS = r'''/* Model Browser — vanilla JS SPA with hash routing. */
(function () {
  "use strict";
  var DATA = window.REPORT_DATA;
  var main = document.getElementById("main");
  var crumbs = document.getElementById("breadcrumbs");
  var state = { sortKey: "name", sortDir: 1 };

  /* ---------- theme ---------- */
  var rootEl = document.documentElement;
  var toggleBtn = document.getElementById("theme-toggle");
  function currentTheme() {
    var explicit = rootEl.getAttribute("data-theme");
    if (explicit) return explicit;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  function applyThemeLabel() {
    toggleBtn.textContent = currentTheme() === "dark" ? "Light mode" : "Dark mode";
  }
  var saved = null;
  try { saved = localStorage.getItem("mb-theme"); } catch (e) {}
  if (saved === "light" || saved === "dark") rootEl.setAttribute("data-theme", saved);
  applyThemeLabel();
  toggleBtn.addEventListener("click", function () {
    var next = currentTheme() === "dark" ? "light" : "dark";
    rootEl.setAttribute("data-theme", next);
    try { localStorage.setItem("mb-theme", next); } catch (e) {}
    applyThemeLabel();
  });

  /* ---------- helpers ---------- */
  function fmt(v) {
    if (v === null || v === undefined || isNaN(v)) return null;
    return v.toFixed(1) + "%";
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function groupById(id) {
    for (var i = 0; i < DATA.groups.length; i++) if (DATA.groups[i].id === id) return DATA.groups[i];
    return null;
  }
  function modelById(id) {
    for (var i = 0; i < DATA.models.length; i++) if (DATA.models[i].id === id) return DATA.models[i];
    return null;
  }
  function nodesAt(model, groupId, path) {
    var nodes = (model.trees && model.trees[groupId]) || [];
    for (var i = 0; i < path.length; i++) {
      var found = null;
      for (var j = 0; j < nodes.length; j++) if (nodes[j].name === path[i]) { found = nodes[j]; break; }
      if (!found) return [];
      nodes = found.children || [];
    }
    return nodes;
  }
  function hasChildren(node) { return !!(node && node.children && node.children.length); }
  function displayName(node) { return (node && node.label) || node.name; }

  function sortIndicator(key) {
    if (state.sortKey !== key) return '<span class="arrow"></span>';
    return '<span class="arrow">' + (state.sortDir === 1 ? "▲" : "▼") + "</span>";
  }
  function numericKey(key) { return key !== "name"; }
  function onSort(key) {
    if (state.sortKey === key) {
      state.sortDir = -state.sortDir;
    } else {
      state.sortKey = key;
      state.sortDir = numericKey(key) ? -1 : 1;
    }
    route();
  }
  function sortRows(rows, keyFn) {
    var dir = state.sortDir;
    rows.sort(function (a, b) {
      var ka = keyFn(a), kb = keyFn(b);
      if (ka === null || ka === undefined) ka = -Infinity;
      if (kb === null || kb === undefined) kb = -Infinity;
      if (typeof ka === "string") return dir * ka.localeCompare(kb);
      return dir * (ka - kb);
    });
    return rows;
  }

  function cellHtml(value, color) {
    var text = fmt(value);
    if (text === null) return '<div class="cell-val"><span class="num missing">—</span><span class="bar"></span></div>';
    var w = Math.max(0, Math.min(100, value));
    return '<div class="cell-val"><span class="num">' + esc(text) + '</span>' +
      '<span class="bar"><i style="width:' + w.toFixed(1) + '%;' +
      (color ? 'background:' + color + ';' : '') + '"></i></span></div>';
  }

  function setCrumbs(items) {
    var html = "";
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      if (i > 0) html += '<span class="sep">/</span>';
      if (it.href) html += '<a href="' + esc(it.href) + '">' + esc(it.label) + "</a>";
      else html += '<span class="current">' + esc(it.label) + "</span>";
    }
    crumbs.innerHTML = html;
  }

  /* ---------- home view ---------- */
  function renderHome() {
    setCrumbs([{ label: "All models", href: "#/" }]);
    var html = '<h1 class="page-title">Evaluated models</h1>';
    html += '<p class="page-sub">Click a model name to open its overview, or a value to drill into that group for that model. Generated ' +
      esc(DATA.generated_at || "") + ".</p>";
    html += '<div class="group-cards">';
    DATA.groups.forEach(function (g) {
      html += '<div class="group-card" style="--gc:' + esc(g.color || "#4f46e5") + '">' +
        '<div class="gc-name">' + esc(g.name) + "</div>" +
        '<div class="gc-blurb">' + esc(g.blurb) + "</div></div>";
    });
    html += "</div>";

    if (!DATA.models.length) {
      main.innerHTML = html + '<div class="empty">No models found. Run some evals and regenerate the unified reports first.</div>';
      return;
    }

    html += '<div class="card"><table><thead><tr>';
    html += '<th class="sortable" data-key="name">Model' + sortIndicator("name") + "</th>";
    DATA.groups.forEach(function (g) {
      html += '<th class="sortable" data-key="' + esc(g.id) + '" title="' + esc(g.blurb) + '">' +
        '<span class="dot" style="background:' + esc(g.color || "#4f46e5") + '"></span>' +
        esc(g.name) + sortIndicator(g.id) + "</th>";
    });
    html += "</tr></thead><tbody>";

    var rows = DATA.models.slice();
    sortRows(rows, function (m) {
      if (state.sortKey === "name") return m.name;
      var v = m.groups[state.sortKey];
      return v === undefined ? null : v;
    });
    rows.forEach(function (m) {
      html += "<tr>";
      html += '<td class="name"><a class="model-link" href="#/model/' + encodeURIComponent(m.id) + '">' + esc(m.name) + "</a></td>";
      DATA.groups.forEach(function (g) {
        var v = m.groups[g.id];
        html += '<td data-model="' + esc(m.id) + '" data-group="' + esc(g.id) + '" style="cursor:pointer" title="Open ' + esc(g.name) + ' for ' + esc(m.name) + '">' +
          cellHtml(v, g.color) + "</td>";
      });
      html += "</tr>";
    });
    html += "</tbody></table></div>";
    main.innerHTML = html;

    bindSortHeaders();
    main.querySelectorAll("td[data-group]").forEach(function (td) {
      td.addEventListener("click", function () {
        location.hash = "#/model/" + encodeURIComponent(td.getAttribute("data-model")) +
          "/group/" + encodeURIComponent(td.getAttribute("data-group"));
      });
    });
  }

  /* ---------- model overview ---------- */
  function renderModel(modelId) {
    var model = modelById(modelId);
    if (!model) { location.hash = "#/"; return; }
    setCrumbs([
      { label: "All models", href: "#/" },
      { label: model.name, href: "#/model/" + encodeURIComponent(modelId) }
    ]);

    var html = '<h1 class="page-title">' + esc(model.name) + "</h1>";
    html += '<p class="page-sub">Click a group to drill into its tasks for this model. Generated ' +
      esc(model.generated_at || DATA.generated_at || "") + ".</p>";

    html += '<div class="card"><table><thead><tr>';
    html += '<th class="sortable" data-key="name">Group' + sortIndicator("name") + "</th>";
    html += '<th class="sortable" data-key="value">Score' + sortIndicator("value") + "</th>";
    html += "</tr></thead><tbody>";

    var rows = DATA.groups.map(function (g) { return { group: g, value: model.groups[g.id] }; });
    sortRows(rows, function (r) {
      return state.sortKey === "name" ? r.group.name : (r.value === undefined ? null : r.value);
    });
    rows.forEach(function (r) {
      html += "<tr>";
      html += '<td class="name"><a class="model-link" href="#/model/' + encodeURIComponent(modelId) +
        "/group/" + encodeURIComponent(r.group.id) + '">' +
        '<span class="dot" style="background:' + esc(r.group.color || "#4f46e5") + '"></span>' +
        esc(r.group.name) + "</a></td>";
      html += '<td data-group="' + esc(r.group.id) + '" style="cursor:pointer" title="Open ' + esc(r.group.name) + '">' +
        cellHtml(r.value, r.group.color) + "</td>";
      html += "</tr>";
    });
    html += "</tbody></table></div>";
    main.innerHTML = html;

    bindSortHeaders();
    main.querySelectorAll("td[data-group]").forEach(function (td) {
      td.addEventListener("click", function () {
        location.hash = "#/model/" + encodeURIComponent(modelId) +
          "/group/" + encodeURIComponent(td.getAttribute("data-group"));
      });
    });
  }

  /* ---------- group view (single model) ---------- */
  function renderModelGroup(modelId, groupId, path) {
    var model = modelById(modelId);
    var group = groupById(groupId);
    if (!model || !group) { location.hash = "#/"; return; }
    var base = "#/model/" + encodeURIComponent(modelId);
    var crumbItems = [
      { label: "All models", href: "#/" },
      { label: model.name, href: base },
      { label: group.name, href: base + "/group/" + encodeURIComponent(groupId) }
    ];
    path.forEach(function (seg, i) {
      var href = base + "/group/" + encodeURIComponent(groupId) + "/" +
        path.slice(0, i + 1).map(encodeURIComponent).join("/");
      crumbItems.push({ label: seg, href: href });
    });
    setCrumbs(crumbItems);

    var html = '<h1 class="page-title">' + esc(model.name) + ' &middot; ' + esc(group.name) + "</h1>";
    html += '<p class="page-sub">' + esc(group.blurb) + "</p>";

    var nodes = nodesAt(model, groupId, path);
    if (!nodes.length) {
      main.innerHTML = html + '<div class="empty">No tasks found at this level.</div>';
      return;
    }

    html += '<div class="card"><table><thead><tr>';
    html += '<th class="sortable" data-key="name">Task' + sortIndicator("name") + "</th>";
    html += '<th class="sortable" data-key="value" title="' + esc(model.name) + '">Score' + sortIndicator("value") + "</th>";
    html += "</tr></thead><tbody>";

    var rows = nodes.slice();
    sortRows(rows, function (n) {
      if (state.sortKey === "name") return displayName(n);
      return n.value === undefined ? null : n.value;
    });

    rows.forEach(function (n) {
      var drillable = hasChildren(n);
      var tip = "";
      if (n.metrics) {
        var parts = Object.keys(n.metrics).map(function (k) { return k + ": " + fmt(n.metrics[k]); });
        if (parts.length) tip = ' title="' + esc(parts.join("\n")) + '"';
      }
      var help = n.desc ? '<span class="help" data-tip="' + esc(n.desc) + '">?</span>' : "";
      html += '<tr class="' + (drillable ? "clickable" : "") + '" data-name="' + esc(n.name) + '">';
      html += '<td class="name">' + esc(displayName(n)) + help + (drillable ? '<span class="drill">▸</span>' : "") + "</td>";
      html += "<td" + tip + ">" + cellHtml(n.value === undefined ? null : n.value, group.color) + "</td>";
      html += "</tr>";
    });
    html += "</tbody></table></div>";
    main.innerHTML = html;

    bindSortHeaders();
    main.querySelectorAll("tr.clickable").forEach(function (tr) {
      tr.addEventListener("click", function () {
        var name = tr.getAttribute("data-name");
        var segs = path.concat([name]).map(encodeURIComponent).join("/");
        location.hash = base + "/group/" + encodeURIComponent(groupId) +
          (segs ? "/" + segs : "");
      });
    });
  }

  function bindSortHeaders() {
    main.querySelectorAll("th.sortable").forEach(function (th) {
      th.addEventListener("click", function () { onSort(th.getAttribute("data-key")); });
    });
  }

  /* ---------- hover tooltip ---------- */
  // The tooltip element lives on <body>, not inside the table card, so the
  // card's overflow-x cannot clip it.
  var tipEl = document.getElementById("tooltip");
  function hideTip() { if (tipEl) tipEl.classList.remove("show"); }
  function showTip(el) {
    if (!tipEl) return;
    tipEl.textContent = el.getAttribute("data-tip") || "";
    tipEl.classList.add("show");
    var r = el.getBoundingClientRect();
    var tw = tipEl.offsetWidth, th = tipEl.offsetHeight;
    var left = Math.min(Math.max(8, r.left + r.width / 2 - tw / 2), window.innerWidth - tw - 8);
    var top = r.top - th - 8;
    if (top < 8) top = r.bottom + 8;
    tipEl.style.left = left + "px";
    tipEl.style.top = top + "px";
  }
  main.addEventListener("mouseover", function (e) {
    var t = e.target && e.target.closest ? e.target.closest(".help") : null;
    if (t && t.getAttribute("data-tip")) showTip(t); else hideTip();
  });
  main.addEventListener("mouseout", function (e) {
    if (e.target && e.target.closest && e.target.closest(".help")) hideTip();
  });
  window.addEventListener("scroll", hideTip, true);

  /* ---------- routing ---------- */
  function route() {
    hideTip();
    var hash = location.hash || "#/";
    var parts = hash.replace(/^#\/?/, "").split("/").map(decodeURIComponent);
    if (parts[0] === "model" && parts[1] && modelById(parts[1])) {
      if (parts[2] === "group" && parts[3]) {
        renderModelGroup(parts[1], parts[3], parts.slice(4).filter(Boolean));
      } else {
        renderModel(parts[1]);
      }
    } else if (hash !== "#/" && hash !== "#" && hash !== "") {
      location.hash = "#/";
      return;
    } else {
      renderHome();
    }
    window.scrollTo(0, 0);
  }

  document.getElementById("footer-note").textContent =
    "Generated " + (DATA.generated_at || "") + " from " + DATA.models.length + " model report(s).";
  window.addEventListener("hashchange", route);
  route();
})();
'''
