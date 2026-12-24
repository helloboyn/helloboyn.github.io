// Shared navbar + sidebar. Edit your profile details here once; every page uses them.
const PROFILE = {
  handle: "@helloboyn",
  name: "Kshetrimayum Boynao Singh",
  role: "Senior Research Associate · IIT&nbsp;Patna<br>PhD Scholar · NIT&nbsp;Silchar",
  photo: "assets/img/profile.png",
  initials: "KB",
  links: [
    { icon: "ai ai-google-scholar", text: "Google Scholar", href: "https://scholar.google.com/citations?user=QsaScZ8AAAAJ&hl=en" },
    { icon: "ai ai-orcid", text: "ORCID", href: "https://orcid.org/0009-0009-9275-788X" },
    { icon: "ai ai-dblp", text: "DBLP", href: "https://dblp.org/pid/362/4689" },
    { icon: "fa-solid fa-scroll", text: "alphaXiv", href: "https://www.alphaxiv.org/@kshetrimayum-boynao-singh" },
    { icon: "fa-solid fa-book-open", text: "ACL Anthology", href: "https://aclanthology.org/people/kshetrimayum-boynao-singh/" },
    { icon: "fa-solid fa-globe", text: "Web of Science", href: "https://www.webofscience.com/wos/author/record/PLD-0330-2026" },
    { icon: "fa-brands fa-github", text: "GitHub", href: "https://github.com/helloboyn" },
    { icon: "fa-brands fa-linkedin", text: "LinkedIn", href: "https://www.linkedin.com/in/boynfrancis/" },
    { icon: "fa-solid fa-face-smile", text: "Hugging Face", href: "https://huggingface.co/helloboyn" },
    { icon: "fa-regular fa-envelope", text: "boynfrancis [at] gmail", href: "https://mail.google.com/mail/?view=cm&fs=1&to=boynfrancis@gmail.com" },
  ],
};

const PAGES = [
  ["./", "About"],
  ["publications.html", "Publications"],
  ["experience.html", "Experience"],
  ["projects.html", "Projects"],
  ["assets/files/cv.pdf", "Resume"],
];

(function () {
  const file = location.pathname.split("/").pop();
  const here = (file === "" || file === "index.html") ? "./" : file;

  const nav = document.getElementById("top-nav");
  if (nav) {
    nav.innerHTML = `
      <div class="container nav-inner">
        <a class="brand" href="./">${PROFILE.handle}</a>
        <button class="burger" aria-label="Toggle navigation" aria-expanded="false"><span></span><span></span><span></span></button>
        <ul class="nav-links">
          ${PAGES.map(([href, label]) =>
            `<li><a href="${href}"${href === here ? ' class="active" aria-current="page"' : ""}>${label}</a></li>`).join("")}
        </ul>
      </div>`;
    const burger = nav.querySelector(".burger");
    burger.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      burger.setAttribute("aria-expanded", open);
    });
  }

  const side = document.getElementById("sidebar");
  if (side) {
    side.innerHTML = `
      <div class="photo-frame">
        <img src="${PROFILE.photo}" alt="Portrait of ${PROFILE.name}"
             onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'initials',textContent:'${PROFILE.initials}'}))">
      </div>
      <h2 class="side-name">${PROFILE.name}</h2>
      <p class="side-role">${PROFILE.role}</p>
      <ul class="side-links">
        ${PROFILE.links.map(l => `<li><i class="${l.icon}" aria-hidden="true"></i>${
          l.href ? `<a href="${l.href}"${l.href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${l.text}</a>` : `<span>${l.text}</span>`
        }</li>`).join("")}
      </ul>`;
  }

  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();

