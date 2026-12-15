/* All content lives in data/portfolio.json. Edit that file, not this one. */
let D, CERTS = [], FEATURES = [];
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const get = (o, p) => p.split(".").reduce((a, k) => a && a[k], o) || "";
const ph = (n, t) => Array.from({ length: n }, () => `<div>${t}</div>`).join("");
const imgs = (arr, alt) => arr.map((s, i) => `<img src="${esc(s)}" alt="${esc(alt)} ${i + 1}" loading="lazy">`).join("");
const initials = n => { const w = n.split(/[\s-]+/); return w.length > 1 ? w.filter(x => /^[A-Za-z]/.test(x)).slice(0, 3).map(x => x[0].toUpperCase()).join("") : n.slice(0, 2); };
const links = p => (p.repo || p.demo) ? `<p class="lk">${p.repo ? `<a href="${esc(p.repo)}" target="_blank" rel="noopener">Source code</a>` : ""}${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener">Live demo</a>` : ""}</p>` : "";

async function load() {
  try { const r = await fetch("data/portfolio.json?v=" + Date.now(), { cache: "no-store" }); if (!r.ok) throw 0; D = await r.json(); build(); }
  catch (e) { console.error(e); $("#dataerr").hidden = false; }
}

function build() {
  document.title = D.site.title; const md = $('meta[name="description"]'); if (md) md.content = D.site.description;
  $$("[data-b]").forEach(el => { const v = get(D, el.dataset.b); if (v) el.textContent = v; });
  $$("[data-bh]").forEach(el => { const v = get(D, el.dataset.bh); if (v) el.innerHTML = esc(v).replace(/\n/g, "<br>"); });
  if (D.person.portrait) $("#portraitImg").src = D.person.portrait;
  $("#yr").textContent = new Date().getFullYear();
  $("#interests").innerHTML = (D.about.interests || []).map(t => `<li>${esc(t)}</li>`).join("");
  $("#timeline").innerHTML = D.education.map(e => `<div class="it rv"><small>${esc(e.period)}</small><h3>${esc(e.title)}</h3><p>${esc(e.institution)}</p>${e.note ? `<p>${esc(e.note)}</p>` : ""}</div>`).join("");

  const F = D.featuredProject; FEATURES = F.features;
  const nm = F.name.split(" "); $("#jcTitle").innerHTML = `${esc(nm[0])}${nm.length > 1 ? " <b>" + esc(nm.slice(1).join(" ")) + "</b>" : ""}`;
  $("#jcTag").textContent = F.tagline; $("#jcLabel").textContent = "FEATURED PROJECT" + (F.label ? " · " + F.label.toUpperCase() : "");
  $("#jcOverview").textContent = F.overview; $("#jcProblem").textContent = F.problem; $("#jcSolution").textContent = F.solution; $("#jcNote").textContent = F.disclaimer || "";
  $("#jcTech").innerHTML = F.technologies.map(t => `<li>${esc(t)}</li>`).join("");
  $("#jcFeat").innerHTML = F.features.map(f => `<li>${esc(f[0])}</li>`).join("");
  $("#fnav").innerHTML = F.features.map((f, i) => `<button role="tab" data-i="${i}">${esc(f[0])}</button>`).join("");
  $$(".phone .scr").forEach((s, i) => { if (F.screenshots[i]) s.innerHTML = `<img src="${esc(F.screenshots[i])}" alt="${esc(F.name)} screenshot ${i + 1}">`; });
  if (F.adminScreenshot) $(".lscr").innerHTML = `<img src="${esc(F.adminScreenshot)}" alt="${esc(F.name)} admin portal">`;
  if (F.video) $("#video").innerHTML = `<video src="${esc(F.video)}" controls playsinline preload="none" style="width:100%;border-radius:16px"></video>`;

  const card = p => `<details class="rv"><summary><span>${esc(p.title)}<small>${esc(p.subtitle || "")}</small></span><span class="status">${esc(p.status || "")}</span></summary><div class="dbody"><h4>Summary</h4><p>${esc(p.description)}</p>${p.objectives ? `<h4>Objectives</h4><p>${esc(p.objectives)}</p>` : ""}${(p.technologies || []).length ? `<h4>Technologies</h4><ul class="chips">${p.technologies.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}${p.screenshots && p.screenshots.length ? `<h4>Screenshots</h4><div class="shots">${imgs(p.screenshots, p.title)}</div>` : ""}${links(p)}</div></details>`;
  const grp = {}; D.projects.forEach(p => { const g = p.category || "Projects"; (grp[g] = grp[g] || []).push(p); });
  $("#others").innerHTML = Object.entries(grp).map(([g, ps]) => `<h3 class="grp rv">${esc(g)}</h3>` + ps.map(card).join("")).join("");
  $("#skillGrid").innerHTML = D.skills.map((s, i) => { const o = typeof s === "string" ? { name: s } : s; return `<div class="sk rv" tabindex="0" style="animation-delay:${(i % 5) * -1}s">${o.icon ? `<img src="${esc(o.icon)}" alt="">` : `<b>${esc(initials(o.name))}</b>`}<span>${esc(o.name)}</span></div>`; }).join("");

  $("#achList").innerHTML = (D.achievements || []).map(a => `<details class="rv ach"><summary><span>${esc(a.title)}<small>${esc(a.date || "")}</small></span></summary><div class="dbody"><p>${esc(a.description || "")}</p>${a.image ? `<img src="${esc(a.image)}" alt="${esc(a.title)}" loading="lazy">` : ""}</div></details>`).join("");
  CERTS = D.certificates || [];
  $("#gallery").innerHTML = CERTS.map((c, i) => `<button class="cert rv" data-i="${i}" aria-label="Open ${esc(c.title)}">${c.image ? `<img src="${esc(c.image)}" alt="${esc(c.title)}" loading="lazy">` : esc(c.title) + "<br><small>Placeholder</small>"}</button>`).join("");

  if (!(D.achievements || []).length && !CERTS.length) $("#achList").innerHTML = '<p class="lead rv">Certificates and achievements will be added here soon.</p>';
  $("#leadGrid").innerHTML = '<div class="lead-grid">' + D.leadership.map(l => `<div class="${l.photos && l.photos.length ? "grid2" : ""}"><div class="glass rv"><h3>${esc(l.title)}</h3><p>${esc(l.description)}</p><ul class="chips">${(l.skills || []).map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>${l.photos && l.photos.length ? `<div class="photos rv">${imgs(l.photos, l.title)}</div>` : ""}</div>`).join("") + "</div>";

  const C = D.contact, cl = [], digits = (C.phone || "").replace(/[^\d]/g, "");
  if (C.email) cl.push(`<a class="btn mag primary" href="mailto:${esc(C.email)}">Email Me</a>`);
  if (digits) { cl.push(`<a class="btn mag" href="tel:+${digits}">Call</a>`); cl.push(`<a class="btn mag" href="https://wa.me/${digits}" target="_blank" rel="noopener">WhatsApp</a>`); }
  const soon = n => `<span class="btn soon" aria-disabled="true">${n} <small>Coming soon</small></span>`;
  cl.push(C.linkedin ? `<a class="btn mag" href="${esc(C.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>` : soon("LinkedIn"));
  cl.push(C.github ? `<a class="btn mag" href="${esc(C.github)}" target="_blank" rel="noopener">GitHub</a>` : soon("GitHub"));
  (C.social || []).forEach(s => cl.push(`<a class="btn mag" href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`));
  $("#contactLinks").innerHTML = cl.join("");
  const info = [["Email", C.email], ["Phone", C.phoneDisplay || C.phone], ["Location", C.location], ["Availability", C.internship]].filter(x => x[1]);
  $("#contactInfo").innerHTML = info.map(x => `<li><small>${x[0]}</small>${esc(x[1])}</li>`).join("");

  const rb = $("#resumeBox"), rp = D.resume;
  rb.innerHTML = "<p>Checking résumé…</p>";
  fetch(rp, { method: "HEAD" }).then(r => { if (!r.ok) throw 0;
    rb.innerHTML = `<div class="btns" style="margin-top:0"><a class="btn mag primary" href="${esc(rp)}" target="_blank" rel="noopener">View Résumé</a><a class="btn mag" href="${esc(rp)}" download>Download Résumé</a></div>${D.resumePreview ? `<a class="sheet" href="${esc(rp)}" target="_blank" rel="noopener" aria-label="Open résumé PDF"><img src="${esc(D.resumePreview)}" alt="Résumé of Eashwaran Maheswaran" loading="lazy" onerror="this.parentNode.remove()"></a>` : ""}`;
  }).catch(() => { rb.innerHTML = "<h3>Coming Soon</h3><p>My résumé is being finalised and will be available here shortly.</p>"; });
}

