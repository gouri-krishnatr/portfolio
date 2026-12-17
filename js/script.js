/* =========================================================
   PORTFOLIO SCRIPT
   PART 1 (top)   : YOUR DATA. Edit this part to customise the site.
   PART 2 (below) : The code that builds the page. You rarely need to edit it.
   ========================================================= */

/* ================= PART 1: YOUR DATA ================= */

// Basic details used by the contact form and the typing animation.
const SITE = {
  email: "your.email@example.com",
  typingWords: ["Learning to code", "Building small projects", "Solving problems", "Curious about everything tech"]
};

// Skills. "level" is 0 to 100 (beginner-friendly: be honest!).
// You can also remove skills on the page using the "Edit skills" button.
const DEFAULT_SKILLS = [
  { group: "Programming Languages", items: [
    { name: "C", level: 40 }, { name: "Python", level: 40 }, { name: "Java", level: 20 }, { name: "JavaScript", level: 30 } ] },
  { group: "Web Development", items: [
    { name: "HTML", level: 50 }, { name: "CSS", level: 40 }, { name: "JavaScript", level: 30 } ] },
  { group: "CS Fundamentals", items: [
    { name: "Data Structures and Algorithms", level: 20 }, { name: "Object-Oriented Programming", level: 25 },
    { name: "Database Management Systems", level: 20 }, { name: "Computer Networks", level: 15 }, { name: "Operating Systems", level: 15 } ] },
  { group: "Tools and Platforms", items: [
    { name: "Git and GitHub", level: 25 }, { name: "VS Code", level: 60 }, { name: "MySQL", level: 20 }, { name: "Linux basics", level: 20 } ] }
];

// Achievement categories (used for filter buttons).
const ACHIEVEMENT_CATEGORIES = [
  "Academic", "Programming", "Project", "Technical Event", "Learning", "Leadership"
];

// Achievements. Every item below is a SAMPLE placeholder (sample: true).
// Replace the text with your real achievement, then delete the line "sample: true".
// "link" is optional: use "" if you have none.
const ACHIEVEMENTS = [
  { category: "Academic", title: "Sample: Semester result or award", desc: "Describe your real result, rank, or recognition here.", date: "Add year", link: "", sample: true },
  { category: "Academic", title: "Sample: Subject topper or department recognition", desc: "Only add this if it really happened.", date: "Add year", link: "", sample: true },
  { category: "Programming", title: "Sample: Coding practice milestone", desc: "For example: number of problems solved on HackerRank, with your profile link.", date: "Add date", link: "", sample: true },
  { category: "Programming", title: "Sample: Coding contest or challenge", desc: "Name the contest and what you did. Participation counts.", date: "Add date", link: "", sample: true },
  { category: "Project", title: "Sample: First finished project", desc: "Say what you built, which tools you used, and what you learned.", date: "Add date", link: "", sample: true },
  { category: "Project", title: "Sample: Database-driven mini app", desc: "A small app that stores data, such as a student record system.", date: "Add date", link: "", sample: true },
  { category: "Technical Event", title: "Sample: Hackathon or workshop", desc: "Write the event name, your role, and one thing you learned.", date: "Add date", link: "", sample: true },
  { category: "Technical Event", title: "Sample: Project presentation", desc: "Mention where you presented and to whom.", date: "Add date", link: "", sample: true },
  { category: "Learning", title: "Sample: Completed online course", desc: "Course name, platform (NPTEL, Coursera, etc.), and completion date.", date: "Add date", link: "", sample: true },
  { category: "Leadership", title: "Sample: Volunteered at a college tech event", desc: "Describe your role, such as organiser, volunteer, or peer mentor.", date: "Add date", link: "", sample: true }
];

