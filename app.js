/* Model Browser — vanilla JS SPA with hash routing. */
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
  function displayName(row) {
    for (var id in row.nodes) {
      var n = row.nodes[id];
      if (n && n.label) return n.label;
    }
    return row.name;
  }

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
    html += '<p class="page-sub">Click a group name or value to drill into its tasks. Generated ' +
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
      html += '<td class="name">' + esc(m.name) + "</td>";
      DATA.groups.forEach(function (g) {
        var v = m.groups[g.id];
        html += '<td data-group="' + esc(g.id) + '" style="cursor:pointer" title="Open ' + esc(g.name) + '">' +
          cellHtml(v, g.color) + "</td>";
      });
      html += "</tr>";
    });
    html += "</tbody></table></div>";
    main.innerHTML = html;

    bindSortHeaders();
    main.querySelectorAll("td[data-group]").forEach(function (td) {
      td.addEventListener("click", function () {
        location.hash = "#/group/" + encodeURIComponent(td.getAttribute("data-group"));
      });
    });
  }

  /* ---------- group view ---------- */
  function renderGroup(groupId, path) {
    var group = groupById(groupId);
    if (!group) { location.hash = "#/"; return; }
    var crumbItems = [{ label: "All models", href: "#/" }, { label: group.name, href: "#/group/" + encodeURIComponent(groupId) }];
    path.forEach(function (seg, i) {
      var href = "#/group/" + encodeURIComponent(groupId) + "/" +
        path.slice(0, i + 1).map(encodeURIComponent).join("/");
      crumbItems.push({ label: seg, href: href });
    });
    setCrumbs(crumbItems);

    var html = '<h1 class="page-title">' + esc(group.name) + "</h1>";
    html += '<p class="page-sub">' + esc(group.blurb) + "</p>";

    // Union of child nodes at this path across all models.
    var byName = {};
    var order = [];
    DATA.models.forEach(function (m) {
      nodesAt(m, groupId, path).forEach(function (n) {
        if (!byName[n.name]) { byName[n.name] = {}; order.push(n.name); }
        byName[n.name][m.id] = n;
      });
    });

    if (!DATA.models.length) {
      main.innerHTML = html + '<div class="empty">No models found.</div>';
      return;
    }

    html += '<div class="card"><table><thead><tr>';
    html += '<th class="sortable" data-key="name">Task' + sortIndicator("name") + "</th>";
    DATA.models.forEach(function (m) {
      html += '<th class="sortable" data-key="' + esc(m.id) + '" title="' + esc(m.name) + '">' +
        esc(m.name) + sortIndicator(m.id) + "</th>";
    });
    html += "</tr></thead><tbody>";

    var rows = order.map(function (name) { return { name: name, nodes: byName[name] }; });
    sortRows(rows, function (r) {
      if (state.sortKey === "name") return displayName(r);
      var n = r.nodes[state.sortKey];
      if (!n) return null;
      return n.value === undefined ? null : n.value;
    });

    rows.forEach(function (r) {
      var drillable = DATA.models.some(function (m) { return hasChildren(r.nodes[m.id]); });
      html += '<tr class="' + (drillable ? "clickable" : "") + '" data-name="' + esc(r.name) + '">';
      html += '<td class="name">' + esc(displayName(r)) + (drillable ? '<span class="drill">▸</span>' : "") + "</td>";
      DATA.models.forEach(function (m) {
        var n = r.nodes[m.id];
        var tip = "";
        if (n && n.metrics) {
          var parts = Object.keys(n.metrics).map(function (k) { return k + ": " + fmt(n.metrics[k]); });
          if (parts.length) tip = ' title="' + esc(parts.join("\n")) + '"';
        }
        html += "<td" + tip + ">" + cellHtml(n ? n.value : null, group.color) + "</td>";
      });
      html += "</tr>";
    });
    html += "</tbody></table></div>";
    main.innerHTML = html;

    bindSortHeaders();
    main.querySelectorAll("tr.clickable").forEach(function (tr) {
      tr.addEventListener("click", function () {
        var name = tr.getAttribute("data-name");
        var segs = path.concat([name]).map(encodeURIComponent).join("/");
        location.hash = "#/group/" + encodeURIComponent(groupId) + "/" + segs;
      });
    });
  }

  function bindSortHeaders() {
    main.querySelectorAll("th.sortable").forEach(function (th) {
      th.addEventListener("click", function () { onSort(th.getAttribute("data-key")); });
    });
  }

  /* ---------- routing ---------- */
  function route() {
    var hash = location.hash || "#/";
    var parts = hash.replace(/^#\/?/, "").split("/").map(decodeURIComponent);
    if (parts[0] === "group" && parts[1]) {
      renderGroup(parts[1], parts.slice(2).filter(Boolean));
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
