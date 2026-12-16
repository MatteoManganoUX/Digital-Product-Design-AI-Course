/* ═══════════════════════════════════════════════════════════
   WIKI APP — sidebar injection + navigation state
   Lesson list from knowledge-base/plan.md.
═══════════════════════════════════════════════════════════ */

const LESSONS = [
  { num: '01', title: 'Introduction' },
  { num: '02', title: 'Ingestion' },
  { num: '03', title: 'Research Lab' },
  { num: '04', title: 'Synthesis' },
  { num: '05', title: 'Ideation Lab' },
  { num: '06', title: 'Specification' },
  { num: '07', title: 'Scaffolding' },
  { num: '08', title: 'Direction' },
  { num: '09', title: 'Implementation' },
  { num: '10', title: 'Refinement' },
  { num: '11', title: 'Refinement Lab' },
  { num: '12', title: 'User test and Handoff' },
  { num: '13', title: 'Release and Final Presentation' },
];

/* Render the sidebar into <body> on every page */
(function injectSidebar() {
  const page = location.pathname.split('/').pop() || 'index.html';

  const lessonItems = LESSONS.map(l => {
    const active = page === `lesson-${l.num}.html` ? ' active' : '';
    return `<a class="nav-item${active}" href="lesson-${l.num}.html">
      <span class="n">${l.num}</span><span class="t">${l.title}</span>
    </a>`;
  }).join('');

  const courseLinks = [
    ['Briefs', 'briefs.html'],
    ['Course info', 'info.html'],
  ].map(([label, href]) => {
    const active = page === href ? ' active' : '';
    return `<a class="nav-item${active}" href="${href}"><span class="t">${label}</span></a>`;
  }).join('');

  const homeActive = page === 'index.html' || page === '' ? ' active' : '';

  const aside = document.createElement('aside');
  aside.className = 'sidebar';
  aside.innerHTML = `
    <div class="brand">
      <span class="course">Digital Product Design<br>in the AI Era</span>
    </div>
    <a class="nav-item${homeActive}" href="index.html"><span class="t">Homepage</span></a>
    <div class="nav-section">Lessons</div>
    ${lessonItems}
    <div class="nav-section">Course</div>
    ${courseLinks}
  `;
  document.body.prepend(aside);
})();