// Projects. Put your real GitHub and demo links in "github" and "demo".
// If a link is "" the button will show a reminder instead of opening a page.
const PROJECTS = [
  { title: "Personal Portfolio Website", desc: "This site: a place to show my learning journey.", tech: ["HTML", "CSS", "JavaScript"], learned: "Page structure, responsive layouts, and basic DOM scripting.", github: "", demo: "" },
  { title: "Simple Calculator", desc: "A calculator that handles basic arithmetic in the browser.", tech: ["HTML", "CSS", "JavaScript"], learned: "Handling button clicks and updating the page.", github: "", demo: "" },
  { title: "Student Record Management System", desc: "Add, view, update, and delete student records from the terminal.", tech: ["Python"], learned: "Functions, lists, dictionaries, and file handling.", github: "", demo: "" },
  { title: "To-Do List Application", desc: "Add tasks, tick them off, and delete them.", tech: ["JavaScript"], learned: "Arrays, events, and saving data in the browser.", github: "", demo: "" },
  { title: "Library Management System", desc: "Track books and members using a database.", tech: ["Python", "MySQL"], learned: "Connecting a program to a database and writing basic SQL.", github: "", demo: "" },
  { title: "Number Guessing Game", desc: "The computer picks a number and you try to guess it.", tech: ["Python"], learned: "Loops, conditions, and random numbers.", github: "", demo: "" },
  { title: "Tic-Tac-Toe Game", desc: "A two-player game played on a 3x3 grid.", tech: ["HTML", "CSS", "JavaScript"], learned: "Game logic, arrays, and checking win conditions.", github: "", demo: "" }
];

// Certificates (all samples). "image" can be a file path like "images/python-cert.jpg".
// Leave "image" and "link" empty to show a placeholder.
const CERTIFICATES = [
  { title: "Sample: Programming Certificate", org: "Issuing organization", date: "Month Year", image: "", link: "" },
  { title: "Sample: Python Certificate", org: "Issuing organization", date: "Month Year", image: "", link: "" },
  { title: "Sample: Web Development Certificate", org: "Issuing organization", date: "Month Year", image: "", link: "" },
  { title: "Sample: Database Certificate", org: "Issuing organization", date: "Month Year", image: "", link: "" },
  { title: "Sample: Technical Workshop Certificate", org: "Issuing organization", date: "Month Year", image: "", link: "" },
  { title: "Sample: Online Course Completion", org: "Issuing organization", date: "Month Year", image: "", link: "" }
];

// Workshops and activities for the timeline (newest first). All samples.
const ACTIVITIES = [
  { title: "Sample: Tech fest participation", when: "Add date", desc: "Name the fest and the event you joined." },
  { title: "Sample: Hackathon", when: "Add date", desc: "Team name, problem you worked on, and what you learned." },
  { title: "Sample: Coding bootcamp", when: "Add date", desc: "Organiser and topics covered." },
  { title: "Sample: Technical seminar", when: "Add date", desc: "Topic and speaker." },
  { title: "Sample: College workshop", when: "Add date", desc: "Workshop title and one takeaway." },
  { title: "Sample: Department activity", when: "Add date", desc: "What the activity was and your part in it." },
  { title: "Sample: Volunteering", when: "Add date", desc: "Where you helped and how." },
  { title: "Sample: Peer-learning session", when: "Add date", desc: "Topic you learned or taught with classmates." }
];


/* ================= PART 2: THE CODE ================= */

/* ---------- Small helpers ---------- */

// Short names for finding elements.
const $ = (selector) => document.querySelector(selector);

// Makes text safe to put inside HTML.
function esc(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// Makes a grey placeholder image (an SVG) so no image files are needed.
function placeholder(label, w = 640, h = 360) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1C2541"/><stop offset="1" stop-color="#3A506B"/></linearGradient></defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <text x="50%" y="50%" fill="#FFD76A" font-family="Arial" font-size="${Math.round(w / 22)}" text-anchor="middle" dominant-baseline="middle">${label}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

// Shows a short message at the bottom of the screen.
let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("is-show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-show"), 3200);
}

// Saving to localStorage can fail in private mode, so we wrap it safely.
function saveData(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ } }
function loadData(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; } }

// Buttons whose link is empty show a reminder instead of going nowhere.
function linkOrReminder(link, what) {
  return link
    ? `href="${esc(link)}" target="_blank" rel="noopener"`
    : `href="#" data-missing="${esc(what)}"`;
}
document.addEventListener("click", (event) => {
  const missing = event.target.closest("[data-missing]");
  if (missing) {
    event.preventDefault();
    showToast("Add your " + missing.dataset.missing + " link in js/script.js");
  }
});


