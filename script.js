const $ = (s) => document.querySelector(s);
const TYPE_LABEL = { web: "Web", video: "Video", both: "Web + Video" };
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const grad = (p) => `background: linear-gradient(135deg, ${p.color?.[0] || "#444"}, ${p.color?.[1] || "#888"})`;

// 기본 정보
document.title = `${SITE.name} — ${SITE.role}`;
$("#logo").textContent = SITE.name;
$("#role").textContent = SITE.role;
$("#intro").textContent = SITE.intro;
$("#copy").textContent = `© ${new Date().getFullYear()} ${SITE.name}`;

// 쇼릴
$("#reel").innerHTML = SITE.showreel
  ? `<iframe src="${esc(SITE.showreel)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="Showreel"></iframe>`
  : `<div class="reel-placeholder"><div><div class="play">▶</div><strong>Showreel 2026</strong>projects.js의 showreel에 영상 주소를 넣어주세요</div></div>`;

// 작업 카드
const thumbHTML = (p) => {
  if (p.thumb && /\.(mp4|webm)$/i.test(p.thumb))
    return `<video src="${esc(p.thumb)}" muted loop playsinline autoplay></video>`;
  if (p.thumb) return `<img src="${esc(p.thumb)}" alt="${esc(p.title)}" loading="lazy" />`;
  return `<div class="grad" style="${grad(p)}"><span>${esc(p.title)}</span></div>`;
};

$("#grid").innerHTML = PROJECTS.map((p, i) => `
  <button class="card" data-type="${p.type}" data-i="${i}">
    <div class="thumb"><span class="badge">${TYPE_LABEL[p.type]}</span>${thumbHTML(p)}</div>
    <div class="card-meta">
      <div><h3>${esc(p.title)}</h3><p>${esc(p.client)} · ${p.tags.map(esc).join(", ")}</p></div>
      <span class="year">${p.year}</span>
    </div>
  </button>`).join("");

// 필터
document.querySelectorAll(".filters button").forEach((btn) =>
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filters button").forEach((b) => b.classList.toggle("active", b === btn));
    const f = btn.dataset.filter;
    document.querySelectorAll(".card").forEach((c) => c.classList.toggle("hide", f !== "all" && c.dataset.type !== f));
  })
);

// 상세 모달
const modal = $("#modal");
$("#grid").addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (!card) return;
  const p = PROJECTS[card.dataset.i];
  const media = p.video
    ? `<iframe src="${esc(p.video)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="${esc(p.title)}"></iframe>`
    : p.thumb && !/\.(mp4|webm)$/i.test(p.thumb)
      ? `<img src="${esc(p.thumb)}" alt="${esc(p.title)}" />`
      : `<div class="grad" style="${grad(p)}"></div>`;
  const block = (label, val) => (val ? `<div><h4>${label}</h4><p>${esc(val)}</p></div>` : "");
  $("#modal-body").innerHTML = `
    <div class="m-media">${media}</div>
    <div class="m-body">
      <p class="eyebrow">${TYPE_LABEL[p.type]} · ${esc(p.client)} · ${p.year}</p>
      <h2>${esc(p.title)}</h2>
      <p class="lead">${esc(p.summary)}</p>
      <div class="m-grid">${block("Role", p.role)}${block("Process", p.process)}${block("Result", p.result)}</div>
      ${p.link ? `<a class="m-link" href="${esc(p.link)}" target="_blank" rel="noopener">사이트 보기 ↗</a>` : ""}
    </div>`;
  modal.showModal();
});
const closeModal = () => { modal.close(); $("#modal-body").innerHTML = ""; };
modal.querySelector(".close").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
modal.addEventListener("close", () => { $("#modal-body").innerHTML = ""; });

// About
$("#about-text").innerHTML = ABOUT.text.map((t) => `<p>${esc(t)}</p>`).join("");
$("#tools").innerHTML = ABOUT.tools.map((t) => `<li>${esc(t)}</li>`).join("");
$("#career").innerHTML = ABOUT.career.map((c) => `<li><span>${esc(c.period)}</span>${esc(c.desc)}</li>`).join("");

// Contact
$("#mail").textContent = SITE.email;
$("#mail").href = `mailto:${SITE.email}`;
$("#socials").innerHTML = [["Instagram", SITE.instagram], ["Behance", SITE.behance], ["YouTube", SITE.youtube]]
  .filter(([, u]) => u)
  .map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${n} ↗</a>`).join("");
