/*
 * English / Tagalog language toggle.
 * Adds a slim bar at the very top of every page with "English | Tagalog".
 * Translations live in lang-tl.js (window.AGE_TL). The choice is remembered
 * in localStorage so it carries across pages and visits.
 */
(() => {
  const TL = window.AGE_TL || {};
  const KEY = "age-lang";
  const ATTRS = ["alt", "placeholder", "aria-label", "title"];
  const SKIP = /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/;
  const norm = (s) => s.replace(/\s+/g, " ").trim();

  // Remember originals so switching back to English is exact.
  const textOrig = new Map();   // Text node -> original string
  const attrOrig = new Map();   // Element -> {attr: original}
  let titleOrig = null;
  let current = "en";
  let observer = null;

  function translateText(node) {
    const raw = node.nodeValue;
    const key = norm(raw);
    if (!key || !TL[key] || TL[key] === key) return;
    if (!textOrig.has(node)) textOrig.set(node, raw);
    const lead = raw.match(/^\s*/)[0];
    const trail = raw.match(/\s*$/)[0];
    node.nodeValue = lead + TL[key] + trail;
  }

  function translateAttrs(el) {
    ATTRS.forEach((a) => {
      const v = el.getAttribute(a);
      if (!v) return;
      const t = TL[norm(v)];
      if (!t) return;
      const saved = attrOrig.get(el) || {};
      if (!(a in saved)) saved[a] = v;
      attrOrig.set(el, saved);
      el.setAttribute(a, t);
    });
  }

  function walk(root) {
    if (root.nodeType === 3) {
      if (!SKIP.test(root.parentNode && root.parentNode.nodeName)) translateText(root);
      return;
    }
    if (root.nodeType !== 1 || SKIP.test(root.nodeName) || root.closest(".lang-bar, .age-lang")) return;
    translateAttrs(root);
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => {
        if (n.nodeType === 1) return SKIP.test(n.nodeName) || (n.classList.contains("lang-bar") || n.classList.contains("age-lang")) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    let n;
    while ((n = tw.nextNode())) {
      if (n.nodeType === 3) translateText(n);
      else translateAttrs(n);
    }
  }

  function toTagalog() {
    if (titleOrig === null) titleOrig = document.title;
    if (TL[norm(titleOrig)]) document.title = TL[norm(titleOrig)];
    walk(document.body);
    // Some text is changed by scripts after load (benefit panel, "View definition").
    observer = new MutationObserver((muts) => {
      muts.forEach((m) => {
        if (m.type === "characterData") translateText(m.target);
        m.addedNodes && m.addedNodes.forEach((n) => walk(n));
      });
    });
    observer.observe(document.body, { subtree: true, childList: true, characterData: true });
    document.documentElement.lang = "tl";
  }

  function toEnglish() {
    if (observer) { observer.disconnect(); observer = null; }
    textOrig.forEach((orig, node) => {
      // If a script changed the text since, keep the script's English value.
      if (node.isConnected && TL[norm(orig)] && norm(node.nodeValue) === TL[norm(orig)]) node.nodeValue = orig;
    });
    textOrig.clear();
    attrOrig.forEach((saved, el) => Object.keys(saved).forEach((a) => el.setAttribute(a, saved[a])));
    attrOrig.clear();
    if (titleOrig !== null) document.title = titleOrig;
    document.documentElement.lang = "en";
  }

  function setLang(lang, save) {
    if (lang === current) return;
    current = lang;
    if (lang === "tl") toTagalog(); else toEnglish();
    if (save) { try { localStorage.setItem(KEY, lang); } catch (e) {} }
    document.querySelectorAll(".lang-bar button, .age-lang button").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
  }

  // ----- The switch: inside the shared header if present, else a top bar -----
  const slot = document.querySelector(".age-lang");
  let bar = slot;
  if (!slot) {
    const style = document.createElement("style");
    style.textContent =
      ".lang-bar{background:#063F3F;color:#E0F8F3;font:600 12px/1 Inter,Arial,sans-serif;display:flex;justify-content:flex-end;align-items:center;gap:4px;padding:6px clamp(16px,5vw,84px)}" +
      ".lang-bar button{background:transparent;color:inherit;border:1px solid rgba(224,248,243,.35);border-radius:999px;padding:5px 11px;font:inherit;cursor:pointer}" +
      ".lang-bar button[aria-pressed=true]{background:#E0F8F3;color:#063F3F}";
    document.head.appendChild(style);
    bar = document.createElement("div");
    bar.className = "lang-bar";
    bar.setAttribute("role", "group");
    bar.setAttribute("aria-label", "Language");
    document.body.insertBefore(bar, document.body.firstChild);
  }
  bar.innerHTML =
    '<button type="button" data-lang="en" lang="en" aria-pressed="true" title="English">EN</button>' +
    '<button type="button" data-lang="tl" lang="tl" aria-pressed="false" title="Tagalog">TL</button>';
  bar.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-lang]");
    if (b) setLang(b.dataset.lang, true);
  });

  let saved = "en";
  try { saved = localStorage.getItem(KEY) || "en"; } catch (e) {}
  if (saved === "tl") setLang("tl", false);
})();