/* ---------- Theme (dark / light) ---------- */
function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const button = $("#theme-toggle");
  button.textContent = theme === "dark" ? "☀" : "☾";
  button.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  saveData("theme", theme);
}
setTheme(loadData("theme") || "dark");
$("#theme-toggle").addEventListener("click", () => {
  setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
});


/* ---------- Mobile menu ---------- */
const burger = $("#burger");
const navLinks = $("#nav-links");
function closeMenu() {
  navLinks.classList.remove("is-open");
  burger.setAttribute("aria-expanded", "false");
  burger.textContent = "☰";
}
burger.addEventListener("click", () => {
  const open = navLinks.classList.toggle("is-open");
  burger.setAttribute("aria-expanded", String(open));
  burger.textContent = open ? "✕" : "☰";
});
navLinks.addEventListener("click", (e) => { if (e.target.matches("a")) closeMenu(); });


/* ---------- Hero: photo placeholder and typing animation ---------- */
$("#profile-photo").src = placeholder("Your photo", 300, 300);  // or set to "images/me.jpg"

let wordIndex = 0, charIndex = 0, deleting = false;
function typeLoop() {
  const word = SITE.typingWords[wordIndex];
  charIndex += deleting ? -1 : 1;
  $("#typing").textContent = word.slice(0, charIndex);

  let delay = deleting ? 45 : 85;
  if (!deleting && charIndex === word.length) { deleting = true; delay = 1400; }       // pause at full word
  else if (deleting && charIndex === 0) { deleting = false; wordIndex = (wordIndex + 1) % SITE.typingWords.length; delay = 350; }
  setTimeout(typeLoop, delay);
}
typeLoop();


/* ---------- Skills (editable) ---------- */
let skills = loadData("skills") || JSON.parse(JSON.stringify(DEFAULT_SKILLS));  // copy so defaults stay safe

function renderSkills() {
  const grid = $("#skills-grid");
  grid.innerHTML = skills.map((group, g) => `
    <article class="skill-group">
      <h3>${esc(group.group)}</h3>
      ${group.items.map((s, i) => `
        <div class="skill">
          <div class="skill__top">
            <span>${esc(s.name)} <span class="skill__level">${s.level}%</span></span>
            <span class="skill__edit">
              <button class="mini-btn" type="button" data-act="down" data-g="${g}" data-i="${i}" aria-label="Lower ${esc(s.name)} level">−</button>
              <button class="mini-btn" type="button" data-act="up" data-g="${g}" data-i="${i}" aria-label="Raise ${esc(s.name)} level">+</button>
              <button class="mini-btn" type="button" data-act="remove" data-g="${g}" data-i="${i}" aria-label="Remove ${esc(s.name)}">✕</button>
            </span>
          </div>
          <div class="skill__bar" role="progressbar" aria-valuenow="${s.level}" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(s.name)}">
            <div class="skill__fill" style="width:${s.level}%"></div>
          </div>
        </div>`).join("") || "<p class='muted'>No skills left in this group.</p>"}
    </article>`).join("");
}

$("#skills-grid").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-act]");
  if (!btn) return;
  const item = skills[btn.dataset.g].items[btn.dataset.i];
  if (btn.dataset.act === "up") item.level = Math.min(100, item.level + 10);
  if (btn.dataset.act === "down") item.level = Math.max(0, item.level - 10);
  if (btn.dataset.act === "remove") skills[btn.dataset.g].items.splice(btn.dataset.i, 1);
  saveData("skills", skills);
  renderSkills();
});
$("#skills-edit").addEventListener("click", () => {
  const editing = $("#skills-grid").classList.toggle("skills--editing");
  $("#skills-edit").textContent = editing ? "Done editing" : "Edit skills";
  $("#skills-reset").hidden = !editing;
});
$("#skills-reset").addEventListener("click", () => {
  skills = JSON.parse(JSON.stringify(DEFAULT_SKILLS));
  saveData("skills", skills);
  renderSkills();
  showToast("Skills reset to the defaults");
});
renderSkills();


