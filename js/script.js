(() => {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const root = document.documentElement;

  /* Header */
  const top = $("[data-top]");
  const onScroll = () => {
    const room = root.scrollHeight - window.innerHeight;
    top.style.setProperty("--read", room > 0 ? Math.min(1, window.scrollY / room).toFixed(4) : 0);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const toggle = $(".top__toggle");
  const menu = $("#menu");
  const setMenu = (open) => {
    root.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  toggle.addEventListener("click", () => setMenu(!root.classList.contains("menu-open")));
  menu.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));
  document.addEventListener("click", (e) => { if (root.classList.contains("menu-open") && !e.target.closest(".top__bar")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && root.classList.contains("menu-open")) { setMenu(false); toggle.focus(); }
  });
  window.matchMedia("(min-width: 1024px)").addEventListener("change", () => setMenu(false));

  /* One search, used in every example on the page */
  const FALLBACK = "emergency plumber near me";
  let query = FALLBACK;
  const clean = (s) => s.replace(/\s+/g, " ").trim().slice(0, 44) || FALLBACK;
  const core = (s) => s.replace(/\s*\bnear me\b\s*/i, " ").trim() || s;
  const title = (s) => core(s).replace(/(^|\s)(\S)/g, (m, a, b) => a + b.toUpperCase());
  const slug = (s) => core(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 34) || "your-service";
  const fill = (sel, text) => $$(sel).forEach((el) => { el.textContent = text; });
  const setQuery = (raw) => {
    query = clean(raw);
    fill("[data-q]", query);
    fill("[data-q-title]", title(query));
    fill("[data-q-slug]", slug(query));
    fill("[data-q-core]", core(query));
    writeBrief();
  };

  const ask = $("[data-ask]");
  const input = $("[data-q-input]", ask);
  input.addEventListener("input", () => setQuery(input.value));
  input.addEventListener("focus", () => input.select());
  ask.addEventListener("submit", (e) => {
    e.preventDefault();
    input.blur();
    $("#services").scrollIntoView();
  });

  /* Contact message */
  const brief = $("[data-brief]");
  const biz = $("#biz");
  const list = (a) => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`);
  const msgBox = $("[data-msg]");
  let typed = false; // once the visitor edits the message, leave their words alone
  function writeBrief() {
    const needs = $$("input[name=need]:checked", brief).map((i) => i.value);
    if (!typed) {
      const name = biz.value.trim();
      let msg = needs.length ? `Hi Asif, I need help with ${list(needs)}` : "Hi Asif, I would like to talk about my marketing";
      msg += name ? ` for ${name}.` : ".";
      if (query !== FALLBACK) msg += ` My customers search for "${query}".`;
      msgBox.value = msg;
    }
    const text = encodeURIComponent(msgBox.value.trim());
    $("[data-wa]").href = `https://wa.me/8801614021914?text=${text}`;
    $("[data-mail]").href = `mailto:asifiqbal.gads@gmail.com?subject=${encodeURIComponent(needs.length ? `Help with ${list(needs)}` : "Website enquiry")}&body=${text}`;
  }
  msgBox.addEventListener("input", () => { typed = msgBox.value.trim() !== ""; });
  brief.addEventListener("input", writeBrief);
  brief.addEventListener("submit", (e) => { e.preventDefault(); $("[data-wa]").click(); });
  $$("[data-need]").forEach((a) => a.addEventListener("click", () => {
    const want = a.dataset.need.toLowerCase();
    $$("input[name=need]", brief).forEach((i) => { i.checked = i.value.toLowerCase() === want; });
    writeBrief();
  }));
  setQuery(input.value);

  /* Certificates */
  const certs = $$(".cert");
  const wide = window.matchMedia("(min-width: 1024px)");
  certs.forEach((c) => $(".cert__tab", c).addEventListener("click", () => {
    const shut = !wide.matches && c.classList.contains("is-open");
    certs.forEach((o) => {
      const on = o === c && !shut;
      o.classList.toggle("is-open", on);
      $(".cert__tab", o).setAttribute("aria-expanded", String(on));
    });
  }));
  wide.addEventListener("change", () => { if (wide.matches && !$(".cert.is-open")) $(".cert__tab", certs[0]).click(); });

  const box = $(".lightbox");
  const boxImg = $("img", box);
  $$("[data-lightbox]").forEach((a) => a.addEventListener("click", (e) => {
    if (typeof box.showModal !== "function" || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    boxImg.src = a.href;
    boxImg.alt = `${a.dataset.title}, full certificate`;
    $("#lightbox-title").textContent = a.dataset.title;
    box.showModal();
  }));
  $("button", box).addEventListener("click", () => box.close());
  box.addEventListener("click", (e) => { if (e.target === box) box.close(); });

  /* What is on screen */
  const scenes = $$("[data-scene]");
  const dock = $("[data-dock]");
  const floatBtn = $(".float");
  if ("IntersectionObserver" in window) {
    const play = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.closest("[data-scene]").classList.add("is-on"); play.unobserve(e.target); }
    }), { rootMargin: "0px 0px -28% 0px" });
    scenes.forEach((s) => play.observe($(".scene__visual", s)));

    const seen = new Map();
    const dockWatch = new IntersectionObserver((es) => {
      es.forEach((e) => seen.set(e.target, e.isIntersecting));
      const on = ![...seen.values()].some(Boolean);
      dock.classList.toggle("is-on", on);
      floatBtn.classList.toggle("is-on", on);
    });
    [$(".hero .actions"), $(".ask"), $("#contact"), $(".foot")].forEach((el) => dockWatch.observe(el));

    const links = $$(".top__nav > a");
    const spy = new IntersectionObserver((es) => es.forEach((e) => {
      const link = links.find((l) => l.hash === `#${e.target.id}`);
      if (e.isIntersecting) link.setAttribute("aria-current", "true"); else link.removeAttribute("aria-current");
    }), { rootMargin: "-45% 0px -54% 0px" });
    links.forEach((l) => spy.observe($(l.hash)));
  } else {
    scenes.forEach((s) => s.classList.add("is-on"));
    floatBtn.classList.add("is-on");
  }
  window.addEventListener("beforeprint", () => scenes.forEach((s) => s.classList.add("is-on")));

  $("#year").textContent = String(new Date().getFullYear());
})();
