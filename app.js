// Collapsible Navbar
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const navIcon = document.getElementById('navIcon');

function setMenuOpen(open) {
  if (!navLinks || !navToggle || !navIcon) return;
  navLinks.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navIcon.textContent = open ? '×' : '☰';
}

if (navToggle) {
  navToggle.addEventListener('click', () => setMenuOpen(!navLinks.classList.contains('open')));
}
document.addEventListener('click', (e) => {
  if (navbar && navLinks && !navbar.contains(e.target) && navLinks.classList.contains('open')) {
    setMenuOpen(false);
  }
});

// Reading progress bar
const progressBar = document.getElementById('progressBar');
if (progressBar) {
  window.addEventListener('scroll', () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const pct = h > 0 ? (window.scrollY / h) * 100 : 0;
    progressBar.style.width = Math.min(100, Math.max(0, pct)) + '%';
  }, { passive: true });
}

// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
function openLightbox(src) {
  if (!lightbox || !lightboxImg) return;
  lightboxImg.src = src;
  lightbox.classList.add('open');
}
function closeLightbox() {
  if (lightbox) lightbox.classList.remove('open');
}

// Reflections filter
const chips = document.querySelectorAll('.chip');
const topicCards = document.querySelectorAll('#reflection .card');
if (chips.length) {
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const f = chip.dataset.filter;
      topicCards.forEach(c => c.classList.toggle('dimmed', f !== 'all' && c.dataset.topic !== f));
    });
  });
}

// Models tabs
const tabData = {
  tyler: {
    title: 'Tyler Model (Ralph Tyler, 1949) — Objectives / Rationale',
    text: 'A top-down, logical framework anchored around four fundamental questions: defining educational purposes, selecting learning experiences, organising those experiences, and evaluating whether the purposes were attained.',
    bullets: ['Clarifies aims before selecting classroom content or activities.', 'Ensures evaluation directly measures stated learning objectives.']
  },
  taba: {
    title: 'Taba Model (Hilda Taba, 1962) — Grassroots Model',
    text: 'An inductive, teacher-driven approach that begins in the classroom—diagnosing learner needs first and building up from specific teaching-learning units to a broader curriculum.',
    bullets: ['Empowers teachers as active curriculum developers.', 'Prioritises learners’ actual needs and classroom realities.']
  },
  ubd: {
    title: 'Understanding by Design (UbD) — Backward Design',
    text: 'Starts from the end goal in three stages: identifying desired results, determining acceptable assessment evidence, and finally planning aligned learning experiences.',
    bullets: ['Focuses on enduring understandings and transfer of knowledge.', 'Prevents activity-first planning detached from outcomes.']
  },
  obe: {
    title: 'Outcome-Based Education (OBE)',
    text: 'Focuses strictly on clearly defined learning outcomes that learners must be able to demonstrate by the end of a course or programme, aligning teaching and assessment backward from those outcomes.',
    bullets: ['Emphasises measurable competencies and student demonstration.', 'Encourages continuous quality improvement through alignment.']
  }
};
const panel = document.getElementById('tabPanel');
if (panel) {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const item = tabData[btn.dataset.tab];
      panel.innerHTML = '<h3>' + item.title + '</h3><p>' + item.text + '</p><ul>' + item.bullets.map(x => '<li>' + x + '</li>').join('') + '</ul>';
    });
  });
}

