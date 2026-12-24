const $ = (s) => document.querySelector(s);
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// ---------- 기본 정보 ----------
$("#logo").textContent = SITE.handle;
$("#role").textContent = SITE.role;
$("#headline").innerHTML = `<span class="l1">${esc(SITE.headline[0])}</span><br><span class="l2">${esc(SITE.headline[1])}</span><span class="cut"></span>`;
$("#intro").textContent = SITE.intro;
$("#stats").innerHTML = STATS.map((s) => `<div class="stat"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("");
$("#copy").textContent = `© ${new Date().getFullYear()} ${SITE.name}. All rights reserved.`;

// ---------- 타임라인 ----------
(function buildTimeline() {
  const ruler = $("#ruler");
  ruler.innerHTML = Array.from({ length: 7 }, (_, i) => `<span>00:0${i}:00</span>`).join("");
  const lay = (el, items) => {
    let x = 0;
    el.innerHTML = items.map(([label, kind, w, gap = 0.6]) => {
      x += gap;
      const html = `<div class="clip ${kind}" style="left:${x}%;width:${w}%">${esc(label)}</div>`;
      x += w;
      return html;
    }).join("");
  };
  lay($("#trackV2"), [
    ["reel_14만.mp4", "v", 11, 4], ["landing_hillstate.html", "w", 16], ["reel_10만.mp4", "v", 10, 3],
    ["landing_jeil.html", "w", 15], ["short_new.mp4", "v", 10, 2],
  ]);
  lay($("#trackV1"), [
    ["malbon_golf.html", "w", 14, 0], ["waterpik_20.7만.mp4", "v", 22], ["kbrands_mall.html", "w", 15],
    ["implant_guide.mp4", "v", 18], ["firstfind.html", "w", 18],
  ]);
  const wave = $("#wave");
  wave.innerHTML = Array.from({ length: 140 }, (_, i) => {
    const h = 20 + Math.abs(Math.sin(i * 0.37) * 50 + Math.sin(i * 1.3) * 25);
    return `<i style="height:${Math.min(h, 96)}%"></i>`;
  }).join("");
})();

// 스크롤에 따라 플레이헤드 + 타임코드 이동
const playhead = $("#playhead");
const tc = $("#tc");
const pad = (n) => String(n).padStart(2, "0");
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  const p = max > 0 ? Math.min(scrollY / max, 1) : 0;
  const tl = playhead.parentElement;
  const left = 56, right = 12;
  playhead.style.left = `${left + (tl.clientWidth - left - right) * p}px`;
  const frames = Math.round(p * 6 * 60 * 30); // 6분, 30fps
  const f = frames % 30, s = Math.floor(frames / 30) % 60, m = Math.floor(frames / 1800);
  tc.textContent = `00:${pad(m)}:${pad(s)}:${pad(f)}`;
}
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", onScroll);
onScroll();

// ---------- 롱폼 ----------
const vcard = (v, i, featured) => `
  <button class="vcard ${featured ? "featured" : ""}" data-kind="long" data-i="${i}">
    <div class="vthumb">
      ${featured ? `<span class="best">BEST · 조회수 ${esc(v.views)}</span>` : ""}
      <img src="${esc(v.thumb || `https://i.ytimg.com/vi/${v.youtube}/hqdefault.jpg`)}" alt="${esc(v.title)}" loading="lazy" />
      <span class="play">▶</span>
      ${featured ? "" : `<span class="views">▶ <em>${esc(v.views)}</em></span>`}
      ${v.length ? `<span class="dur">${esc(v.length)}</span>` : ""}
    </div>
    <div class="vmeta"><h3>${esc(v.title)}</h3><p>${esc(v.client)} · ${esc(v.date)}${v.role ? " · " + esc(v.role) : ""}</p></div>
  </button>`;
const fIdx = Math.max(0, LONGFORM.findIndex((v) => v.featured));
$("#longform").innerHTML =
  vcard(LONGFORM[fIdx], fIdx, true) +
  `<div class="lf-list">${LONGFORM.map((v, i) => (i === fIdx ? "" : vcard(v, i, false))).join("")}</div>`;

// ---------- 숏폼 ----------
const PLATFORM = { instagram: "Instagram", youtube: "YouTube" };
$("#shortsGrid").innerHTML =
  SHORTS.map((s, i) => {
    let media;
    if (s.video) media = `<video src="${esc(s.video)}${s.thumb ? "" : "#t=0.5"}" ${s.thumb ? `poster="${esc(s.thumb)}" preload="none"` : `preload="metadata"`} muted loop playsinline></video>`;
    else media = `<img src="${esc(s.thumb)}" alt="${esc(s.title)}" loading="lazy" />`;
    return `
    <button class="scard" data-kind="short" data-i="${i}">
      <div class="sthumb">
        ${media}
        ${s.views ? `<span class="views">▶ <em>${esc(s.views)}</em></span>` : ""}
        ${s.badge ? `<span class="views"><em>${esc(s.badge)}</em></span>` : ""}
        ${s.platform ? `<span class="platform mono">${PLATFORM[s.platform] || ""}</span>` : ""}
        <span class="play">▶</span>
      </div>
      <div class="vmeta"><h3>${esc(s.title)}</h3><p>${esc(s.client || "")}</p></div>
    </button>`;
  }).join("");

// 로컬 숏츠 영상은 마우스를 올리면 미리보기 재생
document.querySelectorAll(".scard video").forEach((v) => {
  const card = v.closest(".scard");
  card.addEventListener("mouseenter", () => v.play().catch(() => {}));
  card.addEventListener("mouseleave", () => { v.pause(); });
});

