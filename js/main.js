(function () {
  "use strict";
  const D = SITE_DATA, P = D.profile;
  const $ = id => document.getElementById(id);
  const page = document.body.dataset.page;

  /* ---------- 共用小工具 ---------- */
  // 沒有內容或還是 TODO 的欄位，一律當成空白
  const val = s => { const t = s == null ? "" : String(s).trim(); return t.startsWith("TODO") ? "" : t; };
  const esc = s => val(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shown = list => list.filter(e => D.showDemo || !e.demo);
  const tag = e => (e.demo ? '<span class="nw">（示範）</span>' : "");
  const uniq = a => [...new Set(a)];
  const join = (list, sep) => list.map(esc).filter(Boolean).join(sep);
  // 標題換行時，讓（括號）與書名各自保持完整
  const heading = e => esc(e.title).replace(/^([^（]+)(（[^）]*）)?$/, (_, a, b) => `<span class="nw">${a}</span>${b ? `<span class="nw">${b}</span>` : ""}`) + tag(e);
  const paras = s => esc(s).split(/\n\s*\n/).map(p => `<p>${p.replace(/\n/g, "<br>")}</p>`).join("");
  const rows = list => list.filter(r => val(r[1])).map(r => `<div><dt>${r[0]}</dt><dd>${paras(r[1])}</dd></div>`).join("");
  const photo = (src, alt, ratio) => `<div class="ph ${ratio}">${val(src) ? `<img src="${esc(src)}" alt="${esc(alt)}">` : ""}</div>`;
  const out = url => `href="${esc(url)}"${/^https?:/.test(val(url)) ? ' target="_blank" rel="noopener"' : ""}`;
  const byDate = (a, b) => val(b.year).localeCompare(val(a.year)) || (+val(b.month) || 0) - (+val(a.month) || 0);
  const pageOf = id => D.pages.find(p => p.id === id);
  const still = matchMedia("(prefers-reduced-motion:reduce)");
  const hashId = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch (e) { return ""; } };
  const press = (box, on) => box.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b === on));
  const onScroll = []; // 捲動時要執行的動作

  // 照片讀不到時，只留素色框
  document.addEventListener("error", e => { if (e.target.closest && e.target.closest(".ph")) e.target.remove(); }, true);

  /* ---------- 導覽列 ---------- */
  function buildNav() {
    const nav = $("nav");
    const items = D.pages.filter(p => p.nav).map(p =>
      `<li><a href="${p.file}"${p.id === page ? ' aria-current="page"' : ""}><span>${esc(p.nav)}</span></a></li>`).join("");
    nav.innerHTML = `<a class="brand" href="${pageOf("home").file}"><img src="assets/icon-180.png" alt="" width="25" height="25">${esc(P.name)}</a>` +
      `<button class="menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-controls="menu">選單</button>` +
      `<ul id="menu">${items}<li><a href="#clinic"><span>門診資訊</span></a></li></ul>`;
    const btn = $("menuBtn");
    const set = open => { nav.classList.toggle("open", open); btn.setAttribute("aria-expanded", open); };
    btn.addEventListener("click", () => set(!nav.classList.contains("open")));
    document.addEventListener("click", e => { if (!nav.contains(e.target) || e.target.closest("#menu a")) set(false); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { set(false); btn.focus(); } });
    onScroll.push(() => nav.classList.toggle("scrolled", scrollY > 8));
  }

  /* ---------- 內頁頁首 ---------- */
  function buildHead() {
    const p = pageOf(page);
    $("pageHead").innerHTML = `<img src="assets/hero-mountains.jpeg" width="2688" height="1512" alt="淡彩遠山">` +
      `<div class="w"><h1>${esc(p.heading)}</h1><p>${esc(p.lead)}</p></div>`;
  }

  /* ---------- 頁尾＝門診資訊 ---------- */
  const ICON = {
    facebook: ["Facebook", '<path d="M14 21v-8h3l.5-3H14V8c0-1 .5-1.8 1.8-1.8H17.5V3.5C17 3.3 16 3.2 15 3.2c-2.5 0-4 1.5-4 4.2V10H8v3h3v8"/>'],
    instagram: ["Instagram", '<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.01"/>'],
    youtube: ["YouTube", '<rect x="2.5" y="5.5" width="19" height="13" rx="3.5"/><path d="M10.2 9.2v5.6L15 12z"/>'],
    line: ["LINE", '<path d="M12 2.8c5.8 0 10.3 3.6 10.3 8.1 0 3.9-4.6 7.2-10.3 10.6V19C6.2 19 1.7 15.4 1.7 10.9S6.2 2.8 12 2.8z"/><path d="M5.4 8.6v4.6h2.2M9.6 8.6v4.6M11.6 13.2V8.6l3 4.6V8.6M18.8 8.6h-2.2v4.6h2.2M16.6 10.9h2"/>'],
    email: ["Email", '<rect x="3" y="5.5" width="18" height="13"/><path d="M3 6l9 7 9-7"/>'],
  };
  function hoursTable(clinics) {
    const slots = clinics.flatMap(c => (c.schedule || []).map(s => ({ ...s, clinic: c }))).filter(s => val(s.day) && val(s.session));
    if (!slots.length) return '<p class="ask">門診時間請洽院所</p>';
    const days = ["一", "二", "三", "四", "五", "六"];
    // 同一時段若各院所時間不同，分成不同列
    const lines = ["早", "午", "晚"].flatMap(ses => {
      const times = uniq(slots.filter(s => s.session === ses).map(s => val(s.time))).sort();
      return (times.length ? times : [""]).map(time => ({ ses, time }));
    });
    const cell = (l, d) => slots.filter(s => s.session === l.ses && val(s.time) === l.time && s.day === d)
      .map(s => (clinics.length > 1 ? esc(s.clinic.shortName) || esc(s.clinic.name) : "看診") + (val(s.note) ? `<small>${esc(s.note)}</small>` : "")).join("<br>");
    return `<table class="hours"><caption class="sr">門診時間表</caption><thead><tr><th scope="col"><span class="sr">時段</span></th>` +
      days.map(d => `<th scope="col"><span class="sr">星期</span>${d}</th>`).join("") + "</tr></thead><tbody>" +
      lines.map(l => `<tr><th scope="row">${l.ses}${l.time ? `<small>${esc(l.time).replace(/([–~-])/, "$1<wbr>")}</small>` : ""}</th>${days.map(d => `<td>${cell(l, d)}</td>`).join("")}</tr>`).join("") +
      "</tbody></table>";
  }
  function buildFooter() {
    const clinics = shown(D.clinics), many = clinics.length > 1;
    const from = clinics.filter(c => val(c.scheduleFrom)).map(c => (many ? esc(c.shortName) + " " : "") + esc(c.scheduleFrom) + "起");
    const icons = D.social.filter(s => val(s.url) && ICON[s.type]).map(s => {
      const url = s.type === "email" && !/^mailto:/.test(s.url) ? "mailto:" + s.url : s.url;
      return `<li><a ${out(url)} aria-label="${ICON[s.type][0]}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[s.type][1]}</svg></a></li>`;
    }).join("");
    const places = clinics.map(c => `<address class="place">${esc(c.name)}${tag(c)}` +
      (val(c.address) ? `<br><span class="body">${esc(c.address)}</span>` : "") +
      (val(c.phone) ? `<br><a href="tel:${val(c.phone).replace(/[^\d+]/g, "")}">預約電話 ${esc(c.phone)}</a>` : "") + "</address>").join("");
    const booking = clinics.filter(c => val(c.bookingUrl)).map(c =>
      `<a class="book-btn" ${out(c.bookingUrl)}>線上掛號預約${many ? "｜" + (esc(c.shortName) || esc(c.name)) : ""}</a>`).join("");
    $("clinic").innerHTML =
      `<div class="w foot-in"><div><p class="foot-name">${esc(P.name)}<img class="seal" src="assets/seal.png" width="200" height="489" alt="「雨薇」朱文印章"></p>` +
      `<p class="tag">${esc(P.tagline)}</p><p class="body">${esc(P.footerIntro)}</p>` +
      `<ul class="at">${clinics.map(c => `<li>${esc(c.name)} <span class="muted">${esc(c.role)}</span>${tag(c)}</li>`).join("")}</ul>` +
      (icons && `<ul class="social">${icons}</ul>`) + "</div>" +
      `<div><div class="foot-h"><h2>門診資訊</h2><p class="muted">${uniq(from).join("、")}</p></div>${hoursTable(clinics)}${places}${booking}</div></div>` +
      `<div class="w"><div class="legal"><span>© ${new Date().getFullYear()} ${esc(P.name)}</span><span>${esc(D.legal.institution)}</span>` +
      `<span class="notice">${esc(D.legal.notice)}</span><a class="link" href="#top">返回頂端</a></div></div>`;
  }

  /* ---------- 首頁 ---------- */
  const tocItem = a => `<li><a href="${pageOf("articles").file}#${encodeURIComponent(a.id)}"><span class="d">${esc(a.date).replace(/-/g, ".")}</span>` +
    `<span class="muted">${esc(a.category)}</span><span class="t">${esc(a.title)}${tag(a)}</span></a></li>`;
  const articles = () => shown(D.articles).sort((a, b) => val(b.date).localeCompare(val(a.date)));
  const groupsOf = list => uniq(list.map(e => e.group)).map(g => [g, list.filter(e => e.group === g)]);

  function home() {
    $("heroTitle").textContent = pageOf("home").heading;
    $("heroText").innerHTML = `<p class="name">${esc(P.name)}</p><p class="tag">${esc(P.tagline)}</p><a class="link" href="#clinic">掛號預約</a>`;

    const mt = $("mountains");
    const fallback = () => { mt.hidden = true; $("mountainsFallback").removeAttribute("hidden"); };
    if (mt.complete && !mt.naturalWidth) fallback();
    else mt.addEventListener("error", fallback);
    onScroll.push(() => { // 視差最多 20px
      mt.style.transform = still.matches ? "" : `translateY(${(Math.min(1, scrollY / $("hero").offsetHeight) * 20).toFixed(1)}px)`;
    });

    $("intro").innerHTML = `<h2>醫師簡介</h2><div class="intro">${photo(P.portrait, P.name + "形象照", "r45")}<div><div class="body">${paras(P.intro)}</div>` +
      `<dl class="facts">${P.highlights.filter(h => val(h.text)).map(h => `<div><dt>${esc(h.label)}</dt><dd>${esc(h.text)}</dd></div>`).join("")}</dl></div></div>`;

    $("homeTreatments").innerHTML = `<h2>治療項目</h2><div class="cols">${groupsOf(shown(D.treatments)).map(([g, list]) =>
      `<div><h3>${esc(g)}</h3><ul class="lines">${list.map(t => `<li><a href="${pageOf("treatments").file}#${esc(t.id)}"><span class="t">${esc(t.name)}${tag(t)}</span><span class="muted">${esc(t.summary)}</span></a></li>`).join("")}</ul></div>`).join("")}</div>`;

    const latest = articles().slice(0, 3);
    if (latest.length) $("homeArticles").innerHTML = `<h2>衛教文章</h2><div><ul class="lines toc">${latest.map(tocItem).join("")}</ul><p class="more"><a class="link" href="${pageOf("articles").file}">所有文章</a></p></div>`;
    $("homeMore").innerHTML = moreLinks();
  }
  const moreLinks = () => ["publications", "lectures"].map(id => `<a class="link" href="${pageOf(id).file}">${esc(pageOf(id).nav)}</a>`).join("");

  /* ---------- 關於醫師 ---------- */
  function about() {
    $("bio").innerHTML = `<h2>簡介</h2><div class="bio"><div><div class="body">${paras(P.introLong)}</div><dl class="facts"><div><dt>專長</dt><dd>${join(P.specialties, "、")}</dd></div></dl></div>${photo(P.portrait, P.name + "形象照", "r45")}</div>`;

    const when = m => {
      const y = esc(m.year).replace(/^(\d{4})\s*(.*)$/, (_, n, rest) => `<i>${n}</i>${rest ? `<span>${rest}</span>` : ""}`);
      return y + [val(m.month) && val(m.month) + " 月", m.category].map(esc).filter(Boolean).map(s => `<span>${s}</span>`).join("");
    };
    $("timeline").innerHTML = `<h2>經絡年表</h2><div><ol class="tl" id="tl">${shown(D.milestones).map((m, i) =>
      `<li class="${esc(m.type)}" style="grid-row:${i + 1}/span 2"><p class="when">${when(m)}</p><h3>${heading(m)}</h3>${val(m.desc) ? `<p>${esc(m.desc)}</p>` : ""}</li>`).join("")}</ol>` +
      `<p class="more">${moreLinks()}</p></div>`;
    // 直線隨捲動由上往下長出，經過節點時填色
    const tl = $("tl"), items = [...tl.children];
    onScroll.push(() => {
      const h = tl.offsetHeight, end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      const tip = still.matches || end ? h : Math.max(0, Math.min(h, innerHeight * .66 - tl.getBoundingClientRect().top));
      tl.style.setProperty("--p", tip / h);
      items.forEach(li => li.classList.toggle("lit", li.offsetTop + 15 <= tip));
    });

    $("credentials").innerHTML = `<h2>專業資質</h2><div class="creds">${groupsOf(shown(D.credentials).filter(c => val(c.name))).map(([g, list]) =>
      `<div><h3>${esc(g)}</h3><ul>${list.map(c => `<li><div>${esc(c.name).replace(/ (\S+)$/, ' <span class="nw">$1</span>')}${tag(c)}</div><span class="muted">${esc(c.year) || esc(c.issuer)}</span></li>`).join("")}</ul></div>`).join("")}</div>`;
  }

  /* ---------- 治療項目 ---------- */
  function treatments() {
    $("treatmentList").innerHTML = groupsOf(shown(D.treatments)).map(([g, list]) => `<section class="sec"><h2>${esc(g)}</h2><div class="folds">${list.map(t => {
      const more = rows([["這是什麼", t.what], ["適合哪些情況", t.suitable], ["看診流程", t.process], ["注意事項", t.notes]]);
      const top = `<h3 class="t">${esc(t.name)}${tag(t)}</h3><p>${esc(t.summary)}</p>`;
      return more ? `<details class="fold" id="${esc(t.id)}"><summary class="treat">${top}<span class="act"></span></summary><dl class="panel body">${more}</dl></details>`
        : `<div class="fold treat" id="${esc(t.id)}">${top}</div>`;
    }).join("")}</div></section>`).join("");
    const open = () => { const t = $(hashId()); if (t && t.matches("details")) { t.open = true; t.scrollIntoView(); } };
    addEventListener("hashchange", open);
    open();
  }

  /* ---------- 衛教文章 ---------- */
  function articlesPage() {
    const all = articles(), list = $("list"), view = $("article"), title = document.title;
    if (!all.length) { list.innerHTML = '<p class="empty">文章整理中。</p>'; return; }
    const cats = uniq(all.map(a => val(a.category)).filter(Boolean));
    list.innerHTML = `<h2 class="sr">文章目錄</h2><div class="tabs" id="cats" role="group" aria-label="文章分類">` +
      ["", ...cats].map(c => `<button type="button" data-c="${esc(c)}" aria-pressed="${!c}">${esc(c) || "全部"}</button>`).join("") + '</div><ul class="lines toc" id="toc"></ul>';
    const fill = c => { $("toc").innerHTML = all.filter(a => !c || val(a.category) === c).map(tocItem).join(""); };
    fill("");
    $("cats").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { press($("cats"), b); fill(b.dataset.c); } });

    function route(first) {
      const id = hashId(), a = all.find(x => x.id === id);
      if (!a && !first && ["clinic", "top", "main"].includes(id)) return; // 頁內跳轉，不離開正在看的文章
      list.hidden = !!a;
      view.hidden = !a;
      document.title = a ? `${val(a.title)}｜${val(P.name)}` : title;
      if (a) {
        view.innerHTML = `<a class="link" href="#list">回文章列表</a><h2 id="articleTitle" tabindex="-1">${esc(a.title)}${tag(a)}</h2>` +
          `<p class="muted">${join([a.date.replace(/-/g, "."), a.category], "　")}</p><div class="body">${paras([a.summary, a.body].map(val).filter(Boolean).join("\n\n"))}</div>` +
          '<p class="end muted">本文為一般衛教資訊，不能取代看診。</p><a class="link" href="#list">回文章列表</a>';
        $("articleTitle").focus({ preventScroll: true });
      }
      if (a || !first) scrollTo({ top: 0, behavior: "instant" });
    }
    addEventListener("hashchange", () => route(false));
    route(true);
  }

  /* ---------- 著述 ---------- */
  function publications() {
    const books = shown(D.books).sort(byDate), papers = shown(D.papers).sort(byDate), talks = shown(D.conferences).sort(byDate);
    const work = (e, lines) => `<li><span class="d">${esc(e.year)}${val(e.month) ? `<small>${esc(e.month)} 月</small>` : ""}</span><div>` +
      (val(e.link) ? `<a class="t" ${out(e.link)}>${esc(e.title)}</a>` : `<span class="t">${esc(e.title)}</span>`) + tag(e) +
      lines.filter(Boolean).map(l => `<p class="body">${l}</p>`).join("") + "</div></li>";
    const tabs = [
      ["books", "專書與合著", books.length, () => `<ul class="books">${books.map((b, i) =>
        `<li><button type="button" data-i="${i}" aria-haspopup="dialog">${photo(b.cover, b.title + "書封", "r34")}<span class="t">${esc(b.title)}${tag(b)}</span><span class="muted">${join([b.year, b.role], "　")}</span>${val(b.chapters) ? `<span class="ch"><small>負責章節</small>${esc(b.chapters)}</span>` : ""}</button></li>`).join("")}</ul>`],
      ["papers", "期刊論文", papers.length, () => `<ul class="lines works">${papers.map(p =>
        work(p, [join([p.authors, p.role], "　"), join([p.journal, p.volume, p.pages], "，")])).join("")}</ul>`],
      ["conferences", "研討會發表", talks.length, () => `<ul class="lines works">${talks.map(c => work(c, [esc(c.event), join([c.place, c.format], "，")])).join("")}</ul>`],
    ].filter(t => t[2]);
    const box = $("works");
    if (!tabs.length) { box.innerHTML = '<p class="empty">著述整理中。</p>'; return; }
    box.innerHTML = `<div class="tabs" role="tablist" aria-label="著述分類">${tabs.map(t => `<button type="button" role="tab" id="tab-${t[0]}" aria-controls="panel-${t[0]}">${t[1]}</button>`).join("")}</div>` +
      tabs.map(t => `<div role="tabpanel" id="panel-${t[0]}" aria-labelledby="tab-${t[0]}">${t[3]()}</div>`).join("");
    const btns = [...box.querySelectorAll("[role=tab]")], panels = [...box.querySelectorAll("[role=tabpanel]")];
    const pick = i => {
      btns.forEach((b, k) => { b.setAttribute("aria-selected", k === i); b.tabIndex = k === i ? 0 : -1; });
      panels.forEach((p, k) => { p.hidden = k !== i; });
    };
    btns.forEach((b, i) => {
      b.addEventListener("click", () => pick(i));
      b.addEventListener("keydown", e => { // 左右鍵切換
        const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (step) { const n = (i + step + btns.length) % btns.length; pick(n); btns[n].focus(); }
      });
    });
    pick(0);

    // 書籍詳情：原生 dialog，Esc 可關閉，關閉後焦點回到原本的書
    const dlg = $("bookDialog");
    box.addEventListener("click", e => {
      const b = e.target.closest("[data-i]");
      if (!b) return;
      const k = books[b.dataset.i];
      dlg.innerHTML = `<button class="close" type="button">關閉</button><div class="book-in">${photo(k.cover, k.title + "書封", "r34")}<div><h2 id="bookTitle">${esc(k.title)}${tag(k)}</h2>` +
        `<p class="muted">${join([k.year, k.role], "　")}</p><dl class="body">${rows([["撰寫章節", k.chapters], ["出版社", k.publisher], ["ISBN", k.isbn], ["摘要", k.summary]])}</dl>` +
        (val(k.link) ? `<a class="link" ${out(k.link)}>書籍連結</a>` : "") + "</div></div>";
      dlg.showModal();
    });
    dlg.addEventListener("click", e => { if (e.target === dlg || e.target.closest(".close")) dlg.close(); });
  }

  /* ---------- 講席名錄 ---------- */
  function lectures() {
    const all = shown(D.lectures).sort(byDate), real = D.lectures.filter(l => !l.demo && !l.course);
    // 統計只算真實資料
    const units = uniq(real.filter(l => ["公會", "學會"].includes(l.unitType)).map(l => val(l.unit)).filter(Boolean)).length;
    const years = val(P.teachingSince) ? new Date().getFullYear() - P.teachingSince : 0;
    const stats = [["累積演講場次", real.length, "場"], ["受邀公會與學會", units, "個"], ["授課年資", years, "年"]].filter(s => s[1] > 0);
    if (stats.length) $("stats").innerHTML = `<dl>${stats.map(s => `<div><dt>${s[0]}</dt><dd>${s[1]}<small>${s[2]}</small></dd></div>`).join("")}</dl>`;

    const photos = shown(D.photos).filter(p => val(p.src) || p.demo);
    if (photos.length) $("photos").innerHTML = `<h2>講席掠影</h2><ul class="wall">${photos.map(p => `<li>${photo(p.src, p.alt, "r32")}${val(p.caption) || p.demo ? `<span class="muted">${esc(val(p.caption) || p.alt)}${tag(p)}</span>` : ""}</li>`).join("")}</ul>`;

    if (!all.length) { $("roll").innerHTML = '<p class="empty">名錄整理中。</p>'; return; }
    const types = [["全部", null], ["公會", ["公會"]], ["醫學會", ["學會"]], ["學校與公部門", ["學校", "政府單位"]]];
    $("roll").innerHTML = `<div class="tools"><div class="tabs" id="types" role="group" aria-label="單位性質">${types.map((t, i) => `<button type="button" data-i="${i}" aria-pressed="${!i}">${t[0]}</button>`).join("")}</div>` +
      '<input class="search" id="q" type="search" placeholder="搜尋單位、講題或主題" aria-label="搜尋單位、講題或主題"></div><p class="sr" id="count" role="status"></p><div id="years"></div>';
    let type = null;
    function fill() {
      const q = $("q").value.trim().toLowerCase(), active = !!(type || q);
      const hit = all.filter(l => (!type || type.includes(l.unitType)) && (!q || [l.year, l.unit, l.topic, l.theme].map(val).join(" ").toLowerCase().includes(q)));
      $("count").textContent = active ? `符合 ${hit.length} 項` : "";
      $("years").innerHTML = hit.length ? `<div class="folds">${uniq(hit.map(l => val(l.year))).map((y, i) => {
        const list = hit.filter(l => val(l.year) === y);
        const one = list.length === 1; // 只有一筆的年份直接顯示，不收合
        return `${one ? '<div class="fold"><div class="year">' : `<details class="fold"${active || i < 2 ? " open" : ""}><summary class="year">`}<h2>${esc(y).replace(/^(\d{4})\s*(\D+)$/, "$1<small>$2</small>") || "年份未填"}</h2><span class="muted">${list.every(l => l.course) ? `授課 ${list.length} 門` : `${list.length} 場`}</span>${one ? "</div>" : '<span class="act"></span></summary>'}<ul class="roll">${list.map(l =>
          `<li><span class="muted">${val(l.month) ? esc(l.month) + " 月" : l.course ? "授課" : ""}</span><span>${esc(l.unit)}${tag(l)}</span><span class="body">${esc(l.topic)}</span><span class="muted">${esc(l.theme)}</span></li>`).join("")}</ul>${one ? "</div>" : "</details>"}`;
      }).join("")}</div>` : '<p class="empty">沒有符合的項目。</p>';
    }
    $("types").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { press($("types"), b); type = types[b.dataset.i][1]; fill(); } });
    $("q").addEventListener("input", fill);
    fill();
  }

  /* ---------- 啟動 ---------- */
  buildNav();
  buildFooter();
  if (page !== "home") buildHead();
  ({ home, about, treatments, articles: articlesPage, publications, lectures })[page]();
  const run = () => onScroll.forEach(f => f());
  addEventListener("scroll", run, { passive: true });
  addEventListener("resize", run);
  still.addEventListener("change", run);
  run();
})();
