/* ==========================================================
   1moreslim · Win7-inspired desktop portfolio
   Edit the content in the APPS section below.
   ========================================================== */
(() => {
  "use strict";

  /* ---------------- Links ---------------- */
  const LINKS = {
    github: "https://github.com/1moreslim",
    linkedin: "https://www.linkedin.com/in/selim-vural",
    email: "selim2002vural@gmail.com",
  };

  /* ---------------- Icons (inline SVG) ---------------- */
  const ICON = {
    user: `<svg viewBox="0 0 48 48"><defs><linearGradient id="iu1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cc8ff"/><stop offset="1" stop-color="#1665c4"/></linearGradient><linearGradient id="iu2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d4e6fa"/></linearGradient></defs><rect x="4" y="4" width="40" height="40" rx="7" fill="url(#iu1)" stroke="#0b3f86"/><circle cx="24" cy="19" r="7.5" fill="url(#iu2)"/><path d="M10 40c1.5-8 7-12 14-12s12.5 4 14 12z" fill="url(#iu2)"/><path d="M5 5h38v14C30 24 18 24 5 20z" fill="#fff" opacity=".25"/></svg>`,
    folder: `<svg viewBox="0 0 48 48"><defs><linearGradient id="if1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a6"/><stop offset="1" stop-color="#e9b440"/></linearGradient><linearGradient id="if2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c9"/><stop offset="1" stop-color="#f2c55a"/></linearGradient></defs><path d="M4 11h14l4 4h22v25H4z" fill="url(#if1)" stroke="#b9861d"/><rect x="9" y="17" width="30" height="16" fill="#fff" stroke="#ccc"/><path d="M3 21h42l-3 20H6z" fill="url(#if2)" stroke="#b9861d"/></svg>`,
    belt: `<svg viewBox="0 0 48 48"><defs><linearGradient id="ib1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4a4a"/><stop offset="1" stop-color="#0d0d0d"/></linearGradient></defs><path d="M3 15c7 3 35 3 42 0v8c-7 3-35 3-42 0z" fill="url(#ib1)" stroke="#000"/><path d="M3 17c7 3 35 3 42 0" stroke="#777" stroke-width=".8" fill="none"/><path d="M21 23l-10 18 6 2 8-15z" fill="url(#ib1)" stroke="#000"/><path d="M27 23l10 18-6 2-8-15z" fill="url(#ib1)" stroke="#000"/><g fill="#e2b13c"><path d="M12.6 37l2.8 1.1 1-1.7-2.8-1.1z"/><path d="M14.4 33.8l2.8 1.1 1-1.7-2.8-1.1z"/><path d="M15.2 30.6l2.8 1.1 1-1.7-2.8-1.1z"/></g><rect x="18" y="13" width="12" height="13" rx="3" fill="url(#ib1)" stroke="#000"/><path d="M19.5 15.5h9" stroke="#888" stroke-width="1"/></svg>`,
    gear: `<svg viewBox="0 0 48 48"><defs><linearGradient id="ig1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d7e1ec"/><stop offset="1" stop-color="#7b8ea6"/></linearGradient></defs><path d="M21 4h6l1 5 4 2 4-3 4 4-3 4 2 4 5 1v6l-5 1-2 4 3 4-4 4-4-3-4 2-1 5h-6l-1-5-4-2-4 3-4-4 3-4-2-4-5-1v-6l5-1 2-4-3-4 4-4 4 3 4-2z" fill="url(#ig1)" stroke="#55677f"/><circle cx="24" cy="24" r="7" fill="#2f7fd6" stroke="#1c4f8f"/><circle cx="24" cy="24" r="3" fill="#bfe1ff"/></svg>`,
    case: `<svg viewBox="0 0 48 48"><defs><linearGradient id="ic1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c98a4c"/><stop offset="1" stop-color="#7a4718"/></linearGradient></defs><path d="M17 12v-3a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3" fill="none" stroke="#5a3410" stroke-width="3"/><rect x="4" y="12" width="40" height="29" rx="4" fill="url(#ic1)" stroke="#5a3410"/><path d="M4 22h40" stroke="#5a3410" stroke-width="2"/><rect x="20" y="19" width="8" height="7" rx="1.5" fill="#f3d27a" stroke="#8a6214"/><path d="M5 13h38v6H5z" fill="#fff" opacity=".2"/></svg>`,
    mail: `<svg viewBox="0 0 48 48"><defs><linearGradient id="im1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d5e3f3"/></linearGradient></defs><rect x="4" y="10" width="40" height="28" rx="3" fill="url(#im1)" stroke="#5f7fa6"/><path d="M5 12l19 15 19-15" fill="none" stroke="#5f7fa6" stroke-width="2"/><path d="M5 37l14-12M43 37L29 25" stroke="#9fb3cc" stroke-width="1.5"/><circle cx="38" cy="12" r="7" fill="#2fbf4a" stroke="#0c5d22"/><path d="M35 12l2 2 4-4" stroke="#fff" stroke-width="2" fill="none"/></svg>`,
    note: `<svg viewBox="0 0 48 48"><path d="M10 4h20l9 9v31H10z" fill="#fff" stroke="#7d8ea5"/><path d="M30 4v9h9" fill="#e3ecf7" stroke="#7d8ea5"/><g stroke="#8fb0d8" stroke-width="1.6"><path d="M15 19h19M15 24h19M15 29h19M15 34h13"/></g><rect x="10" y="4" width="4" height="40" fill="#5a9be0" opacity=".35"/></svg>`,
    bin: `<svg viewBox="0 0 48 48"><defs><linearGradient id="ir1" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a9c9e6" stop-opacity=".9"/><stop offset=".5" stop-color="#eef7ff" stop-opacity=".9"/><stop offset="1" stop-color="#8db3d8" stop-opacity=".9"/></linearGradient></defs><ellipse cx="24" cy="10" rx="15" ry="4" fill="#d8ebfb" stroke="#5f84ab"/><path d="M9 10l4 31c.4 2 4.5 3.5 11 3.5S34.6 43 35 41l4-31c0 2-6.7 4-15 4s-15-2-15-4z" fill="url(#ir1)" stroke="#5f84ab"/><path d="M17 17l1.5 22M24 18v22M31 17l-1.5 22" stroke="#7fa3c8" stroke-width="1.2"/><path d="M19 24l5-3 5 3-2 1M20 32l-2-4M28 32l2-4" stroke="#2f9e4a" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
    code: `<svg viewBox="0 0 48 48"><rect x="4" y="7" width="40" height="34" rx="3" fill="#1e2a3a" stroke="#0b1320"/><rect x="4" y="7" width="40" height="7" rx="3" fill="#3d6ea8"/><circle cx="9" cy="10.5" r="1.5" fill="#ff6b5b"/><circle cx="14" cy="10.5" r="1.5" fill="#ffd25b"/><circle cx="19" cy="10.5" r="1.5" fill="#5bd16b"/><path d="M15 22l-5 5 5 5M33 22l5 5-5 5M27 19l-6 17" stroke="#8fe3ff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    chart: `<svg viewBox="0 0 48 48"><rect x="4" y="6" width="40" height="36" rx="3" fill="#fff" stroke="#7d8ea5"/><path d="M10 36h30M10 12v24" stroke="#9aa9bd" stroke-width="1.5"/><rect x="14" y="26" width="5" height="10" fill="#4aa3f0"/><rect x="22" y="20" width="5" height="16" fill="#2fbf4a"/><rect x="30" y="15" width="5" height="21" fill="#f0a63a"/><path d="M13 24l9-7 8 3 8-9" stroke="#d64a3a" stroke-width="2" fill="none"/></svg>`,
    sport: `<svg viewBox="0 0 48 48"><defs><radialGradient id="is1" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#c8d3e0"/></radialGradient></defs><circle cx="24" cy="24" r="19" fill="url(#is1)" stroke="#556"/><path d="M24 15l7 5-3 8h-8l-3-8z" fill="#222"/><path d="M24 15V6M31 20l8-3M28 28l5 8M20 28l-5 8M17 20l-8-3" stroke="#222" stroke-width="1.5"/></svg>`,
    film: `<svg viewBox="0 0 48 48"><rect x="5" y="9" width="38" height="30" rx="3" fill="#2a2f3a" stroke="#111"/><g fill="#d8dde6"><rect x="8" y="12" width="4" height="4"/><rect x="8" y="20" width="4" height="4"/><rect x="8" y="28" width="4" height="4"/><rect x="36" y="12" width="4" height="4"/><rect x="36" y="20" width="4" height="4"/><rect x="36" y="28" width="4" height="4"/></g><path d="M20 17l10 7-10 7z" fill="#4aa3f0"/></svg>`,
    fit: `<svg viewBox="0 0 48 48"><rect x="4" y="18" width="6" height="12" rx="1.5" fill="#4b5563"/><rect x="38" y="18" width="6" height="12" rx="1.5" fill="#4b5563"/><rect x="10" y="14" width="6" height="20" rx="1.5" fill="#2f7fd6"/><rect x="32" y="14" width="6" height="20" rx="1.5" fill="#2f7fd6"/><rect x="16" y="22" width="16" height="4" fill="#9aa9bd"/></svg>`,
    computer: `<svg viewBox="0 0 48 48"><rect x="5" y="6" width="38" height="27" rx="2" fill="#2a3442" stroke="#111"/><rect x="8" y="9" width="32" height="21" fill="#2f86e0"/><path d="M8 9h32v8C28 20 18 20 8 18z" fill="#fff" opacity=".25"/><path d="M19 33h10l2 7H17z" fill="#8c98a8"/><rect x="13" y="40" width="22" height="3" rx="1" fill="#5a6676"/></svg>`,
  };
  const logoImg = `<img src="assets/logo.png" alt="">`;

  /* ---------------- Club badge fallback ---------------- */
  function badgeHTML(club, label) { return `<span class="badge ${club}" aria-hidden="true">${label}</span>`; }
  function wireClubImages(root) {
    root.querySelectorAll("img[data-fallback]").forEach(img => {
      const swap = () => {
        const club = img.closest("[data-club]")?.dataset.club || (img.dataset.fallback === "MCI" ? "mancity" : "besiktas");
        img.outerHTML = badgeHTML(club, img.dataset.fallback);
      };
      if (img.complete && img.naturalWidth === 0) swap(); else img.addEventListener("error", swap, { once: true });
    });
  }
  const clubMini = (club, file, label, name) =>
    `<span class="club-mini" data-club="${club}"><img src="assets/clubs/${file}" alt="" data-fallback="${label}">${name}</span>`;

  /* ---------------- Projects ---------------- */
  const PROJECTS = [
    {
      id: "pacman", name: "simpleJavaPacMan", lang: "Java · Swing",
      thumb: `<img src="assets/projects/pacman-menu.png" alt="Pac-Man main menu">`,
      desc: "A Pac-Man game written in Java Swing. The maze is rendered with a custom JTable cell renderer, while Pac-Man, the ghosts, power-ups and animation each run on their own thread. Includes a main menu and a high-score table saved to disk.",
      url: `${LINKS.github}/simpleJavaPacMan`,
    },
    {
      id: "habit", name: "simplePythonHabitTracker", lang: "Python · tkinter",
      thumb: ICON.chart,
      desc: "A multi-user habit tracker with a tkinter GUI. Users register or log in, split habits into Good and Bad, and log how often they complete them. Data is saved as JSON; the code uses decorators, generators, custom exceptions and regex validation.",
      url: `${LINKS.github}/simplePythonHabitTracker`,
    },
    {
      id: "hogwarts", name: "BYT-Hogwarts-Burmalda", lang: "Java · Maven · JUnit",
      thumb: ICON.code,
      desc: "A Java domain-model project for the BYT course: a reservation system with strict date validation (no future dates, due-date and return-date rules, loan limits), covered by JUnit unit tests and built with Maven.",
      url: `${LINKS.github}/BYT-Hogwarts-Burmalda`,
    },
    {
      id: "site", name: "1moreslim.github.io", lang: "HTML · CSS · JavaScript",
      thumb: ICON.computer,
      desc: "This website: a desktop-style portfolio inspired by classic Windows, with draggable windows, a start menu and a taskbar. Built from scratch with plain HTML, CSS and JavaScript.",
      url: `${LINKS.github}/1moreslim.github.io`,
    },
  ];

  /* ---------------- Apps (window content) ---------------- */
  const APPS = {
    about: {
      title: "About Me", icon: ICON.user, desc: "Who I am", w: 640, h: 520,
      address: ["Selim Vural", "About Me"],
      status: "Selim Vural · Data Science student",
      body: () => `
        <div class="hero">${logoImg}<div>
          <h2>Hi there, I'm Selim Vural</h2>
          <p>Data Science student · PJATK, Warsaw · online as <b>1moreslim</b></p>
        </div></div>
        <div class="pad">
          <p>I'm a Data Science student originally from Turkey, currently living and studying in Poland. I'm writing my thesis on <b>machine learning and algorithms</b>.</p>
          <p>I have a strong foundation in software development and network analysis, and I enjoy tackling complex problems, whether that's designing databases or analyzing network packets.</p>
          <h3 class="sec">Quick facts</h3>
          <table class="props">
            <tr><td>Studying</td><td>Data Science, Polish-Japanese Academy of Information Technology (PJATK)</td></tr>
            <tr><td>Thesis</td><td>Machine learning &amp; algorithms</td></tr>
            <tr><td>Based in</td><td>Warsaw, Poland</td></tr>
            <tr><td>Experience</td><td>175-hour IT internship, SAP corporate data management (Gap İnşaat)</td></tr>
            <tr><td>Building with</td><td>Python, Java, SQL</td></tr>
            <tr><td>Ask me about</td><td>Database design (SQL), video &amp; audio editing</td></tr>
          </table>
          <div class="btn-row">
            <button class="btn7" data-open="projects">See my projects</button>
            <button class="btn7" data-open="hobbies">My hobbies</button>
            <button class="btn7" data-open="contact">Contact</button>
          </div>
        </div>`,
    },
    hobbies: {
      title: "My Hobbies", icon: ICON.belt, desc: "Outside of coding", w: 660, h: 500,
      address: ["Selim Vural", "My Hobbies"],
      status: "4 items",
      body: () => `
        <div class="pad">
          <h3 class="sec">Outside of coding</h3>
          <div class="cards">
            <div class="card"><div class="c-ico">${ICON.belt}</div><h4>Taekwon-do</h4>
              <p>Black belt in Taekwon-do. Still on the mats whenever I can be.</p></div>
            <div class="card"><div class="c-ico">${ICON.sport}</div><h4>Following sports</h4>
              <p>MMA, Taekwon-do and football. On matchdays I'm cheering for:</p>
              <div class="clubrow">${clubMini("mancity", "man-city.png", "MCI", "Man City")}${clubMini("besiktas", "besiktas.png", "BJK", "Beşiktaş")}</div></div>
            <div class="card"><div class="c-ico">${ICON.fit}</div><h4>Fitness</h4>
              <p>Keeping up with my fitness routine is part of everyday life.</p></div>
            <div class="card"><div class="c-ico">${ICON.film}</div><h4>Video &amp; audio editing</h4>
              <p>Cutting and editing in Adobe Premiere Pro, After Effects and Audacity.</p></div>
          </div>
        </div>`,
    },
    projects: {
      title: "Projects", icon: ICON.folder, desc: "Things I've built", w: 780, h: 540,
      address: ["Selim Vural", "Projects"],
      status: `${PROJECTS.length} items`,
      body: () => `
        <div class="explorer">
          <aside class="ex-side">
            <h5>Favorites</h5>
            <a href="${LINKS.github}" target="_blank" rel="noopener noreferrer">${ICON.folder} GitHub</a>
            <a href="#" data-open="about">${ICON.user} About Me</a>
            <a href="#" data-open="skills">${ICON.gear} Skills</a>
            <h5>Libraries</h5>
            ${PROJECTS.map(p => `<a href="#" data-select="${p.id}">${ICON.folder} ${p.name.replace(/^simple/, "")}</a>`).join("")}
          </aside>
          <div class="ex-main">
            <div class="ex-items" role="listbox" aria-label="Projects">
              ${PROJECTS.map(p => `<button class="ex-item" data-proj="${p.id}" role="option"><span class="thumb">${p.thumb}</span>${p.name}<small>${p.lang}</small></button>`).join("")}
            </div>
            <div class="ex-details" aria-live="polite"></div>
          </div>
        </div>`,
      onOpen(win) {
        const details = win.querySelector(".ex-details");
        const select = id => {
          const p = PROJECTS.find(x => x.id === id) || PROJECTS[0];
          win.querySelectorAll(".ex-item").forEach(b => b.classList.toggle("selected", b.dataset.proj === p.id));
          details.innerHTML = `<div class="d-ico">${p.thumb}</div><div><h4>${p.name}</h4><div class="meta">${p.lang}</div><p>${p.desc}</p>
            <a class="btn7" href="${p.url}" target="_blank" rel="noopener noreferrer">Open on GitHub ↗</a></div>`;
        };
        win.addEventListener("click", e => {
          const item = e.target.closest("[data-proj]");
          const side = e.target.closest("[data-select]");
          if (item) select(item.dataset.proj);
          if (side) { e.preventDefault(); select(side.dataset.select); }
        });
        win.addEventListener("dblclick", e => {
          const item = e.target.closest("[data-proj]");
          if (item) window.open(PROJECTS.find(x => x.id === item.dataset.proj).url, "_blank", "noopener");
        });
        select(PROJECTS[0].id);
      },
    },
    skills: {
      title: "Skills & Tools", icon: ICON.gear, desc: "Tech stack", w: 600, h: 520,
      address: ["Control Panel", "Skills & Tools"],
      status: "Tech stack & tools",
      body: () => `
        <div class="pad">
          <h3 class="sec">Languages</h3>
          <div class="chips"><span class="chip">Python</span><span class="chip">Java</span><span class="chip">SQL</span></div>
          <h3 class="sec">Data Science</h3>
          <div class="chips"><span class="chip">Machine learning</span><span class="chip">Algorithms</span><span class="chip">Data analysis</span></div>
          <h3 class="sec">Databases &amp; Networking</h3>
          <div class="chips"><span class="chip">Database design (SQL)</span><span class="chip">Network &amp; packet analysis</span></div>
          <h3 class="sec">IDEs &amp; Developer Tools</h3>
          <div class="chips"><span class="chip">IntelliJ IDEA</span><span class="chip">PyCharm</span><span class="chip">DataGrip</span><span class="chip">Git &amp; GitHub</span></div>
          <h3 class="sec">Enterprise</h3>
          <div class="chips"><span class="chip">SAP</span></div>
          <h3 class="sec">Multimedia</h3>
          <div class="chips"><span class="chip">Adobe Premiere Pro</span><span class="chip">After Effects</span><span class="chip">Audacity</span></div>
        </div>`,
    },
    experience: {
      title: "Experience", icon: ICON.case, desc: "Internship & education", w: 600, h: 430,
      address: ["Selim Vural", "Experience"],
      status: "2 items",
      body: () => `
        <div class="pad">
          <h3 class="sec">Work</h3>
          <table class="props">
            <tr><td>Role</td><td><b>IT Intern</b> · Gap İnşaat</td></tr>
            <tr><td>Length</td><td>175 hours</td></tr>
            <tr><td>Focus</td><td>SAP corporate data management</td></tr>
          </table>
          <h3 class="sec">Education</h3>
          <table class="props">
            <tr><td>School</td><td><b>Polish-Japanese Academy of Information Technology</b> (PJATK), Warsaw</td></tr>
            <tr><td>Programme</td><td>Data Science</td></tr>
            <tr><td>Thesis</td><td>Machine learning &amp; algorithms</td></tr>
          </table>
          <div class="btn-row"><a class="btn7" href="${LINKS.linkedin}" target="_blank" rel="noopener noreferrer">View LinkedIn ↗</a></div>
        </div>`,
    },
    contact: {
      title: "contact.txt - Notepad", icon: ICON.mail, label: "Contact", desc: "Get in touch", w: 520, h: 360,
      body: () => `
        <div class="notepad">
          <div class="np-menu"><span>File</span><span>Edit</span><span>Format</span><span>View</span><span>Help</span></div>
<pre class="np-text">Hi! Want to connect, collaborate, or just say hi?

  Email    : <a href="mailto:${LINKS.email}">${LINKS.email}</a>
  LinkedIn : <a href="${LINKS.linkedin}" target="_blank" rel="noopener noreferrer">linkedin.com/in/selim-vural</a>
  GitHub   : <a href="${LINKS.github}" target="_blank" rel="noopener noreferrer">github.com/1moreslim</a>

Based in Warsaw, Poland.
I usually reply within a day or two.

— Selim (1moreslim)</pre>
        </div>`,
    },
    readme: {
      title: "README.txt - Notepad", icon: ICON.note, label: "README.txt", desc: "Short version", w: 560, h: 440,
      body: () => `
        <div class="notepad">
          <div class="np-menu"><span>File</span><span>Edit</span><span>Format</span><span>View</span><span>Help</span></div>
<pre class="np-text">## Hi there, I'm Selim Vural

Data Science student from Turkey, living and studying
in Poland (PJATK, Warsaw). Thesis: machine learning
and algorithms.

### What I'm up to
- Studying Data Science and expanding my skill set
- Completed a 175-hour IT internship (SAP corporate
  data management) at Gap İnşaat
- Building projects with Python and Java
- Ask me about database design (SQL), or
  video/audio editing

### Tech stack
Python · Java · SQL · IntelliJ IDEA · PyCharm
DataGrip · SAP · Premiere Pro · After Effects · Audacity

### Outside of coding
Taekwon-do black belt. MMA, Taekwon-do and
football (Man City &amp; Beşiktaş). Fitness.</pre>
        </div>`,
    },
    bin: {
      title: "Recycle Bin", icon: ICON.bin, desc: "Deleted items", w: 560, h: 330,
      address: ["Recycle Bin"],
      status: "2 items",
      body: () => `
        <table class="filelist">
          <tr><th>Name</th><th>Original location</th><th>Size</th></tr>
          <tr><td class="fn">${ICON.note} old-portfolio.html</td><td>1moreslim.github.io</td><td>12 KB</td></tr>
          <tr><td class="fn">${ICON.note} bugs_i_fixed_at_3am.log</td><td>C:\\Projects</td><td>∞ KB</td></tr>
        </table>`,
    },
  };

  /* Desktop icons and start-menu items, in order */
  const DESKTOP = ["about", "hobbies", "projects", "skills", "experience", "contact", "readme", "bin"];
  const STARTMENU = ["about", "hobbies", "projects", "skills", "experience", "contact"];

  /* ---------------- Helpers ---------------- */
  const $ = (s, r = document) => r.querySelector(s);
  const isMobile = () => window.matchMedia("(max-width: 700px)").matches;
  const store = {
    get(k) { try { return sessionStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, v); } catch { /* ignore */ } },
  };

  /* ---------------- Boot ---------------- */
  const boot = $("#boot");
  const bootDone = () => { boot.classList.add("done"); setTimeout(() => boot.remove(), 600); afterBoot(); };
  if (store.get("booted")) { boot.remove(); requestAnimationFrame(afterBoot); }
  else { store.set("booted", "1"); boot.addEventListener("click", bootDone, { once: true }); setTimeout(() => boot.isConnected && !boot.classList.contains("done") && bootDone(), 1700); }

  let booted = false;
  function afterBoot() {
    if (booted) return; booted = true;
    const hash = location.hash.replace("#", "");
    if (APPS[hash]) openApp(hash);
    if (isMobile()) $("#balloon p").innerHTML = "Tap an icon on the desktop, or press the <b>1moreslim</b> button to open the menu.";
    setTimeout(() => { const b = $("#balloon"); if (open.size) return; b.hidden = false; setTimeout(() => (b.hidden = true), 9000); }, 900);
  }
  $(".balloon-x").addEventListener("click", () => ($("#balloon").hidden = true));

  /* ---------------- Desktop icons ---------------- */
  const iconsEl = $("#icons");
  iconsEl.innerHTML = DESKTOP.map(id => {
    const a = APPS[id];
    return `<li><button class="dicon" data-app="${id}" title="${a.desc}">${a.icon}<span>${a.label || a.title}</span></button></li>`;
  }).join("");
  iconsEl.addEventListener("click", e => {
    const btn = e.target.closest(".dicon"); if (!btn) return;
    iconsEl.querySelectorAll(".dicon").forEach(b => b.classList.toggle("selected", b === btn));
    if (isMobile() || e.detail === 0) openApp(btn.dataset.app); // touch / keyboard
  });
  iconsEl.addEventListener("dblclick", e => { const btn = e.target.closest(".dicon"); if (btn) openApp(btn.dataset.app); });
  $("#desktop").addEventListener("mousedown", e => {
    if (e.target.id === "desktop" || e.target.id === "icons") iconsEl.querySelectorAll(".selected").forEach(b => b.classList.remove("selected"));
  });

  /* ---------------- Window manager ---------------- */
  const winLayer = $("#windows");
  const tasksEl = $("#tasks");
  const open = new Map(); // id -> { win, task }
  let z = 10, cascade = 0;

  const svgMin = `<svg viewBox="0 0 11 11"><rect x="1" y="7" width="9" height="2.4" fill="#fff"/></svg>`;
  const svgMax = `<svg viewBox="0 0 11 11"><rect x="1.2" y="1.2" width="8.6" height="8.6" fill="none" stroke="#fff" stroke-width="1.6"/><rect x="1.2" y="1.2" width="8.6" height="2.4" fill="#fff"/></svg>`;
  const svgClose = `<svg viewBox="0 0 11 11"><path d="M1.5 1.5l8 8M9.5 1.5l-8 8" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>`;

  function openApp(id) {
    closeStart();
    $("#balloon").hidden = true;
    const app = APPS[id]; if (!app) return;
    if (open.has(id)) { const { win } = open.get(id); win.classList.remove("minimized"); focusWin(id); return; }

    const win = document.createElement("section");
    win.className = "win";
    win.setAttribute("role", "dialog");
    win.setAttribute("aria-label", app.title);
    win.dataset.app = id;

    const area = winLayer.getBoundingClientRect();
    const w = Math.min(app.w || 600, area.width - 20), h = Math.min(app.h || 450, area.height - 20);
    const baseX = Math.max(100, (area.width - w) / 2 - 60), baseY = Math.max(10, (area.height - h) / 2 - 40);
    const off = (cascade++ % 6) * 26;
    Object.assign(win.style, {
      width: w + "px", height: h + "px",
      left: Math.min(baseX + off, area.width - w - 10) + "px",
      top: Math.min(baseY + off, area.height - h - 10) + "px",
    });

    const toolbar = app.address ? `<div class="toolbar"><span class="nav-orb">◂</span><span class="nav-orb">▸</span>
      <div class="addr">${app.address.map((c, i) => `<span class="${i < app.address.length - 1 ? "crumb" : ""}">${c}</span>`).join("")}</div></div>` : "";
    win.innerHTML = `
      <div class="titlebar">
        <span class="t-ico">${app.icon}</span><span class="t-title">${app.title}</span>
        <div class="controls">
          <button class="b-min" aria-label="Minimize" title="Minimize">${svgMin}</button><button class="b-max" aria-label="Maximize" title="Maximize">${svgMax}</button><button class="b-close" aria-label="Close" title="Close">${svgClose}</button>
        </div>
      </div>
      ${toolbar}
      <div class="win-body">${app.body()}</div>
      ${app.status ? `<div class="win-status">${app.status}</div>` : ""}`;
    winLayer.appendChild(win);
    wireClubImages(win);

    const task = document.createElement("button");
    task.className = "task open";
    task.setAttribute("role", "listitem");
    task.title = app.title;
    task.innerHTML = app.icon;
    task.addEventListener("click", () => {
      if (win.classList.contains("minimized")) { win.classList.remove("minimized"); focusWin(id); }
      else if (task.classList.contains("active")) minimize(id);
      else focusWin(id);
    });
    tasksEl.appendChild(task);

    open.set(id, { win, task });

    win.addEventListener("mousedown", () => focusWin(id));
    win.addEventListener("touchstart", () => focusWin(id), { passive: true });
    win.querySelector(".b-close").addEventListener("click", e => { e.stopPropagation(); closeApp(id); });
    win.querySelector(".b-min").addEventListener("click", e => { e.stopPropagation(); minimize(id); });
    win.querySelector(".b-max").addEventListener("click", e => { e.stopPropagation(); win.classList.toggle("maximized"); });
    win.querySelector(".titlebar").addEventListener("dblclick", e => { if (!e.target.closest(".controls")) win.classList.toggle("maximized"); });
    makeDraggable(win);
    app.onOpen?.(win);
    focusWin(id);
    if (history.replaceState) history.replaceState(null, "", "#" + id);
  }

  function focusWin(id) {
    open.forEach((o, key) => {
      const on = key === id;
      o.win.classList.toggle("inactive", !on);
      o.task.classList.toggle("active", on && !o.win.classList.contains("minimized"));
    });
    const o = open.get(id); if (o) o.win.style.zIndex = ++z;
  }
  function minimize(id) {
    const o = open.get(id); if (!o) return;
    o.win.classList.add("minimized"); o.task.classList.remove("active");
    const top = [...open.entries()].filter(([, v]) => !v.win.classList.contains("minimized")).sort((a, b) => b[1].win.style.zIndex - a[1].win.style.zIndex)[0];
    if (top) focusWin(top[0]);
  }
  function closeApp(id) {
    const o = open.get(id); if (!o) return;
    open.delete(id);
    o.task.remove();
    o.win.classList.add("closing");
    setTimeout(() => o.win.remove(), 150);
    if (history.replaceState) history.replaceState(null, "", location.pathname + location.search);
  }

  function makeDraggable(win) {
    const bar = win.querySelector(".titlebar");
    let sx, sy, ox, oy, dragging = false;
    bar.addEventListener("pointerdown", e => {
      if (e.target.closest(".controls") || isMobile() || win.classList.contains("maximized")) return;
      dragging = true; sx = e.clientX; sy = e.clientY; ox = win.offsetLeft; oy = win.offsetTop;
      bar.setPointerCapture(e.pointerId);
    });
    bar.addEventListener("pointermove", e => {
      if (!dragging) return;
      const area = winLayer.getBoundingClientRect();
      const nx = Math.min(Math.max(ox + e.clientX - sx, -win.offsetWidth + 120), area.width - 120);
      const ny = Math.min(Math.max(oy + e.clientY - sy, 0), area.height - 30);
      win.style.left = nx + "px"; win.style.top = ny + "px";
    });
    const end = () => (dragging = false);
    bar.addEventListener("pointerup", end);
    bar.addEventListener("pointercancel", end);
  }

  /* Buttons/links inside windows & menu with data-open */
  document.addEventListener("click", e => {
    const t = e.target.closest("[data-open]");
    if (t) { e.preventDefault(); openApp(t.dataset.open); }
  });

  /* ---------------- Start menu ---------------- */
  const startBtn = $("#startbtn"), startMenu = $("#startmenu"), smList = $("#sm-list"), smSearch = $("#sm-search");
  smList.innerHTML = STARTMENU.map(id => {
    const a = APPS[id];
    return `<li><button class="sm-item" data-open="${id}">${a.icon}<span><b>${a.label || a.title}</b><small>${a.desc}</small></span></button></li>`;
  }).join("");
  wireClubImages(startMenu);

  function toggleStart(force) {
    const show = force ?? startMenu.hidden;
    startMenu.hidden = !show;
    startBtn.setAttribute("aria-expanded", String(show));
    if (show) { smSearch.value = ""; filterMenu(""); if (!isMobile()) setTimeout(() => smSearch.focus(), 30); }
  }
  function closeStart() { toggleStart(false); }
  startBtn.addEventListener("click", e => { e.stopPropagation(); toggleStart(); });
  document.addEventListener("mousedown", e => { if (!startMenu.hidden && !startMenu.contains(e.target) && !startBtn.contains(e.target)) closeStart(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeStart(); $("#balloon").hidden = true; } });

  function filterMenu(q) {
    q = q.trim().toLowerCase();
    let first = null;
    smList.querySelectorAll(".sm-item").forEach(b => {
      const hit = !q || b.textContent.toLowerCase().includes(q);
      b.parentElement.hidden = !hit;
      b.classList.remove("hl");
      if (hit && q && !first) first = b;
    });
    first?.classList.add("hl");
    return first;
  }
  smSearch.addEventListener("input", () => filterMenu(smSearch.value));
  smSearch.addEventListener("keydown", e => {
    if (e.key === "Enter") { const f = filterMenu(smSearch.value) || smList.querySelector("li:not([hidden]) .sm-item"); f?.click(); }
  });
  startMenu.querySelector(".sm-allprog").addEventListener("click", () => openApp("projects"));
  startMenu.querySelectorAll(".club").forEach(c => c.addEventListener("click", () => openApp("hobbies")));

  /* ---------------- Shut down / restart ---------------- */
  const sd = $("#shutdown");
  function shutdown(restart) {
    closeStart();
    sd.hidden = false; sd.classList.remove("off");
    $(".sd-text").textContent = restart ? "Restarting…" : "Shutting down…";
    setTimeout(() => {
      if (restart) { store.set("booted", ""); location.reload(); return; }
      sd.classList.add("off");
      $(".sd-text").textContent = "It's now safe to close this tab. Click anywhere to start again.";
      sd.addEventListener("click", () => { store.set("booted", ""); location.reload(); }, { once: true });
    }, 1800);
  }
  $("#btn-shutdown").addEventListener("click", () => shutdown(false));
  $("#btn-restart").addEventListener("click", () => shutdown(true));

  /* ---------------- Show desktop ---------------- */
  $("#showdesk").addEventListener("click", () => {
    const anyVisible = [...open.values()].some(o => !o.win.classList.contains("minimized"));
    open.forEach((o, id) => anyVisible ? minimize(id) : o.win.classList.remove("minimized"));
    if (!anyVisible) { const last = [...open.keys()].pop(); if (last) focusWin(last); }
  });

  /* ---------------- Clock ---------------- */
  const pad = n => String(n).padStart(2, "0");
  function tick() {
    const d = new Date();
    $("#clock-time").textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}`;
    $("#clock-date").textContent = `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()}`;
    $("#clock").title = d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  }
  tick(); setInterval(tick, 10000);
})();
