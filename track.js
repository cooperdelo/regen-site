/* withregen.com: counts "Get the app" presses and how far people read, once each per page view, through Framer's own analytics.
   No cookies, nothing stored, no names or emails. Robots and our own automated checks are skipped. Names stay under 20: Framer's list shows 20. */
(() => {
  const h = location.hostname, D = document, sent = new Set();
  if (navigator.webdriver || !/(^|\.)withregen\.com$/.test(h) || window.__rgTrack) return;
  window.__rgTrack = 1;
  const send = (id, href, now) => {
    if (sent.has(id)) return; sent.add(id);
    try { (window.__framer_events = window.__framer_events || []).push(["published_site_click", { trackingId: id, href: href || null, nodeId: null, targetRoutePath: null, targetWebPageId: null, targetCollectionItemId: null, url: location.href, hostname: h, pathname: location.pathname }, now ? "eager" : "lazy"]); } catch {}
  };
  const home = location.pathname === "/", legal = /^\/(help|terms|privacy)\/?$/.test(location.pathname);
  addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a[href]"); if (!a) return;
    if (a.href.includes("apps.apple.com") && a.href.includes("6757136097")) { const m = /[?&]ct=lp-(hero|nav|steps|close|foot|stick)(&|$)/.exec(a.href); send(home ? "tap-" + (m ? m[1] : "other") : legal ? "tap-legal" : "tap-guide", a.href, 1); }
    else if (/^\/?#get$/.test(a.getAttribute("href"))) send("tap-show-code", null, 1);
  }, true);
  const start = () => {
    if (!("IntersectionObserver" in window)) return;
    const see = (el, id) => { if (!el) return; const o = new IntersectionObserver(v => { if (v.some(x => x.isIntersecting)) { o.disconnect(); send(id); } }, { rootMargin: "0px 0px -35% 0px" }); o.observe(el); };
    if (home) [[".eqp", "see-photos"], ["#looks", "see-looks"], ["#how", "see-how"], [".cmp", "see-compare"], [".qa", "see-questions"], ["#get", "see-get"]].forEach(([q, id]) => see(D.querySelector(q), id));
    else { const p = [...D.querySelectorAll("article p, article h2, article table, article li")]; if (p.length > 5) { see(p[p.length >> 1], "read-half"); see(p[p.length - 1], "read-end"); } }
  };
  const go = () => setTimeout(start, 1200);
  D.readyState === "complete" ? go() : addEventListener("load", go);
})();
