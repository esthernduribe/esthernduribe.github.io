/*
  main.js - my own JavaScript for the portfolio.
  Bootstrap handles the contact modal, the toast, the mobile menu and scrollspy.
  This file adds:
    1. Projects, grouped by year, with a year filter
    2. Module grades
    3. Experience
    4. Latest GitHub repos
    5. Copy email button
    6. Contact form
  The content comes from data.js, which loads first.
*/

/* ---------- 1. Projects ---------- */

const list = document.querySelector('#projectList');
const filterBox = document.querySelector('#projectFilters');
// Order the years appear on the page, newest first
const GROUPS = ['Year 4', 'Year 3', 'Year 2', 'Personal'];
let activeYear = 'Personal';   // opens on my own project, the other years are a click away

// Personal first, then oldest to newest, with All at the end.
// Only years that have a project get a button, so no button ever shows zero
function renderFilters() {
  const used = ['Personal', 'Year 2', 'Year 3', 'Year 4'].filter((y) => PROJECTS.some((p) => p.level === y));

  filterBox.innerHTML = used.concat('All').map((y) =>
    `<button type="button" class="filter-btn" data-year="${y}" aria-pressed="${y === activeYear}">${y}</button>`
  ).join('');
}

// Same layout as a job in the experience section
function projectEntry(p) {
  const shots = (p.images || []).map((im) => `<img src="${im.src}" alt="${im.alt}" loading="lazy">`).join('');
  const github = p.links && p.links.github;

  return `
    <article class="job">
      <h4 class="project-title">${p.title}</h4>
      <p class="job-company">${p.context}, ${p.year}</p>
      <p>${p.summary}</p>
      ${p.role ? `<p>My role: ${p.role}</p>` : ''}
      ${shots ? `<div class="project-shots">${shots}</div>` : ''}
      <ul class="duties">${p.highlights.map((h) => `<li>${h}</li>`).join('')}</ul>
      <p class="mb-0">Tools: ${p.stack.join(', ')}</p>
      ${github ? `<p class="mt-2 mb-0"><a href="${github}" target="_blank" rel="noopener">View on GitHub</a></p>` : ''}
    </article>`;
}

function renderProjects() {
  const matches = PROJECTS.filter((p) => activeYear === 'All' || p.level === activeYear);

  // Years with nothing in them (after filtering) are left out
  list.innerHTML = GROUPS.map((group) => {
    const items = matches.filter((p) => p.level === group);
    if (!items.length) return '';
    return `<div class="project-group"><h3 class="group-title">${group}</h3>${items.map(projectEntry).join('')}</div>`;
  }).join('');

  document.querySelector('#projectCount').textContent = matches.length < PROJECTS.length
    ? `Showing ${matches.length} of ${PROJECTS.length} projects` : '';
}

filterBox.addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;
  activeYear = btn.dataset.year;
  filterBox.querySelectorAll('.filter-btn').forEach((b) => b.setAttribute('aria-pressed', b === btn));
  renderProjects();
});


/* ---------- 2. Grades ---------- */

// One card per year, newest first, with each module on its own line and the grade beside it
function renderGrades() {
  const years = GRADES.years.slice().reverse();

  document.querySelector('#gradesList').innerHTML = years.map((y) => `
    <div class="col-md-6">
      <div class="card grade-card">
        <h4 class="grades-year">${y.year}</h4>
        <table class="table table-sm table-borderless grade-table mb-0">
          <caption class="visually-hidden">${y.year} module grades</caption>
          <thead class="visually-hidden"><tr><th scope="col">Module</th><th scope="col">Grade</th></tr></thead>
          <tbody>
            ${y.modules.map((m) => `<tr><td>${m.name}</td><td>${m.grade}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>`).join('');
}


/* ---------- 3. Experience ---------- */

function renderExperience() {
  document.querySelector('#experienceList').innerHTML = EXPERIENCE.map((job) => `
    <article class="job">
      <h3>${job.role}</h3>
      <p class="job-company">${job.company}, ${job.location}, ${job.dates}</p>
      <p>${job.intro}</p>

      ${job.photos ? `
      <div class="job-photos">
        ${job.photos.map((ph) => `<img src="${ph.src}" alt="${ph.alt}" loading="lazy">`).join('')}
      </div>` : ''}

      <ul class="duties">${job.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>

      ${job.cases.length ? `
      <h4 class="sub-title mt-4">Examples from the job</h4>
      <div class="row g-3">
        ${job.cases.map((c) => `
          <div class="col-md-6">
            <div class="card case-card">
              <h5>${c.title}</h5>
              <p class="mb-0">${c.text}</p>
            </div>
          </div>`).join('')}
      </div>` : ''}
    </article>`).join('');
}


/* ---------- 4. GitHub repos ---------- */
// Live data from the GitHub API on every page load

async function loadRepos() {
  const box = document.querySelector('#repoGrid');
  try {
    const res = await fetch('https://api.github.com/users/esthernduribe/repos?sort=updated&per_page=12');
    if (!res.ok) throw new Error('GitHub said ' + res.status); // 403 when the rate limit is hit

    // Skip forks, keep the 6 most recent
    const repos = (await res.json()).filter((r) => !r.fork).slice(0, 6);

    box.innerHTML = repos.map((r) => `
      <div class="col-md-6 col-lg-4">
        <a class="card repo-card" href="${r.html_url}" target="_blank" rel="noopener">
          <strong>${r.name}</strong>
          <span class="repo-meta">${r.language || 'Code'}, updated ${new Date(r.pushed_at).toLocaleDateString('en-IE', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
          <p>${r.description || 'No description yet.'}</p>
        </a>
      </div>`).join('');
  } catch (err) {
    box.innerHTML = `<p class="mb-0"><a href="https://github.com/esthernduribe" target="_blank" rel="noopener">See my repositories on GitHub</a></p>`;
  }
}


/* ---------- 5. Copy email ---------- */

const copyToast = new bootstrap.Toast(document.querySelector('#copyToast'), { delay: 2500 });

// One listener on the document covers both copy buttons (contact section and contact modal)
document.addEventListener('click', async (e) => {
  const btn = e.target.closest('.copy-btn');
  if (!btn) return;
  try {
    await navigator.clipboard.writeText(btn.dataset.copy);
    document.querySelector('#copyToast .toast-body').textContent = 'Email copied to your clipboard.';
  } catch (err) {
    document.querySelector('#copyToast .toast-body').textContent = `Couldn't copy it. My email is ${btn.dataset.copy}`;
  }
  copyToast.show();
});


/* ---------- 6. Contact form ---------- */
// Based on the Lab 3 form. There's no server, so on success it opens
// the visitor's email app with the message filled in

const form = document.querySelector('#contactForm');
const success = document.querySelector('#formSuccess');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  success.classList.add('d-none');
  form.classList.add('was-validated');

  if (!form.checkValidity()) {
    form.querySelector(':invalid').focus();
    return;
  }

  const data = new FormData(form);
  const name = data.get('fullName').trim();
  const subject = encodeURIComponent(`${data.get('subject')}: message from ${name}`);
  const body = encodeURIComponent(`${data.get('message').trim()}\n\n${name}\n${data.get('email')}`);

  success.textContent = `Thanks, ${name.split(' ')[0]}! Your email app should open now. If it doesn't, you can email me at esthernduribe@gmail.com.`;
  success.classList.remove('d-none');
  success.focus();

  window.location.href = `mailto:esthernduribe@gmail.com?subject=${subject}&body=${body}`;
});


/* ---------- Start ---------- */

renderFilters();
renderProjects();
renderGrades();
renderExperience();
loadRepos();