/* Lightbox */
const lb = $("#lightbox");
$("#gallery").addEventListener("click", e => { const b = e.target.closest(".cert"); if (!b) return; const c = CERTS[b.dataset.i];
  $("#lbBody").innerHTML = c.image ? `<img src="${esc(c.image)}" alt="${esc(c.title)}">` : `<div class="lbph"><h3>${esc(c.title)}</h3><p>Add your image to assets/certificates/ and set it in data/portfolio.json.</p></div>`; lb.hidden = false; $("#lbClose").focus(); });
const closeLb = () => { lb.hidden = true; };
$("#lbClose").onclick = closeLb; lb.addEventListener("click", e => { if (e.target === lb) closeLb(); }); addEventListener("keydown", e => { if (e.key === "Escape") closeLb(); });

/* Mobile menu */
const burger = $("#burger"), menu = $("#menu");
const setMenu = o => { menu.classList.toggle("open", o); burger.setAttribute("aria-expanded", o); document.body.style.overflow = o ? "hidden" : ""; };
burger.onclick = () => setMenu(!menu.classList.contains("open"));
$$("#menu a").forEach(a => a.addEventListener("click", () => { setMenu(false); skipIntro(); }));

/* ---- Intro + hero ---- */
const intro = $("#intro");
let introTl;
function revealHero() {
  if (reduce || !window.gsap) { $$(".h-in").forEach(e => e.style.opacity = 1); return; }
  gsap.from(".h-in", { y: 40, opacity: 0, duration: 1.1, stagger: .14, ease: "power3.out", clearProps: "transform" });
  gsap.from("#portrait", { scale: 1.08, filter: "brightness(0)", duration: 1.8, ease: "power2.out" });
}
function endIntro(first) { if (intro.dataset.done) return; intro.dataset.done = 1; sessionStorage.setItem("em-intro", "1");
  if (introTl) introTl.kill();
  if (reduce || !window.gsap) { intro.remove(); revealHero(); return; }
  gsap.to(intro, { opacity: 0, duration: .7, onComplete: () => { intro.remove(); } }); revealHero(); }
