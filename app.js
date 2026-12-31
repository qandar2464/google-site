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
    title: 'The Objectives / Rationale Tyler Model (Ralph Tyler, 1949)',
    text: 'The Objectives / Rationale Tyler Model (Ralph Tyler, 1949) is designed to ask students to formulate learning goals and to determine their rationale. A bottom-up, logical approach based on four basic questions: What is the purpose of learning to do something? What learning experiences can be used to achieve these purposes? How can these learning experiences be organised? And, is it successful in achieving the purposes?',
    bullets: [
      'Defines goals prior to choosing classroom activities or materials.',
      'Facilitates the assessment to be directly aligned to learning outcomes.'
    ]
  },
  taba: {
    title: 'Taba Model (Hilda Taba, 1962) – Grassroots Model',
    text: 'An approach that starts in classroom; it is teacher-driven and follows an inductive process; is learning needs-based, i.e. diagnosis of learner needs first; gradually leads to a wider curriculum by starting with teaching learning units.',
    bullets: [
      'Involves teachers as active curriculum developers.',
      'Focuses on what students need and at school.'
    ]
  },
  ubd: {
    title: 'Understanding by Design (UbD) — Backward Design',
    text: 'Develops from the end goal in three steps: Desired outcomes, assessment evidence that is acceptable, and then learning experiences planned to meet the assessment evidence.',
    bullets: [
      'Emphasizes long-term knowledge and understanding.',
      'Avoids planning for activity without considering outcomes.'
    ]
  },
  obe: {
    title: 'Outcome-Based Education (OBE)',
    text: 'Teaches and assesses backward from clearly-stated learning outcomes that must be met by students in the end of a course or programme.',
    bullets: [
      'Focuses on skills that can be measured and student performance.',
      'Promotes ongoing improvements through alignment.'
    ]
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
    { q: "How is the transition from KLSR (1960s–1982) to KSSM described?", opts: ["A gradual movement to a holistic, 21st century readiness", "Removing all subjects except reading", "Focusing only on memorisation"], ans: 0, note: "The transition from KLSR (1960s–1982) to the current KSSM is a gradual movement to a holistic, 21st century readiness." },
    { q: "What is the takeaway for today's curriculum approach?", opts: ["Balance between content mastery and critical thinking and character-building", "Exam scores only", "No lesson planning"], ans: 0, note: "Takeaway: Today's curriculum approach is to find a balance between content mastery and critical thinking and character-building." },
    { q: "Which four orientations are used in curriculum design?", opts: ["Structure, content, value, and process", "Slides, fonts, audio, and video", "Tests, grades, marks, and ranks"], ans: 0, note: "Good designers use all four orientations: the orientation of structure, content, value, and process." },
    { q: "What is the key insight on the four orientations?", opts: ["All four orientations are necessary but not enough – use them all at the right time and in the right amount", "Pick only one and ignore the rest", "Only use process"], ans: 0, note: "All four orientations are necessary but not enough – use them all at the right time and in the right amount." },
    { q: "In the context of curriculum, what does curriculum theory explain?", opts: ["What, why, and how to teach", "Only classroom seating", "School bus routes"], ans: 0, note: "Curriculum theory explains what, why, and how to teach." },
    { q: "Which model is the Grassroots Model?", opts: ["Taba Model (Hilda Taba, 1962)", "Tyler Model (1949)", "None"], ans: 0, note: "Taba Model (Hilda Taba, 1962) – Grassroots Model starts in the classroom." },
    { q: "How does Understanding by Design (UbD) develop?", opts: ["From the end goal in three steps: desired outcomes, assessment evidence, and learning experiences", "Randomly picking slides", "Ignoring outcomes"], ans: 0, note: "UbD develops from the end goal in three steps." },
    { q: "What does Outcome-Based Education (OBE) focus on?", opts: ["Skills that can be measured and student performance", "Textbook page counts", "Attendance only"], ans: 0, note: "OBE focuses on skills that can be measured and student performance." },
    { q: "What is digital curriculum?", opts: ["Intentional design, organization and delivery of learning content in digital formats", "Printing PDFs only", "Turning off Wi-Fi"], ans: 0, note: "Digital curriculum refers to the intentional design, organization and delivery of learning content in digital formats." },
    { q: "What needs to be aligned for meaningful digital learning?", opts: ["Technology, pedagogy, and content", "Screen brightness only", "Laptop stickers"], ans: 0, note: "Technology, pedagogy, and content need to be aligned to be of value to meaningful digital learning." }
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
