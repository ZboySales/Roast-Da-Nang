{
  const S = window.SITE;
  const $ = (id) => document.getElementById(id);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const TAG = '<span class="tag">to confirm</span>';

  /* Line-drawn plate used inside empty photo slots */
  const plate = `<svg class="slot-art" viewBox="0 0 120 80" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2">
    <ellipse cx="60" cy="44" rx="34" ry="22"/><ellipse cx="60" cy="44" rx="23" ry="14" opacity=".6"/>
    <path d="M14 22v40M10 22v10a4 4 0 0 0 8 0V22"/><path d="M106 22c-5 4-5 16 0 20v20"/></svg>`;

  /* Reusable photo component: real image if supplied, otherwise a marked slot */
  function photo(src, alt, label, cls = "") {
    if (src) return `<img class="${cls}" src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
    return `<div class="slot ${cls}" role="img" aria-label="${esc(label || "Photo")} placeholder">${plate}<span class="slot-lab">${esc(label || "Photo")}<small>Owner's photo goes here</small></span></div>`;
  }

  /* Hero */
  $("heroMedia").innerHTML = S.hero.image
    ? `<img src="${esc(S.hero.image)}" alt="${esc(S.hero.imageAlt)}" fetchpriority="high">`
    : photo("", "", S.hero.slotLabel, "hero-slot");

  /* Owner introduction, styled as a letter */
  const o = S.owner;
  $("owner").innerHTML = `
    <div class="letter-photo">${photo(o.photo, o.name, "Owner portrait", "owner-img")}</div>
    <div class="letter-body">
      <p class="label dark">A word from the owner</p>
      ${o.intro ? `<blockquote>${esc(o.intro)}</blockquote>` : `<p class="letter-ph">A short introduction from the owner, in their own words: who they are, why they started Roast, and the dish they're proudest of. ${TAG}</p>`}
      <p class="sign">${o.name ? esc(o.name) : "Owner's name"}</p>
      <p class="sign-role">${o.role ? esc(o.role) : "Owner, Roast Da Nang"}</p>
    </div>`;

  /* Ticker of real dishes and sides */
  const tick = ["Hunter's Chicken", "Roast potatoes", "Proper gravy", "Garlic bread", "Home-cured honey ham", "Sage and onion stuffing", "Corn on the cob", "Garden peas"];
  const row = tick.map((t) => `<span>${esc(t)}</span><svg class="star" viewBox="0 0 10 10"><path d="M5 0l1.2 3.6H10L7 5.8l1.1 3.7L5 7.3 1.9 9.5 3 5.8 0 3.6h3.8z"/></svg>`).join("");
  $("ticker").innerHTML = row + row;

  /* Menu */
  const named = S.menu.flatMap((c) => c.items.filter((i) => i.status !== "placeholder"));
  const cats = [{ category: "All", items: named }, ...S.menu];
  $("menuTabs").innerHTML = cats.map((c, i) =>
    `<button role="tab" id="tab-${i}" aria-controls="panel-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(c.category)}</button>`).join("");

  const item = (it) => {
    if (it.status === "placeholder") {
      return `<li class="dish ph"><div class="dish-body"><h3>Dish to be confirmed</h3><p>Space for another dish from the owner's menu.</p></div></li>`;
    }
    const price = it.price ? esc(it.price) : `<span class="price-tbc">Price ${TAG}</span>`;
    return `<li class="dish">
      ${photo(it.image, it.name, it.name, "dish-img")}
      <div class="dish-body">
        <div class="dish-top"><h3>${esc(it.name)}</h3><span class="dots" aria-hidden="true"></span><span class="price">${price}</span></div>
        ${it.desc ? `<p>${esc(it.desc)}</p>` : `<p class="muted">Description ${TAG}</p>`}
      </div></li>`;
  };
  $("menuPanels").innerHTML = cats.map((c, i) =>
    `<div class="panel" role="tabpanel" id="panel-${i}" aria-labelledby="tab-${i}" ${i ? "hidden" : ""}><ul class="dishes">${c.items.map(item).join("")}</ul></div>`).join("");

  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const select = (t) => {
    tabs.forEach((b) => {
      const on = b === t;
      b.setAttribute("aria-selected", on);
      b.tabIndex = on ? 0 : -1;
      $(b.getAttribute("aria-controls")).hidden = !on;
    });
    t.focus({ preventScroll: true });
    t.scrollIntoView({ block: "nearest", inline: "nearest" });
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(t));
    t.addEventListener("keydown", (e) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (d) { e.preventDefault(); select(tabs[(i + d + tabs.length) % tabs.length]); }
    });
  });

  /* Gallery (images + video) */
  $("galGrid").innerHTML = S.gallery.map((g, i) => {
    const label = g.caption || "Food photograph";
    let media;
    if (g.type === "video") {
      media = g.src
        ? `<video src="${esc(g.src)}" ${g.poster ? `poster="${esc(g.poster)}"` : ""} controls preload="none" playsinline aria-label="${esc(g.alt)}"></video>`
        : `<div class="slot video" role="img" aria-label="Video placeholder"><span class="play" aria-hidden="true"></span><span class="slot-lab">${esc(label)}<small>Video slot, ready for a short clip</small></span></div>`;
      return `<figure class="tile ${esc(g.size)} reveal">${media}</figure>`;
    }
    media = g.src
      ? `<button class="tile-btn" data-i="${i}" aria-label="Open photo: ${esc(g.alt)}">${photo(g.src, g.alt, label)}</button>`
      : photo("", "", label);
    return `<figure class="tile ${esc(g.size)} reveal">${media}</figure>`;
  }).join("");

  const lb = $("lightbox");
  const pics = S.gallery.map((g, i) => [g, i]).filter(([g]) => g.type !== "video" && g.src);
  let cur = 0;
  const show = (k) => {
    cur = (k + pics.length) % pics.length;
    const g = pics[cur][0];
    $("lbBody").innerHTML = `<img src="${esc(g.src)}" alt="${esc(g.alt)}"><p>${esc(g.caption || "")}<span class="lb-count">${cur + 1} / ${pics.length}</span></p>`;
  };
  $("galGrid").addEventListener("click", (e) => {
    const b = e.target.closest(".tile-btn");
    if (!b) return;
    show(pics.findIndex(([, i]) => i === +b.dataset.i));
    lb.showModal();
    document.body.classList.add("lb-open");
  });
  $("lbClose").addEventListener("click", () => lb.close());
  $("lbPrev").addEventListener("click", () => show(cur - 1));
  $("lbNext").addEventListener("click", () => show(cur + 1));
  lb.addEventListener("close", () => document.body.classList.remove("lb-open"));
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.id === "lbBody") lb.close(); });
  lb.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(cur - 1);
    if (e.key === "ArrowRight") show(cur + 1);
  });
  let tx = null;
  lb.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
    tx = null;
  });

  /* Review, set like a pub notice */
  const rv = S.reviews || [];
  $("revBody").innerHTML = rv.map((r) => `<figure class="rev">
      <p class="label dark">From our customers</p>
      <div class="stars" role="img" aria-label="5 out of 5 stars">★★★★★</div>
      <blockquote>${esc(r.quote)}</blockquote>
      <figcaption><span class="rev-name">${esc(r.name)}</span><span class="rev-src">${esc(r.source)}</span></figcaption>
    </figure>`).join("") + (S.reviewSummary ? `<p class="rev-sum">${esc(S.reviewSummary)}</p>` : "");

  /* Ordering board */
  const L = S.links;
  const icons = {
    grab: '<path d="M4 15h3l2-6h7l2 6h2"/><circle cx="8" cy="17" r="2"/><circle cx="18" cy="17" r="2"/><path d="M12 9V5h3"/>',
    instagram: '<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".6" fill="currentColor"/>',
    facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',
    whatsapp: '<path d="M5 19l1.2-3.6A8 8 0 1 1 9 18.6z"/><path d="M9.5 9.5c.3 2 2 4 5 5"/>'
  };
  const ic = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${icons[k]}</svg>`;
  const channels = [
    { k: "grab", t: "GrabFood", d: "Delivered to your door, from 5pm", cta: "Order on GrabFood", main: true },
    { k: "instagram", t: "Instagram", d: "Message us to order", cta: "Message" },
    { k: "facebook", t: "Facebook", d: "Message us to order", cta: "Message" },
    { k: "whatsapp", t: "WhatsApp", d: L.whatsappDisplay ? esc(L.whatsappDisplay) : "Direct line for orders", cta: "Message" }
  ];
  $("orderGrid").innerHTML = channels.map((c) => {
    const url = L[c.k];
    const inner = `<span class="ol-ic">${ic(c.k)}</span>
      <span class="ol-name">${c.t}</span>
      <span class="ol-lead" aria-hidden="true"></span>
      <span class="ol-desc">${c.d}${url ? "" : ` ${TAG}`}</span>
      <span class="ol-cta">${url ? c.cta : "Coming soon"}<span aria-hidden="true">${url ? " →" : ""}</span></span>`;
    return `<li class="${c.main ? "main" : ""} ${url ? "" : "off"}">${url
      ? `<a href="${esc(url)}" target="_blank" rel="noopener">${inner}</a>`
      : `<div>${inner}</div>`}</li>`;
  }).join("");

  /* Location */
  const loc = S.location;
  $("plaque").innerHTML = `<div class="plaque-in"><span class="pl-top">${esc(loc.venue)}</span><span class="pl-main">${esc(loc.venueAddress.replace(/, Da Nang$/, ""))}</span><span class="pl-bot">Da Nang</span></div>`;
  const hours = loc.hours.length
    ? `<table class="hours"><tbody>${loc.hours.map(([d, h]) => `<tr><th scope="row">${esc(d)}</th><td>${esc(h)}</td></tr>`).join("")}</tbody></table>`
    : `Opening hours ${TAG}`;
  $("locInfo").innerHTML = `
    <dl class="loc-list">
      <div><dt>Delivery</dt><dd>${esc(loc.delivery)}</dd></div>
      <div><dt>Eat in</dt><dd>${esc(loc.venueNote)}</dd></div>
      <div><dt>Hours</dt><dd>${hours}</dd></div>
    </dl>
    ${loc.mapUrl ? `<a class="btn btn-green" href="${esc(loc.mapUrl)}" target="_blank" rel="noopener">Get directions</a>` : ""}`;

  /* Footer */
  $("footLoc").innerHTML = `<p>Delivery across Da Nang from 5pm<br>Eat in at ${esc(loc.venue)}, ${esc(loc.venueAddress)}</p>`;
  $("footContact").innerHTML = `<p>Message us on Instagram or Facebook${L.whatsappDisplay ? `<br>WhatsApp ${esc(L.whatsappDisplay)}` : ""}${S.email ? `<br>${esc(S.email)}` : ""}</p>`;
  $("footSocial").innerHTML = ["instagram", "facebook", "grab"].map((k) => {
    const n = { instagram: "Instagram", facebook: "Facebook", grab: "GrabFood" }[k];
    return L[k] ? `<li><a href="${esc(L[k])}" target="_blank" rel="noopener">${ic(k)}${n}</a></li>` : `<li><span class="off">${ic(k)}${n}</span></li>`;
  }).join("");
  $("yr").textContent = new Date().getFullYear();

  /* Mobile navigation */
  const btn = $("menuBtn"), nav = $("navLinks");
  const setNav = (open) => { btn.setAttribute("aria-expanded", open); document.body.classList.toggle("nav-open", open); };
  btn.addEventListener("click", () => setNav(btn.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setNav(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setNav(false); });

  /* Header shadow on scroll + hide mobile order bar while order section is visible */
  const header = document.querySelector(".nav");
  const onScroll = () => header.classList.toggle("scrolled", scrollY > 10);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const mo = document.querySelector(".mobile-order");
  const seen = new Map();
  const barObs = new IntersectionObserver((es) => {
    es.forEach((e) => seen.set(e.target, e.isIntersecting));
    mo.classList.toggle("hide", [...seen.values()].some(Boolean));
  });
  [document.querySelector(".hero .ctas"), $("order"), document.querySelector(".foot")].forEach((el) => barObs.observe(el));

  /* Gentle parallax on the full-bleed photo band */
  const band = document.querySelector(".photo-band img");
  if (band && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let ticking = false;
    const par = () => {
      const r = band.parentElement.getBoundingClientRect();
      const t = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)));
      band.style.transform = `translate3d(0, ${-t * 15}%, 0)`;
      ticking = false;
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(par); } }, { passive: true });
    par();
  }

  /* Subtle reveal animation */
  const rev = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); rev.unobserve(e.target); }
  }), { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".reveal").forEach((el) => rev.observe(el));
}