function skipIntro() { if (intro.isConnected) endIntro(); }
$("#skipIntro").onclick = skipIntro;

function boot0() {
  if (!window.gsap || !window.ScrollTrigger) { intro.remove(); $$(".h-in").forEach(e => e.style.opacity = 1); return; }
  gsap.registerPlugin(ScrollTrigger);
  if (reduce || sessionStorage.getItem("em-intro")) { intro.remove(); revealHero(); }
  else {
    document.body.style.overflow = "hidden";
    introTl = gsap.timeline({ onComplete: () => { document.body.style.overflow = ""; endIntro(); } })
      .to(".beam", { left: "120%", duration: 1.6, ease: "power2.inOut" })
      .to(".in-em", { opacity: 1, duration: 1, ease: "power2.out" }, .5)
      .from(".in-em", { letterSpacing: ".3em", duration: 1.4, ease: "power3.out" }, .5)
      .to(".in-sm", { opacity: 1, duration: .8 }, 1.4)
      .to({}, { duration: .7 });
    const rel = () => { document.body.style.overflow = ""; }; $("#skipIntro").addEventListener("click", rel);
  }
  scrollFx();
}

/* ---- Scroll effects ---- */
function scrollFx() {
  /* split text */
  $$(".split").forEach(el => { const frag = document.createDocumentFragment();
    [...el.childNodes].forEach(n => { if (n.nodeName === "BR") frag.append(n); else n.textContent.split(/(\s+)/).forEach(w => { if (!w.trim()) frag.append(" "); else { const o = document.createElement("span"); o.className = "w"; o.innerHTML = `<span>${w}</span>`; frag.append(o); } }); });
    el.textContent = ""; el.append(frag); el.setAttribute("aria-label", el.textContent);
    if (reduce) return;
    gsap.from($$(".w>span", el), { yPercent: 110, rotate: 4, duration: 1, stagger: .06, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 88%" } }); });
  if (!reduce) $$(".rv").forEach(el => gsap.from(el, { y: 50, opacity: 0, duration: .9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 92%" } }));

  gsap.to("#progress", { scaleX: 1, ease: "none", scrollTrigger: { scrub: .2, start: 0, end: "max" } });
  $$("#menu a").forEach(a => { const t = $(a.getAttribute("href")); if (!t) return;
    ScrollTrigger.create({ trigger: t, start: "top 55%", end: "bottom 55%", onToggle: s => a.classList.toggle("on", s.isActive) }); });

  /* Portrait parallax (scroll + mouse) */
  if (!reduce) {
    gsap.to("#portrait", { yPercent: 14, scale: .92, ease: "none", scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: true } });
    if (fine) { const px = gsap.quickTo("#portrait img", "x", { duration: .8 }), py = gsap.quickTo("#portrait img", "y", { duration: .8 });
      addEventListener("pointermove", e => { px((e.clientX / innerWidth - .5) * -26); py((e.clientY / innerHeight - .5) * -18); }); }
  }

  /* JOM CLEAN pinned cinematic */
  const phones = $$(".phone"), chips = $$(".stage .chip"), cap = $("#jcCaption"), btns = $$("#fnav button");
  let cur = -1;
  const setF = i => { if (i === cur) return; cur = i; btns.forEach((b, j) => { b.classList.toggle("on", j === i); b.setAttribute("aria-selected", j === i); }); cap.textContent = (FEATURES[i] || [])[1] || ""; };
  setF(0);
  const sp = () => innerWidth < 600 ? 62 : innerWidth < 900 ? 130 : 230;
  if (reduce) { phones.forEach((p, i) => gsap.set(p, { x: (i - 1) * sp() })); }
  else {
    gsap.set(phones, { x: 0, scale: .8, rotationY: 0 }); gsap.set(chips, { opacity: 0, scale: .6 });
    const tl = gsap.timeline({ scrollTrigger: { trigger: ".jc", start: "top top", end: "+=260%", pin: ".jc-pin", scrub: .8, invalidateOnRefresh: true,
      onUpdate: s => setF(Math.min(FEATURES.length - 1, Math.floor(s.progress * FEATURES.length))) } });
    tl.to(phones, { x: i => (i - 1) * sp(), rotationY: i => (i - 1) * -22, scale: 1, duration: 1, ease: "power2.out" })
      .to(chips, { opacity: 1, scale: 1, stagger: .15, duration: .4 }, .6)
      .to(phones, { rotationY: i => 360 + (i - 1) * -10, y: i => (i === 1 ? -14 : 8), duration: 2, ease: "none" })
      .to(phones, { x: 0, rotationY: 360, scale: .9, duration: 1, ease: "power2.inOut", stagger: 0 });
    gsap.from(".jc-title", { yPercent: 40, opacity: 0, scrollTrigger: { trigger: ".jc", start: "top 80%", end: "top 20%", scrub: true } });
  }
  btns.forEach(b => b.onclick = () => { const i = +b.dataset.i; setF(i); if (!reduce) gsap.fromTo(phones, { y: 0 }, { y: -18, yoyo: true, repeat: 1, duration: .25, stagger: .05 }); });
  if (!reduce) gsap.to(chips, { y: "random(-10,10)", duration: 2.4, yoyo: true, repeat: -1, ease: "sine.inOut", stagger: .3 });

  /* Magnetic buttons + cursor */
  if (fine && !reduce) { $$(".mag").forEach(b => { const x = gsap.quickTo(b, "x", { duration: .4 }), y = gsap.quickTo(b, "y", { duration: .4 });
    b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * .3); y((e.clientY - r.top - r.height / 2) * .3); });
    b.addEventListener("pointerleave", () => { x(0); y(0); }); }); }
  if (fine) { const c = $("#cursor"); addEventListener("pointermove", e => { c.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; });
    document.addEventListener("pointerover", e => c.classList.toggle("big", !!e.target.closest("a,button,summary,.sk,.cert"))); }
  addEventListener("load", () => ScrollTrigger.refresh());
}

/* ---- Three.js particle field (with fallback) ---- */
(function () {
  const cv = $("#bg"); if (reduce || !window.THREE) return;
  let r; try { r = new THREE.WebGLRenderer({ canvas: cv, alpha: true, antialias: false, powerPreference: "low-power" }); } catch (e) { return; }
  const low = innerWidth < 768 || (navigator.hardwareConcurrency || 8) <= 4;
  r.setPixelRatio(Math.min(devicePixelRatio, low ? 1.25 : 2));
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(60, 1, .1, 100); cam.position.z = 8;
  const n = low ? 350 : 1100, pos = new Float32Array(n * 3);
  for (let i = 0; i < n * 3; i += 3) { pos[i] = (Math.random() - .5) * 30; pos[i + 1] = (Math.random() - .5) * 40; pos[i + 2] = (Math.random() - .5) * 20; }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(g, new THREE.PointsMaterial({ color: 0xF5D372, size: .045, transparent: true, opacity: .75, depthWrite: false })); sc.add(pts);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(3, .012, 8, 120), new THREE.MeshBasicMaterial({ color: 0xE0A82E, transparent: true, opacity: .5 })); ring.position.set(3, 0, -4); sc.add(ring);
  const size = () => { r.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); }; size(); addEventListener("resize", size);
  let mx = 0, my = 0, run = true; addEventListener("pointermove", e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
  document.addEventListener("visibilitychange", () => { run = !document.hidden; if (run) loop(); });
  function loop() { if (!run) return; const sy = scrollY / Math.max(1, document.body.scrollHeight - innerHeight);
    cam.position.y = -sy * 14 + 4; cam.position.x += (mx * 2 - cam.position.x) * .03; cam.position.z = 8 - Math.sin(sy * Math.PI) * 2; cam.lookAt(0, cam.position.y - 4, 0);
    pts.rotation.y += .0007; ring.rotation.x += .004; ring.rotation.y += .003; ring.position.y = cam.position.y - 4;
    r.render(sc, cam); requestAnimationFrame(loop); } loop();
})();

/* ---- Optional ambient audio (off by default, generated in-browser) ---- */
(function () { const b = $("#audio"); let ctx, g;
  b.onclick = () => { const on = b.getAttribute("aria-pressed") !== "true";
    if (!ctx) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; ctx = new AC(); g = ctx.createGain(); g.gain.value = 0; g.connect(ctx.destination);
      [55, 82.4, 110.3].forEach(f => { const o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = f; o.connect(g); o.start(); }); }
    ctx.resume(); g.gain.setTargetAtTime(on ? .05 : 0, ctx.currentTime, .5);
    b.setAttribute("aria-pressed", on); b.setAttribute("aria-label", "Toggle ambient sound (" + (on ? "on" : "off") + ")"); }; })();

function boot() {
  const fail = e => { console.error("Portfolio animation error:", e); document.body.style.overflow = ""; if (intro.isConnected) intro.remove(); $$(".h-in").forEach(x => { x.style.opacity = 1; x.style.transform = "none"; }); $$(".rv").forEach(x => { x.style.opacity = 1; x.style.transform = "none"; }); };
  try { boot0(); } catch (e) { fail(e); }
  setTimeout(() => { if (intro.isConnected) fail("intro timeout"); }, 8000);
}
load().then(boot, boot);