// Quiz Game
const metaEl = document.getElementById('quiz-meta');
if (metaEl) {
  const quizData = [
    { q: "How is the KLSR (1960s–1982) in Malaysia best described?", opts: ["Fully digital and student-led", "Content- and exam-oriented, focused on basic literacy", "Project-based with no exams"], ans: 1, note: "KLSR was teacher-centred, exam-oriented, and focused on content mastery and basic education." },
    { q: "What shift is represented in Malaysia's evolution from KLSR to KSSM?", opts: ["Moving toward holistic, standards-based, 21st-century readiness", "Removing all subjects except reading", "Focusing only on memorisation"], ans: 0, note: "Malaysia's curriculum evolved from basic literacy toward holistic, 21st-century learning." },
    { q: "Which curriculum orientation focuses on sequence and progression from simple to complex?", opts: ["Value-oriented", "Structure-oriented", "Exam-oriented"], ans: 1, note: "Structure-oriented design emphasises organisation, sequence, and alignment of learning." },
    { q: "What is the main focus of a value-oriented curriculum design?", opts: ["Moral, ethical, cultural, and national values", "Only hardware specifications", "Speed of note-taking"], ans: 0, note: "Value-oriented design develops character, attitudes, worldview, and holistic growth." },
    { q: "What is the core difference between curriculum theory and a curriculum model?", opts: ["They are identical with no difference", "Theory provides guiding principles; a model organises them into a framework", "A model replaces teaching completely"], ans: 1, note: "Theory asks what/why/how to teach, while a model guides logical design decisions." },
    { q: "Which curriculum model is known as the 'Grassroots Model'?", opts: ["Taba Model (1962)", "Tyler Model (1949)", "Waterfall Model"], ans: 0, note: "Hilda Taba's model starts from classroom realities and teachers' input." },
    { q: "Which framework uses backward design starting with Desired Results?", opts: ["Understanding by Design (UbD)", "Random Activity Planning", "Textbook-Only Approach"], ans: 0, note: "UbD defines desired results and assessment evidence before planning learning activities." },
    { q: "What is the defining feature of Outcome-Based Education (OBE)?", opts: ["Ignoring assessment criteria", "Aligning teaching and assessment to clearly defined learner outcomes", "Teaching solely from slides"], ans: 1, note: "OBE focuses on what learners can demonstrably do by the end of a course." },
    { q: "How does 'digital curriculum' differ from 'digital learning'?", opts: ["Digital curriculum is the intentional design, organisation, and delivery of digital content", "They mean playing online games only", "Digital learning does not involve technology"], ans: 0, note: "Digital curriculum refers to intentional design and organisation, while digital learning refers to the learning experiences." },
    { q: "Which three elements must stay aligned in a digital learning curriculum and environment?", opts: ["Speed, colour, and font size", "Technology, pedagogy, and content", "Hardware price, screen size, and Wi-Fi logo"], ans: 1, note: "Effective digital curriculum keeps technology, pedagogy, and content aligned." }
  ];

  let idx = 0, score = 0;
  const qEl = document.getElementById('quiz-question');
  const oEl = document.getElementById('quiz-options');
  const fEl = document.getElementById('quiz-feedback');
  const nBtn = document.getElementById('quiz-next');

  function loadQ() {
    const item = quizData[idx];
    metaEl.textContent = `QUESTION ${idx + 1} OF ${quizData.length} • SCORE: ${score}`;
    qEl.textContent = item.q;
    oEl.innerHTML = '';
    fEl.textContent = '';
    nBtn.style.display = 'none';
    item.opts.forEach((opt, i) => {
      const b = document.createElement('button');
      b.className = 'quiz-opt';
      b.textContent = opt;
      b.onclick = () => {
        document.querySelectorAll('.quiz-opt').forEach(x => x.disabled = true);
        if (i === item.ans) { b.classList.add('correct'); score++; fEl.textContent = '✅ Correct — ' + item.note; }
        else { b.classList.add('wrong'); oEl.children[item.ans].classList.add('correct'); fEl.textContent = '❌ Not quite — ' + item.note; }
        metaEl.textContent = `QUESTION ${idx + 1} OF ${quizData.length} • SCORE: ${score}`;
        nBtn.style.display = 'inline-block';
      };
      oEl.appendChild(b);
    });
  }

  function resetQuiz() { idx = 0; score = 0; nBtn.textContent = 'Next Question →'; nBtn.onclick = handleNext; loadQ(); }
  function handleNext() {
    idx++;
    if (idx < quizData.length) loadQ();
    else {
      metaEl.textContent = 'COMPLETED • CURRICULUM DESIGN SUMMARY';
      qEl.textContent = `Final score: ${score} / ${quizData.length}`;
      oEl.innerHTML = '';
      fEl.textContent = score >= 7 ? 'Strong grasp of all four curriculum design pillars.' : 'Review the 4 Reflections and Models pages to reinforce key ideas.';
      nBtn.textContent = 'Play Again ↻';
      nBtn.onclick = resetQuiz;
    }
  }
  nBtn.onclick = handleNext;
  loadQ();
}