/* ---------- Achievements ---------- */
let activeCategory = "All";

function renderAchievements() {
  // Count of real (non-sample) achievements for each category
  const real = ACHIEVEMENTS.filter((a) => !a.sample).length;
  $("#achv-stats").innerHTML =
    `<div class="stat"><b>${real}</b><span>Real achievements added</span></div>` +
    ACHIEVEMENT_CATEGORIES.map((c) => `<div class="stat"><b>${ACHIEVEMENTS.filter((a) => a.category === c).length}</b><span>${esc(c)}</span></div>`).join("");

  $("#achv-filters").innerHTML = ["All", ...ACHIEVEMENT_CATEGORIES].map((c) =>
    `<button class="chip ${c === activeCategory ? "is-active" : ""}" type="button" data-cat="${esc(c)}" aria-pressed="${c === activeCategory}">${esc(c)}</button>`).join("");

  const list = ACHIEVEMENTS.filter((a) => activeCategory === "All" || a.category === activeCategory);
  $("#achv-grid").innerHTML = list.map((a) => `
    <article class="achv">
      <img src="${placeholder("Certificate or proof image")}" alt="Placeholder for proof of: ${esc(a.title)}" loading="lazy" width="640" height="360">
      <div class="achv__body">
        <div class="achv__meta"><span class="badge">${esc(a.category)}${a.sample ? " &middot; Sample" : ""}</span><span>${esc(a.date)}</span></div>
        <h3>${esc(a.title)}</h3>
        <p>${esc(a.desc)}</p>
        ${a.link ? `<a href="${esc(a.link)}" target="_blank" rel="noopener">View proof or details</a>` : ""}
      </div>
    </article>`).join("");
}
$("#achv-filters").addEventListener("click", (e) => {
  const chip = e.target.closest("[data-cat]");
  if (!chip) return;
  activeCategory = chip.dataset.cat;
  renderAchievements();
});
renderAchievements();


/* ---------- Projects ---------- */
$("#projects-grid").innerHTML = PROJECTS.map((p) => `
  <article class="project" tabindex="0" aria-expanded="false">
    <div class="project__img"><img src="${placeholder(p.title)}" alt="Preview placeholder for ${esc(p.title)}" loading="lazy" width="640" height="360"></div>
    <div class="project__body">
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.desc)}</p>
      <ul class="tags">${p.tech.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      <p class="project__more"><strong>What I learned:</strong> ${esc(p.learned)}</p>
      <div class="project__btns">
        <a class="btn btn--small btn--ghost" ${linkOrReminder(p.github, "GitHub repository")}>GitHub</a>
        <a class="btn btn--small btn--primary" ${linkOrReminder(p.demo, "live demo")}>Live Demo</a>
      </div>
    </div>
  </article>`).join("");

// Click (or Enter/Space) on a card opens or closes its extra details.
function toggleProject(card) {
  const open = card.classList.toggle("is-open");
  card.setAttribute("aria-expanded", String(open));
}
$("#projects-grid").addEventListener("click", (e) => {
  if (e.target.closest("a")) return;                  // let the buttons work normally
  const card = e.target.closest(".project");
  if (card) toggleProject(card);
});
$("#projects-grid").addEventListener("keydown", (e) => {
  if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("project")) {
    e.preventDefault();
    toggleProject(e.target);
  }
});


/* ---------- Certificates + preview window ---------- */
$("#certs-grid").innerHTML = CERTIFICATES.map((c, i) => `
  <article class="cert">
    <h3>${esc(c.title)}</h3>
    <p>${esc(c.org)}<br>${esc(c.date)}</p>
    <button class="btn btn--small btn--ghost" type="button" data-cert="${i}">View Certificate</button>
  </article>`).join("");

