/*
  main.js - all my own JavaScript for the portfolio

  Bootstrap already does the modal, the accordions, the tabs, the menu
  collapsing on mobile and the scrollspy. Everything in this file is
  stuff I added on top of that:

    1. Project cards + the filter buttons + the search box
    2. Filling in the project pop-up (modal) with the right project
    3. The grades accordion + the grades chart
    4. The experience section + the stats counting up
    5. My latest repos pulled in from GitHub
    6. The light / dark mode switch
    7. The "copy email" button
    8. The contact form

  All my content (projects, grades, jobs) lives in data.js, which loads
  before this file. So PROJECTS, GRADES and EXPERIENCE are already there.
*/


// A shortcut so I can write $('#something') instead of
// document.querySelector('#something') every single time
const $ = (selector) => document.querySelector(selector);

// esc() makes text safe before I put it into the page.
// It swaps characters like < and > for their HTML codes, so if a project
// title (or something from GitHub) had HTML in it, it would show as text
// instead of breaking my page or running as code
const esc = (text) => String(text).replace(/[&<>"']/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));

// The category names in data.js are short ids like "iot",
// this turns them into the nice labels I show on the buttons
const CATEGORY_LABELS = {
  all: 'All', cloud: 'Cloud', security: 'Security', networking: 'Networking',
  iot: 'IoT', data: 'Data', web: 'Web'
};


/* ---------- 1. Projects: cards, filter and search ---------- */

const grid = $('#projectGrid');        // Where the cards go
const filterBox = $('#projectFilters'); // Where the filter buttons go
const searchBox = $('#projectSearch');  // The search input
let activeCategory = 'all';             // Which filter is picked right now

// Makes one filter button for each category that's actually used,
// so I never end up with a button that shows zero projects
function renderFilters() {
  // flatMap puts every project's categories into one list,
  // and a Set removes the duplicates
  const used = new Set(PROJECTS.flatMap((p) => p.categories));
  const ids = ['all', ...Object.keys(CATEGORY_LABELS).filter((id) => used.has(id))];

  // aria-pressed tells screen readers which button is switched on
  filterBox.innerHTML = ids.map((id) =>
    `<button type="button" class="filter-btn" data-category="${id}" aria-pressed="${id === activeCategory}">${CATEGORY_LABELS[id]}</button>`
  ).join('');
}

// Builds the HTML for one project card and gives it back as a string
function projectCard(p) {
  const cats = p.categories.map((c) => CATEGORY_LABELS[c]).join(' · ');
  // Right side says which year of college it's from (Year 2, 3 or 4) so it's clear at a glance
  const meta = `<div class="project-meta"><span>${esc(cats)}</span><span>${esc(p.level)}, ${esc(p.year)}</span></div>`;

  // Only the first 4 tools go on the card, the full list is in the pop-up
  const tags = `<ul class="tag-list" aria-label="Tools used">${p.stack.slice(0, 4).map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;

  // data-bs-toggle and data-bs-target tell Bootstrap to open the modal.
  // data-project remembers which project this button belongs to (used in section 2)
  const button = `<button type="button" class="link-arrow" data-project="${esc(p.id)}"
      data-bs-toggle="modal" data-bs-target="#projectModal"
      aria-label="View details for ${esc(p.title)}">View project</button>`;

  // My main project (AWS EU Baseline) gets a big full-width card
  // with its key numbers on the right
  if (p.featured) {
    return `
      <div class="col-12">
        <article class="card project-card project-card--featured">
          <div class="row g-4 align-items-center">
            <div class="col-lg-7">
              ${meta}
              <p class="featured-label">Featured</p>
              <h3 class="card-title">${esc(p.title)}</h3>
              <p class="card-text">${esc(p.summary)}</p>
              ${tags}
              ${button}
            </div>
            <div class="col-lg-5">
              <dl class="figure-list">
                ${(p.figures || []).map((f) => `<div><dt>${esc(f.value)}</dt><dd>${esc(f.label)}</dd></div>`).join('')}
              </dl>
            </div>
          </div>
        </article>
      </div>`;
  }

  // Every other project: a photo or screenshot on top if I have one,
  // if not, the main tool's name shows in big letters instead
  const img = p.images && p.images[0];
  const top = img
    ? `<img class="card-img-top" src="${esc(img.src)}" alt="${esc(img.alt)}" loading="lazy">`
    : `<div class="card-cover" aria-hidden="true"><span>${esc(p.stack[0])}</span></div>`;

  // col-md-6 col-xl-4 = 1 card per row on phones, 2 on tablets, 3 on big screens
  return `
    <div class="col-md-6 col-xl-4">
      <article class="card project-card has-img">
        ${top}
        <div class="card-body">
          ${meta}
          <h3 class="card-title">${esc(p.title)}</h3>
          <p class="card-text">${esc(p.summary)}</p>
          ${tags}
          ${button}
        </div>
      </article>
    </div>`;
}

// Shows only the projects that match the picked filter AND the search box
function renderProjects() {
  // Splits the search into separate words. Each word just has to appear
  // somewhere in the project, and capitals don't matter
  // (so "python dashboard" still finds my H&M project)
  const words = searchBox.value.toLowerCase().split(/\s+/).filter(Boolean);

  const matches = PROJECTS.filter((p) => {
    const inCategory = activeCategory === 'all' || p.categories.includes(activeCategory);
    // Everything about the project squashed into one lowercase string to search through
    const text = [p.title, p.summary, p.context, ...p.stack, ...p.categories].join(' ').toLowerCase();
    return inCategory && words.every((w) => text.includes(w));
  });

  grid.innerHTML = matches.map(projectCard).join('');
  $('#projectCount').textContent = `Showing ${matches.length} of ${PROJECTS.length} projects`;

  // If nothing matches, show the "no projects match" box with a reset button
  $('#projectEmpty').classList.toggle('d-none', matches.length > 0);
}

// One listener on the whole button group instead of one per button.
// closest() works out which button was actually clicked
filterBox.addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return; // Clicked the gap between buttons, so do nothing
  activeCategory = btn.dataset.category;
  filterBox.querySelectorAll('.filter-btn').forEach((b) => b.setAttribute('aria-pressed', b === btn));
  renderProjects();
});

// re-filters every time a letter is typed
searchBox.addEventListener('input', renderProjects);

// The "show all projects" button: clears the search and the filter
$('#clearFilters').addEventListener('click', () => {
  activeCategory = 'all';
  searchBox.value = '';
  renderFilters();
  renderProjects();
});


/* ---------- 2. Project pop-up (modal) ---------- */
// Bootstrap opens and closes the modal by itself.
// 'show.bs.modal' is an event Bootstrap fires right before it opens,
// so I use it to fill the modal with the project whose button was clicked.
// e.relatedTarget is that button.

$('#projectModal').addEventListener('show.bs.modal', (e) => {
  const p = PROJECTS.find((item) => item.id === e.relatedTarget.dataset.project);
  if (!p) return;

  // textContent instead of innerHTML here because it's just plain text
  $('#projectModalMeta').textContent = `${p.context} · ${p.year}`;
  $('#projectModalTitle').textContent = p.title;

  // Photos/screenshots of the project, with a caption under each
  const pics = (p.images || []).map((im) =>
    `<figure class="modal-shot"><img src="${esc(im.src)}" alt="${esc(im.alt)}"><figcaption>${esc(im.alt)}</figcaption></figure>`
  ).join('');

  // Links (only GitHub for now). Object.entries turns { github: 'url' } into [['github', 'url']]
  const links = Object.entries(p.links || {}).map(([name, url]) =>
    `<a class="btn btn-outline-brand btn-sm me-2" href="${esc(url)}" target="_blank" rel="noopener">View on ${name === 'github' ? 'GitHub' : esc(name)}</a>`
  ).join('');

  // The ? : bits mean "only add this part if the project has it"
  $('#projectModalBody').innerHTML = `
    ${pics ? `<div class="modal-gallery">${pics}</div>` : ''}
    <p class="lead-text mb-3">${esc(p.summary)}</p>
    ${p.role ? `<p class="role-line"><strong>my role</strong>${esc(p.role)}</p>` : ''}
    <h3 class="sub-title mt-4">Highlights</h3>
    <ul>${p.highlights.map((h) => `<li class="mb-2">${esc(h)}</li>`).join('')}</ul>
    <h3 class="sub-title mt-4">Built with</h3>
    <ul class="tag-list">${p.stack.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
    ${links ? `<div class="mt-3">${links}</div>` : ''}
  `;
});


/* ---------- 3. Grades: accordion + chart ---------- */

// Builds a Bootstrap accordion with one panel per year,
// and a Bootstrap table (table-hover) of my modules inside each panel
function renderGrades() {
  const years = [...GRADES.years].reverse(); // Newest year first, and [...] copies it so the original stays the same

  $('#gradesAccordion').innerHTML = years.map((y, i) => `
    <div class="accordion-item">
      <h4 class="accordion-header">
        <!-- The first year (i === 0) starts open, the rest start closed -->
        <button class="accordion-button ${i === 0 ? '' : 'collapsed'}" type="button"
                data-bs-toggle="collapse" data-bs-target="#grades-${i}"
                aria-expanded="${i === 0}" aria-controls="grades-${i}">
          ${esc(y.year)} · average ${esc(y.average)}%
        </button>
      </h4>
      <div id="grades-${i}" class="accordion-collapse collapse ${i === 0 ? 'show' : ''}" data-bs-parent="#gradesAccordion">
        <div class="accordion-body">
          <table class="table table-hover brand-table">
            <caption class="visually-hidden">${esc(y.year)} module grades</caption>
            <thead><tr><th scope="col">Module</th><th scope="col">Grade</th></tr></thead>
            <tbody>
              ${y.modules.map((m) => `
                <tr>
                  <td>${esc(m.name)}</td>
                  <td><span class="grade-pill ${m.highlight ? 'is-top' : ''}">${esc(m.grade)}</span></td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>`).join('');

  $('#gradesNote').textContent = GRADES.note;
}

let gradesChart; // Kept outside the function so I can delete the old chart before drawing a new one

// A line chart of my average grade each year, made with Chart.js.
// I picked a line chart because the question it answers is "is she improving?"
function drawGradesChart() {
  // If Chart.js didn't load (no internet), skip it. The table still shows every grade
  if (typeof Chart === 'undefined') return;

  // Grabs my colours from the CSS so the chart matches the theme
  const styles = getComputedStyle(document.documentElement);
  const red = styles.getPropertyValue('--red').trim();
  const ink = styles.getPropertyValue('--ink').trim();
  const muted = styles.getPropertyValue('--muted').trim();

  // Chart.js won't draw on a canvas that already has a chart, so remove the old one first
  if (gradesChart) gradesChart.destroy();

  gradesChart = new Chart($('#gradesChart'), {
    type: 'line',
    data: {
      labels: GRADES.years.map((y) => y.year.split(' (')[0]), // "Year 2 (2024/25)" becomes "Year 2"
      datasets: [{
        label: 'Average grade (%)',
        data: GRADES.years.map((y) => y.average),
        borderColor: red,
        backgroundColor: red,
        borderWidth: 3,
        pointRadius: 7
      }]
    },
    options: {
      maintainAspectRatio: false, // Lets the chart fill the box's height
      plugins: { legend: { display: false } }, // Only one line so no legend needed
      scales: {
        y: { min: 40, max: 70, ticks: { color: muted, callback: (v) => v + '%' } },
        x: { ticks: { color: ink }, grid: { display: false } }
      }
    }
  });
}


/* ---------- 4. Experience + stats counting up ---------- */

// Builds each job from EXPERIENCE in data.js:
// the heading, the office photos, the stats, my duties and the
// "moments I'm proud of" accordion (only if the job has them)
function renderExperience() {
  $('#experienceList').innerHTML = EXPERIENCE.map((job, j) => `
    <article class="job">
      <div class="job-head">
        <p class="date-label mb-0">${esc(job.dates)}, ${esc(job.location)}</p>
        <h3>${esc(job.role)}</h3>
        <p class="job-company mb-2">${esc(job.company)}</p>
        <p>${esc(job.intro)}</p>
      </div>

      ${job.photos ? `
      <div class="job-photos">
        ${job.photos.map((ph) => `
          <figure class="job-photo">
            <img src="${esc(ph.src)}" alt="${esc(ph.alt)}" loading="lazy">
            <figcaption>${esc(ph.caption)}</figcaption>
          </figure>`).join('')}
      </div>` : ''}

      <div class="stats">
        ${job.stats.map((s) => `
          <div class="stat">
            <div class="stat-value" data-count="${esc(s.value)}">${esc(s.value)}</div>
            <div class="stat-label">${esc(s.label)}</div>
          </div>`).join('')}
      </div>

      <div class="row g-4">
        <div class="${job.cases.length ? 'col-lg-6' : 'col-12'}">
          <ul class="duties">${job.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
        </div>
        ${job.cases.length ? `
        <div class="col-lg-6">
          <h4 class="sub-title">A few moments I'm proud of</h4>
          <div class="accordion case-accordion" id="cases-${j}">
            ${job.cases.map((c, i) => `
              <div class="accordion-item">
                <h4 class="accordion-header">
                  <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse"
                          data-bs-target="#case-${j}-${i}" aria-expanded="false" aria-controls="case-${j}-${i}">
                    ${esc(c.title)}
                  </button>
                </h4>
                <div id="case-${j}-${i}" class="accordion-collapse collapse" data-bs-parent="#cases-${j}">
                  <div class="accordion-body">${esc(c.text)}</div>
                </div>
              </div>`).join('')}
          </div>
        </div>` : ''}
      </div>

      ${job.tools.length ? `<ul class="tool-tags" aria-label="Tools used">${job.tools.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
    </article>`).join('');
}

// Counts the stats up from 0 the first time you scroll down to them
function startCounters() {
  // If someone has "reduce motion" on in their settings, skip the animation.
  // The real numbers are already in the HTML so nothing is lost
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // IntersectionObserver tells me when an element scrolls into view,
  // threshold 0.6 = when 60% of it is on screen
  const watcher = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const text = el.dataset.count;                    // e.g. "400+" or "~70%"
      const target = parseInt(text.replace(/\D/g, ''));  // Just the number, e.g. 400
      const before = text.match(/^\D*/)[0];             // Anything before the number, e.g. "~"
      const after = text.match(/\D*$/)[0];              // Anything after it, e.g. "+" or "%"
      let n = 0;
      // Adds a bit every 30 milliseconds until it reaches the real number
      const timer = setInterval(() => {
        n = Math.min(n + Math.ceil(target / 40), target);
        el.textContent = before + n + after;
        if (n === target) clearInterval(timer);
      }, 30);
      watcher.unobserve(el); // Stop watching so it only counts up once
    });
  }, { threshold: 0.6 });

  document.querySelectorAll('[data-count]').forEach((el) => watcher.observe(el));
}


/* ---------- 5. My latest repos from GitHub ---------- */
// This is the part that loads live data: it asks the GitHub API for my
// repositories every time the page loads, so it's always up to date.
// async/await lets me wait for GitHub to answer without freezing the page

async function loadRepos() {
  const box = $('#repoGrid');
  try {
    const res = await fetch('https://api.github.com/users/esthernduribe/repos?sort=updated&per_page=12');
    if (!res.ok) throw new Error('GitHub said ' + res.status); // e.g. 403 if too many requests

    // skip forks (copies of other people's repos) and only keep the 6 newest
    const repos = (await res.json()).filter((r) => !r.fork).slice(0, 6);

    box.innerHTML = repos.map((r) => `
      <li>
        <a class="repo-card" href="${esc(r.html_url)}" target="_blank" rel="noopener">
          <strong>${esc(r.name)}</strong>
          <span class="mono-label">${esc(r.language || 'code')}, updated ${new Date(r.pushed_at).toLocaleDateString('en-IE', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
          <p>${esc(r.description || 'No description yet.')}</p>
        </a>
      </li>`).join('');
  } catch (err) {
    // If GitHub is down or I've hit the limit, show a link instead of an empty space
    box.innerHTML = `<li><p class="mb-0">GitHub couldn't be reached just now.
      <a href="https://github.com/esthernduribe" target="_blank" rel="noopener">See my repositories on GitHub</a>.</p></li>`;
  }
}


/* ---------- 6. Light / dark mode ---------- */
// The whole site's colours are CSS variables, so switching the
// data-theme attribute on <html> changes every colour at once.
// (dark here means a deep chocolate brown, not black)

const toggle = $('#themeToggle');

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  // The button says what it will switch TO, so everyone (screen readers too) knows what it does
  toggle.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
  // localStorage remembers the choice for next time. Some browsers block it,
  // which is why it's in a try, so the switch still works for this visit
  try { localStorage.setItem('theme', theme); } catch (e) { /* Not saved, that's fine */ }
  drawGradesChart(); // Redraw the chart so its colours match the new theme
}

toggle.addEventListener('click', () => {
  setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
});


/* ---------- 7. Copy email button ---------- */

// The little message that pops up in the corner (a Bootstrap toast)
const copyToast = new bootstrap.Toast($('#copyToast'), { delay: 2500 });

// Listening on the whole page means this works for both copy buttons
// (the one in the contact section and the one in the modal)
document.addEventListener('click', async (e) => {
  const btn = e.target.closest('.copy-btn');
  if (!btn) return;
  try {
    await navigator.clipboard.writeText(btn.dataset.copy);
    $('#copyToast .toast-body').textContent = 'Email copied to your clipboard.';
  } catch (err) {
    // If the browser won't let me copy, at least show the email
    $('#copyToast .toast-body').textContent = `Couldn't copy it. My email is ${btn.dataset.copy}`;
  }
  copyToast.show();
});


/* ---------- 8. Contact form ---------- */
// Same idea as the Lab 3 form: stop the page from reloading, check the
// fields, show Bootstrap's red error messages if something's wrong,
// then show a success message and open the visitor's email app

const form = $('#contactForm');
const success = $('#formSuccess');

form.addEventListener('submit', (e) => {
  e.preventDefault();                   // Stops the form from reloading the page
  success.classList.add('d-none');      // Hide any old success message
  form.classList.add('was-validated');  // Tells Bootstrap to show the error messages

  // checkValidity() uses the rules in the HTML (required, type="email", minlength)
  if (!form.checkValidity()) {
    form.querySelector(':invalid').focus(); // Jump to the first field that needs fixing
    return;
  }

  // FormData reads every field by its name="" attribute
  const data = new FormData(form);
  const name = data.get('fullName').trim();
  // encodeURIComponent makes the text safe to put inside a link
  const subject = encodeURIComponent(`${data.get('subject')}: message from ${name}`);
  const body = encodeURIComponent(`${data.get('message').trim()}\n\n${name}\n${data.get('email')}`);

  // Say what happened and what happens next (nothing gets sent until they press send)
  success.textContent = `Thanks, ${name.split(' ')[0]}! Your email app should open with your message ready. Nothing is sent until you press send there. If it doesn't open, my email is esthernduribe@gmail.com.`;
  success.classList.remove('d-none');
  success.focus();

  // A mailto: link opens the visitor's email app with everything filled in
  window.location.href = `mailto:esthernduribe@gmail.com?subject=${subject}&body=${body}`;
});


/* ---------- Start everything ---------- */
// This file loads with "defer", so the HTML is ready by the time this runs

renderFilters();
renderProjects();
renderGrades();
renderExperience();
startCounters();
loadRepos();
setTheme(document.documentElement.dataset.theme || 'light'); // This also draws the chart

// Bootstrap tooltips don't switch on by themselves, so I turn them on here
document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((el) => new bootstrap.Tooltip(el));

// Scrollspy measured the page before my sections were filled in,
// so I tell it to measure again now that everything's there
const spy = bootstrap.ScrollSpy.getInstance(document.body);
if (spy) spy.refresh();