// BibTeX pop-up: click "BibTeX" to view and copy the citation.
(function () {
  const modal = document.createElement("div");
  modal.className = "bib-modal";
  modal.hidden = true;
  modal.innerHTML = `
    <div class="bib-box" role="dialog" aria-modal="true" aria-label="BibTeX citation">
      <div class="bib-head">
        <strong>BibTeX</strong>
        <div>
          <button type="button" class="bib-copy">Copy</button>
          <button type="button" class="bib-close" aria-label="Close">✕</button>
        </div>
      </div>
      <pre class="bib-text"></pre>
    </div>`;
  document.body.appendChild(modal);
  const text = modal.querySelector(".bib-text");
  const copyBtn = modal.querySelector(".bib-copy");
  const close = () => { modal.hidden = true; };

  document.addEventListener("click", (ev) => {
    const btn = ev.target.closest(".bib-btn");
    if (!btn) return;
    text.textContent = btn.nextElementSibling.textContent;
    copyBtn.textContent = "Copy";
    modal.hidden = false;
  });
  copyBtn.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(text.textContent); }
    catch (_) {
      const r = document.createRange(); r.selectNodeContents(text);
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
      document.execCommand("copy"); sel.removeAllRanges();
    }
    copyBtn.textContent = "Copied ✓";
  });
  modal.querySelector(".bib-close").addEventListener("click", close);
  modal.addEventListener("click", (ev) => { if (ev.target === modal) close(); });
  document.addEventListener("keydown", (ev) => { if (ev.key === "Escape") close(); });
})();

// Resume pop-up: show the CV PDF in a modal instead of leaving the page.
(function () {
  const CV = "assets/files/cv.pdf";
  const FILE_NAME = "Kshetrimayum_Boynao_Singh_CV.pdf";
  let modal = null, lastFocus = null;

  function build() {
    modal = document.createElement("div");
    modal.className = "cv-modal";
    modal.hidden = true;
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Resume");
    modal.innerHTML = `
      <div class="cv-box">
        <div class="cv-head">
          <strong>Resume</strong>
          <span class="cv-actions">
            <a class="cv-dl" href="${CV}" download="${FILE_NAME}">Download</a>
            <a class="cv-open" href="${CV}" target="_blank" rel="noopener">Open in new tab</a>
            <button type="button" class="cv-close" aria-label="Close">✕</button>
          </span>
        </div>
        <iframe class="cv-frame" title="Resume PDF"></iframe>
      </div>`;
    document.body.appendChild(modal);
    modal.querySelector(".cv-close").addEventListener("click", close);
    modal.addEventListener("click", e => { if (e.target === modal) close(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) close(); });
  }

  function open() {
    if (!modal) build();
    const frame = modal.querySelector(".cv-frame");
    if (!frame.getAttribute("src")) frame.setAttribute("src", CV + "#view=FitH&navpanes=0");
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modal.querySelector(".cv-close").focus();
    const nav = document.getElementById("top-nav");
    if (nav) nav.classList.remove("open");
  }

  function close() {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  // Phones and tablets often can't show a PDF inside a page: let them open it directly.
  const canEmbed = () => window.matchMedia("(min-width: 821px)").matches;

  document.addEventListener("click", e => {
    const a = e.target.closest('a[href$="cv.pdf"]');
    if (!a || a.closest(".cv-modal") || e.metaKey || e.ctrlKey || e.shiftKey || !canEmbed()) return;
    e.preventDefault();
    open();
  });
})();

// Visitor count in the footer: one count per browser session.
(function () {
  const el = document.getElementById("visits");
  if (!el) return;
  const API = "https://abacus.jasoncameron.dev";
  const KEY = "helloboyn-github-io/visits";
  const counted = sessionStorage.getItem("visit-counted");
  fetch(`${API}/${counted ? "get" : "hit"}/${KEY}`)
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(d => {
      if (typeof d.value !== "number") return;
      sessionStorage.setItem("visit-counted", "1");
      el.innerHTML = `<i class="fa-regular fa-eye" aria-hidden="true"></i>${d.value.toLocaleString("en-US")} ${d.value === 1 ? "visit" : "visits"}`;
      el.hidden = false;
    })
    .catch(() => {});
})();