const modal = $("#cert-modal");
let lastFocused = null;
function openCert(index) {
  const cert = CERTIFICATES[index];
  lastFocused = document.activeElement;
  $("#modal-img").src = cert.image || placeholder("Certificate image placeholder", 640, 440);
  $("#modal-img").alt = cert.image ? "Certificate: " + cert.title : "Placeholder for " + cert.title;
  $("#modal-title").textContent = cert.title;
  $("#modal-meta").textContent = cert.org + " · " + cert.date;
  const link = $("#modal-link");
  link.hidden = !cert.link;
  if (cert.link) link.href = cert.link;
  modal.hidden = false;
  $("#modal-close").focus();
}
function closeCert() {
  modal.hidden = true;
  if (lastFocused) lastFocused.focus();
}
$("#certs-grid").addEventListener("click", (e) => {
  const btn = e.target.closest("[data-cert]");
  if (btn) openCert(Number(btn.dataset.cert));
});
$("#modal-close").addEventListener("click", closeCert);
modal.addEventListener("click", (e) => { if (e.target === modal) closeCert(); });   // click outside to close
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeCert(); });


/* ---------- Activities timeline ---------- */
$("#activities-list").innerHTML = ACTIVITIES.map((a) => `
  <li class="timeline__item reveal">
    <span class="timeline__dot"></span>
    <h4>${esc(a.title)}</h4>
    <p class="timeline__meta">${esc(a.when)}</p>
    <p>${esc(a.desc)}</p>
  </li>`).join("");


/* ---------- Contact form validation ---------- */
$("#contact-email").textContent = SITE.email;
$("#contact-email").href = "mailto:" + SITE.email;

const form = $("#contact-form");
const rules = {
  name:    (v) => (v.length < 2 ? "Please enter your name." : ""),
  email:   (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Enter a valid email, like name@example.com."),
  subject: (v) => (v.length < 3 ? "Please add a short subject." : ""),
  message: (v) => (v.length < 10 ? "Write at least 10 characters." : "")
};
function checkField(name) {
  const input = form.elements[name];
  const error = rules[name](input.value.trim());
  $("#e-" + name).textContent = error;
  input.classList.toggle("is-invalid", Boolean(error));
  input.setAttribute("aria-invalid", String(Boolean(error)));
  return !error;
}
Object.keys(rules).forEach((name) => form.elements[name].addEventListener("blur", () => checkField(name)));

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const allValid = Object.keys(rules).map(checkField).every(Boolean);   // check every field
  if (!allValid) { $("#form-status").textContent = "Please fix the highlighted fields."; return; }

  // No server here, so we open the visitor's own email app instead.
  const body = `${form.elements.message.value.trim()}\n\nFrom: ${form.elements.name.value.trim()} (${form.elements.email.value.trim()})`;
  window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(form.elements.subject.value.trim())}&body=${encodeURIComponent(body)}`;
  $("#form-status").textContent = "Your email app should open now. If it does not, write to " + SITE.email + " directly.";
});


/* ---------- Scroll behaviour ---------- */

// 1) Reveal sections as they come into view
document.querySelectorAll(".section__title, .section__sub, .about__text, .skills__tools, .achv__stats, .filters, .contact__info, .form, .about__grid > div:last-child").forEach((el) => el.classList.add("reveal"));
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add("is-visible"); revealObserver.unobserve(entry.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// Grid cards are created by JavaScript above, so we reveal them with a simpler approach.
document.querySelectorAll(".achv, .project, .cert, .skill-group").forEach((el) => { el.classList.add("reveal"); revealObserver.observe(el); });
// Cards re-drawn later (skills editing, achievement filter) should stay visible:
new MutationObserver((list) => list.forEach((m) => m.addedNodes.forEach((n) => {
  if (n.nodeType === 1) { n.classList.add("reveal", "is-visible"); }
}))).observe(document.body, { childList: true, subtree: true });

// 2) Highlight the nav link of the section you are reading, and show the back-to-top button
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav__link");
const toTop = $("#to-top");
function onScroll() {
  const position = window.scrollY + 140;
  let current = sections[0].id;
  sections.forEach((s) => { if (s.offsetTop <= position) current = s.id; });
  navItems.forEach((link) => link.classList.toggle("is-active", link.getAttribute("href") === "#" + current));
  toTop.hidden = window.scrollY < 600;
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Footer year
$("#year").textContent = new Date().getFullYear();
