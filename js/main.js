/* =========================================================
   Esther Nduribe | Portfolio scripts
   Bootstrap handles the built-in behaviour (modal, collapse,
   scrollspy, tabs). Everything below is my own JavaScript:

   1. Projects: built from data, with category filter + search
   2. Project details modal, filled in from the data
   3. Grades: accordion built from data + Chart.js trend chart
   4. Experience: built from data, with count-up stats
   5. Live GitHub repositories (GitHub API, with a fallback)
   6. Light / dark theme toggle that remembers your choice
   7. Copy email button with a toast message
   8. Contact form validation that writes the email for you
   ========================================================= */

{ // a block, so none of my variables leak into the global scope

  /* ---------- Helpers ---------- */

  // Turn text into safe HTML (stops any data being run as code)
  const esc = (value) => String(value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));

  const $ = (selector) => document.querySelector(selector);

  // Category ids in the data -> labels on the filter buttons
  const CATEGORY_LABELS = {
    all: 'All', cloud: 'Cloud', security: 'Security', networking: 'Networking',
    iot: 'IoT', data: 'Data', web: 'Web'
  };


  /* ---------- 1. Projects: render, filter and search ---------- */

  const grid = $('#projectGrid');
  const filterBox = $('#projectFilters');
  const searchBox = $('#projectSearch');
  const countText = $('#projectCount');
  const emptyBox = $('#projectEmpty');

  let activeCategory = 'all';

  // Build one filter button per category that is actually used
  function renderFilters() {
    const used = new Set(PROJECTS.flatMap((p) => p.categories));
    const ids = ['all', ...Object.keys(CATEGORY_LABELS).filter((id) => used.has(id))];

    filterBox.innerHTML = ids.map((id) => `
      <button type="button" class="filter-btn" data-category="${id}"
              aria-pressed="${id === activeCategory}">${CATEGORY_LABELS[id]}</button>
    `).join('');
  }

  // Build the card for one project
  function projectCard(p) {
    const featured = p.featured ? ' project-card--featured' : '';
    const cats = p.categories.map((c) => CATEGORY_LABELS[c]).join(' · ');
    return `
      <div class="col-md-6 col-xl-4">
        <article class="card project-card${featured}">
          <div class="project-meta mono-label">
            <span>${esc(cats)}</span><span>${esc(p.year)}</span>
          </div>
          <h3 class="card-title">${esc(p.title)}</h3>
          <p class="card-text">${esc(p.summary)}</p>
          <ul class="tag-list" aria-label="Tools used">
            ${p.stack.slice(0, 4).map((t) => `<li>${esc(t)}</li>`).join('')}
          </ul>
          <button type="button" class="link-arrow" data-project="${esc(p.id)}"
                  data-bs-toggle="modal" data-bs-target="#projectModal"
                  aria-label="View details for ${esc(p.title)}">View project</button>
        </article>
      </div>`;
  }

  // Show only the projects that match the category and the search words
  function renderProjects() {
    // Forgiving search: ignores case and extra spaces, and every word just
    // has to appear somewhere (so "python dashboard" finds the H&M project)
    const words = searchBox.value.toLowerCase().split(/\s+/).filter(Boolean);

    const matches = PROJECTS.filter((p) => {
      const inCategory = activeCategory === 'all' || p.categories.includes(activeCategory);
      const haystack = [p.title, p.summary, p.context, ...p.stack, ...p.categories].join(' ').toLowerCase();
      return inCategory && words.every((w) => haystack.includes(w));
    });

    grid.innerHTML = matches.map(projectCard).join('');
    countText.textContent = `showing ${matches.length} of ${PROJECTS.length} projects`;
    emptyBox.classList.toggle('d-none', matches.length > 0);
  }

  filterBox.addEventListener('click', (event) => {
    const button = event.target.closest('.filter-btn');
    if (!button) return;
    activeCategory = button.dataset.category;
    filterBox.querySelectorAll('.filter-btn').forEach((b) => {
      b.setAttribute('aria-pressed', String(b === button));
    });
    renderProjects();
  });

  searchBox.addEventListener('input', renderProjects);

  $('#clearFilters').addEventListener('click', () => {
    activeCategory = 'all';
    searchBox.value = '';
    renderFilters();
    renderProjects();
  });


  /* ---------- 2. Project details modal ---------- */
  // Bootstrap opens and closes the modal (data-bs-toggle on each button).
  // My code runs just before it opens and fills it with that project's details.

  $('#projectModal').addEventListener('show.bs.modal', (event) => {
    const button = event.relatedTarget;               // the "View project" button that was clicked
    const p = PROJECTS.find((item) => item.id === button.dataset.project);
    if (!p) return;

    $('#projectModalMeta').textContent = `${p.context} · ${p.year}`;
    $('#projectModalTitle').textContent = p.title;

    const links = Object.entries(p.links || {}).map(([name, url]) =>
      `<a class="btn btn-outline-brand btn-sm me-2" href="${esc(url)}" target="_blank" rel="noopener">View on ${esc(name === 'github' ? 'GitHub' : name)}</a>`
    ).join('');

    $('#projectModalBody').innerHTML = `
      <p class="lead-text mb-3">${esc(p.summary)}</p>
      ${p.role ? `<p class="role-line">My role: ${esc(p.role.replace(/^My role:\s*/i, ''))}</p>` : ''}
      <h3 class="sub-title mt-4">Highlights</h3>
      <ul>${p.highlights.map((h) => `<li class="mb-2">${esc(h)}</li>`).join('')}</ul>
      <h3 class="sub-title mt-4">Built with</h3>
      <ul class="tag-list">${p.stack.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      ${links ? `<div class="mt-3">${links}</div>` : ''}
    `;
  });


  /* ---------- 3. Grades: accordion + chart ---------- */

  function renderGrades() {
    const acc = $('#gradesAccordion');
    const years = [...GRADES.years].reverse(); // newest year first

    acc.innerHTML = years.map((y, i) => {
      const id = `grades-${i}`;
      const open = i === 0; // the award year starts open
      return `
        <div class="accordion-item">
          <h4 class="accordion-header">
            <button class="accordion-button ${open ? '' : 'collapsed'}" type="button"
                    data-bs-toggle="collapse" data-bs-target="#${id}"
                    aria-expanded="${open}" aria-controls="${id}">
              ${esc(y.year)} · average ${esc(y.average)}%
            </button>
          </h4>
          <div id="${id}" class="accordion-collapse collapse ${open ? 'show' : ''}" data-bs-parent="#gradesAccordion">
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
        </div>`;
    }).join('');

    $('#gradesNote').textContent = GRADES.note;
  }

  let gradesChart = null;

  function drawGradesChart() {
    if (typeof Chart === 'undefined') return; // chart library didn't load: the accordion still shows everything
    const css = getComputedStyle(document.documentElement);
    const ink = css.getPropertyValue('--ink').trim();
    const red = css.getPropertyValue('--red').trim();
    const muted = css.getPropertyValue('--muted').trim();

    if (gradesChart) gradesChart.destroy(); // redraw with the new colours after a theme change

    gradesChart = new Chart($('#gradesChart'), {
      type: 'line',
      data: {
        labels: GRADES.years.map((y) => y.year.replace(/\s*\(.*\)/, '')),
        datasets: [{
          label: 'Average grade (%)',
          data: GRADES.years.map((y) => y.average),
          borderColor: red,
          backgroundColor: red,
          borderWidth: 3,
          pointRadius: 7,
          pointHoverRadius: 9,
          tension: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? false : { duration: 900 },
        plugins: {
          legend: { display: false },
          tooltip: { callbacks: { label: (ctx) => ` ${ctx.parsed.y}% average` } }
        },
        scales: {
          y: { min: 40, max: 70, ticks: { color: muted, callback: (v) => `${v}%` }, grid: { color: 'rgba(128,128,128,.2)' } },
          x: { ticks: { color: ink, font: { weight: 'bold' } }, grid: { display: false } }
        }
      }
    });
  }


  /* ---------- 4. Experience + count-up stats ---------- */

  function renderExperience() {
    $('#experienceList').innerHTML = EXPERIENCE.map((job, j) => `
      <article class="job">
        <div class="job-head">
          <p class="mono-label mb-0">${esc(job.dates)} · ${esc(job.location)}</p>
          <h3>${esc(job.role)}</h3>
          <p class="job-company mb-2">${esc(job.company)}</p>
          <p>${esc(job.intro)}</p>
        </div>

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
            <p class="mono-label">moments i'm proud of</p>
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
      </article>
    `).join('');
  }

  // Count each stat up from 0 the first time it scrolls into view
  function startCounters() {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const counters = document.querySelectorAll('[data-count]');
    if (reduce || !('IntersectionObserver' in window)) return; // numbers are already in the HTML

    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const text = el.dataset.count;              // e.g. "400+", "~70%"
        const target = parseInt(text.replace(/\D/g, ''), 10);
        const before = text.match(/^\D*/)[0];       // "~"
        const after = text.match(/\D*$/)[0];        // "+", "%"
        const start = performance.now();
        const step = (now) => {
          const progress = Math.min((now - start) / 1200, 1);
          el.textContent = before + Math.round(target * progress) + after;
          if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        counterObserver.unobserve(el);              // only once
      });
    }, { threshold: 0.6 });

    counters.forEach((el) => counterObserver.observe(el));
  }


  /* ---------- 5. Live GitHub repositories ---------- */

  async function loadRepos() {
    const box = $('#repoGrid');
    const fallback = `
      <div class="col-12">
        <p class="mb-0">GitHub couldn't be reached just now.
        <a href="https://github.com/esthernduribe" target="_blank" rel="noopener">See my repositories on GitHub</a>.</p>
      </div>`;

    try {
      // Reuse a copy from this visit so the API isn't called on every refresh
      let repos = JSON.parse(sessionStorage.getItem('repos') || 'null');
      if (!repos) {
        const res = await fetch('https://api.github.com/users/esthernduribe/repos?sort=updated&per_page=12');
        if (!res.ok) throw new Error(`GitHub API ${res.status}`);
        repos = await res.json();
        sessionStorage.setItem('repos', JSON.stringify(repos));
      }

      const latest = repos.filter((r) => !r.fork).slice(0, 6);
      if (!latest.length) { box.innerHTML = fallback; return; }

      box.innerHTML = latest.map((r) => `
        <div class="col-sm-6 col-lg-4">
          <a class="repo-card" href="${esc(r.html_url)}" target="_blank" rel="noopener">
            <strong>${esc(r.name)}</strong>
            <p>${esc(r.description || 'No description yet.')}</p>
            <span class="mono-label">${esc(r.language || 'code')} · updated ${new Date(r.pushed_at).toLocaleDateString('en-IE', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
          </a>
        </div>`).join('');
    } catch (err) {
      console.warn('Could not load GitHub repos:', err);
      box.innerHTML = fallback;
    }
  }


  /* ---------- 6. Light / dark theme ---------- */

  const toggle = $('#themeToggle');

  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const dark = theme === 'dark';
    toggle.setAttribute('aria-pressed', String(dark));
    toggle.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    try { localStorage.setItem('theme', theme); } catch (e) { /* storage blocked: still works for this visit */ }
    drawGradesChart(); // the chart's colours follow the theme
  }

  toggle.addEventListener('click', () => {
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  });


  /* ---------- 7. Copy email + toast ---------- */

  const copyToast = new bootstrap.Toast($('#copyToast'), { delay: 2500 });

  document.addEventListener('click', async (event) => {
    const button = event.target.closest('.copy-btn');
    if (!button) return;
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      $('#copyToast .toast-body').textContent = 'Email copied to your clipboard.';
    } catch (err) {
      $('#copyToast .toast-body').textContent = `Couldn't copy. My email is ${button.dataset.copy}`;
    }
    copyToast.show();
  });


  /* ---------- 8. Contact form ---------- */
  // Same approach as the Lab 3 form: stop the normal submit, check the fields
  // with checkValidity(), show Bootstrap's error styles, then confirm success.

  const form = $('#contactForm');
  const success = $('#formSuccess');

  form.addEventListener('submit', (event) => {
    event.preventDefault();                 // stay on the page
    success.classList.add('d-none');
    form.classList.add('was-validated');    // shows the error text under each invalid field

    if (!form.checkValidity()) {
      form.querySelector(':invalid').focus(); // take the user to the first problem
      return;
    }

    const values = new FormData(form);
    const name = String(values.get('fullName')).trim();
    const firstName = name.split(/\s+/)[0];
    const subject = encodeURIComponent(`${values.get('subject')}: message from ${name}`);
    const body = encodeURIComponent(`${String(values.get('message')).trim()}\n\n${name}\n${values.get('email')}`);

    // Success state: say what happened and what happens next
    success.textContent = `Thanks, ${firstName}! Your email app should open with your message ready. Nothing is sent until you press send there. If it doesn't open, email me at esthernduribe@gmail.com.`;
    success.classList.remove('d-none');
    success.focus();

    window.location.href = `mailto:esthernduribe@gmail.com?subject=${subject}&body=${body}`;
  });


  /* ---------- Start everything ---------- */

  renderFilters();
  renderProjects();
  renderGrades();
  drawGradesChart();
  renderExperience();
  startCounters();
  loadRepos();
  setTheme(document.documentElement.dataset.theme || 'light');

  // Turn on Bootstrap tooltips
  document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((el) => new bootstrap.Tooltip(el));

  // Scrollspy needs to measure again once the sections are filled in
  const spy = bootstrap.ScrollSpy.getInstance(document.body);
  if (spy) spy.refresh();
}