// ---------- 랜딩페이지 ----------
$("#landingTitle").textContent = LANDINGS.title;
$("#landingDesc").textContent = LANDINGS.desc;
$("#landingMeta").innerHTML = `${esc(LANDINGS.year)} · ${esc(LANDINGS.role)} · <a href="${esc(LANDINGS.url)}" target="_blank" rel="noopener">${esc(LANDINGS.url.replace(/^https?:\/\//, ""))} ↗</a>`;
$("#phones").innerHTML = LANDINGS.items.map((p) => `
  <a class="phone" href="${esc(p.url)}" target="_blank" rel="noopener">
    <div class="phone-frame"><div class="phone-screen"><img src="${esc(p.shot)}" alt="${esc(p.name)}" loading="lazy" /></div></div>
    <p>${esc(p.name)}<span>사이트 보기 ↗</span></p>
  </a>`).join("");

// ---------- 브랜드 사이트 ----------
$("#sites").innerHTML = WEBSITES.map((w, i) => `
  <button class="site" data-kind="site" data-i="${i}">
    <div class="site-img"><img src="${esc(w.img)}" alt="${esc(w.title)}" loading="lazy" /><span class="en">${esc(w.en)}</span></div>
    <div class="site-meta"><div><h3>${esc(w.title)}</h3><p>${w.tags.map(esc).join(" · ")}</p></div><span class="yr mono">${esc(w.year)}</span></div>
  </button>`).join("");

// ---------- 채널 ----------
$("#channels").innerHTML = CHANNELS.map((c) => `
  <a class="channel" href="${esc(c.url)}" target="_blank" rel="noopener">
    <img src="${esc(c.img)}" alt="${esc(c.name)}" loading="lazy" />
    <div><h3>${esc(c.name)}</h3><div class="stat-line mono">${esc(c.stat)}</div><p>${esc(c.desc)}</p><span class="go">방문하기 ↗</span></div>
  </a>`).join("");

// ---------- About ----------
$("#aboutText").innerHTML = ABOUT.text.map((t) => `<p>${esc(t)}</p>`).join("");
$("#skills").innerHTML = ABOUT.skills.map((g) => `
  <div class="skill-group ${/video/i.test(g.group) ? "video" : "web"}">
    <h3 class="mono small">${esc(g.group.toUpperCase())}</h3>
    <ul class="chips">${g.items.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
  </div>`).join("");
$("#career").innerHTML = ABOUT.career.map((c) => `<li><span>${esc(c.year)}</span>${esc(c.desc)}</li>`).join("");

// ---------- Contact ----------
if (SITE.email) { $("#mail").textContent = SITE.email; $("#mail").href = `mailto:${SITE.email}`; }
const links = [...SITE.links];
if (SITE.instagram) links.unshift({ label: "Instagram", url: SITE.instagram });
$("#links").innerHTML = links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("");

// ---------- 모달 ----------
const modal = $("#modal");
function openModal(html, cls = "") {
  modal.className = cls;
  $("#modal-body").innerHTML = html;
  modal.showModal();
}
function closeModal() { modal.close(); }
modal.addEventListener("close", () => { $("#modal-body").innerHTML = ""; });
modal.querySelector(".close").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-kind]");
  if (!el) return;
  const i = +el.dataset.i;
  const kind = el.dataset.kind;
  if (kind === "long") {
    const v = LONGFORM[i];
    openModal(`
      <div class="m-media"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.youtube)}?autoplay=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="${esc(v.title)}"></iframe></div>
      <div class="m-body"><h2>${esc(v.title)}</h2><p>${esc(v.client)} · 조회수 ${esc(v.views)} · ${esc(v.date)}${v.role ? " · " + esc(v.role) : ""}</p></div>`);
  } else if (kind === "short") {
    const s = SHORTS[i];
    let media, cls = "vertical";
    if (s.video) media = `<video src="${esc(s.video)}" controls autoplay playsinline></video>`;
    else if (s.platform === "instagram") { media = `<iframe src="https://www.instagram.com/reel/${encodeURIComponent(s.id)}/embed/" allowfullscreen title="${esc(s.title)}"></iframe>`; cls = "vertical ig"; }
    else if (s.platform === "youtube") media = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(s.id)}?autoplay=1" allow="autoplay; encrypted-media" allowfullscreen title="${esc(s.title)}"></iframe>`;
    else media = `<img src="${esc(s.thumb)}" alt="" />`;
    openModal(`<div class="m-media">${media}</div><div class="m-body"><h2>${esc(s.title)}</h2><p>${esc(s.client || "")}${s.views ? " · 조회수 " + esc(s.views) : ""}</p></div>`, cls);
  } else if (kind === "site") {
    const w = WEBSITES[i];
    openModal(`
      <div class="m-media"><img src="${esc(w.img)}" alt="${esc(w.title)}" /></div>
      <div class="m-body"><p class="mono small">${esc(w.en)} · ${esc(w.year)}</p><h2>${esc(w.title)}</h2><p>${esc(w.desc)}</p>
      <p class="mono" style="font-size:13px;color:var(--fg);opacity:.7">${w.tags.map(esc).join(" · ")}</p>
      ${w.link ? `<a class="m-link" href="${esc(w.link)}" target="_blank" rel="noopener">사이트 보기 ↗</a>` : ""}</div>`);
  }
});

// ---------- 스크롤 등장 효과 ----------
const io = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.12 });
document.querySelectorAll(".sec-head, .longform, .shorts, .phones, .sites, .channels, .about-grid").forEach((el) => { el.classList.add("reveal"); io.observe(el); });
