/* ============================================
   Chronicle's Phone – script.js (shared)
   ============================================ */

/* ── EmailJS Init ── */
// To activate email sending:
// 1. Go to https://www.emailjs.com and create a free account
// 2. Create a Service (Gmail) and note your SERVICE_ID
// 3. Create an Email Template and note your TEMPLATE_ID
// 4. Copy your PUBLIC_KEY from Account > API Keys
// 5. Replace the values below:
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';   // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';  // e.g. 'template_xyz456'
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';   // e.g. 'abcDEF123xyz'

(function() {
  if (typeof emailjs !== 'undefined') {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }
})();

/* ── Custom Cursor ── */
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursorRing');
if (cursor && ring) {
  document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top  = e.clientY + 'px';
    setTimeout(() => { ring.style.left = e.clientX + 'px'; ring.style.top = e.clientY + 'px'; }, 60);
  });
  document.querySelectorAll('a,button,.service-card,.gitem,.tcard,.asc-card,.svc-gal-img').forEach(el => {
    el.addEventListener('mouseenter', () => { cursor.style.width='20px'; cursor.style.height='20px'; ring.style.width='52px'; ring.style.height='52px'; });
    el.addEventListener('mouseleave', () => { cursor.style.width='12px'; cursor.style.height='12px'; ring.style.width='36px'; ring.style.height='36px'; });
  });
}

/* ── Dark Mode Toggle ── */
const darkToggle = document.getElementById('darkToggle');
const savedMode  = localStorage.getItem('chronicleMode');
if (savedMode === 'light') { document.body.classList.add('light-mode'); if (darkToggle) darkToggle.textContent = '☀️'; }
if (darkToggle) {
  darkToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');
    darkToggle.textContent = isLight ? '☀️' : '🌙';
    localStorage.setItem('chronicleMode', isLight ? 'light' : 'dark');
  });
}

/* ── Mobile Menu ── */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileClose= document.getElementById('mobileClose');
if (hamburger) hamburger.addEventListener('click', () => mobileMenu.classList.add('open'));
if (mobileClose) mobileClose.addEventListener('click', () => mobileMenu.classList.remove('open'));
document.querySelectorAll('.mob-link').forEach(l => l.addEventListener('click', () => { if(mobileMenu) mobileMenu.classList.remove('open'); }));

/* ── Particles ── */
(function() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];
  function resize() { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; }
  resize(); window.addEventListener('resize', resize);
  for (let i = 0; i < 50; i++) {
    particles.push({ x: Math.random()*2000, y: Math.random()*900, r: Math.random()*2+.5, vx:(Math.random()-.5)*.3, vy:(Math.random()-.5)*.3, a:Math.random()*.4+.1 });
  }
  function draw() {
    ctx.clearRect(0,0,W,H);
    particles.forEach(p => {
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle=`rgba(255,77,28,${p.a})`; ctx.fill();
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0)p.x=W; if(p.x>W)p.x=0; if(p.y<0)p.y=H; if(p.y>H)p.y=0;
    });
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ── Typing Effect ── */
const typingPhrases = [
  "Your trusted phone repair experts in Dodowa.",
  "Screens fixed. Batteries replaced. Smiles restored.",
  "Fast, affordable & reliable repairs.",
  "We fix what others can't.",
  "Your device is in safe hands.",
  "Swap. Repair. Upgrade — all in one place!"
];
let phraseIdx=0,charIdx=0,isDeleting=false;
const typingEl = document.getElementById('typingText');
function type() {
  if(!typingEl)return;
  const phrase=typingPhrases[phraseIdx];
  typingEl.textContent = isDeleting ? phrase.slice(0,--charIdx) : phrase.slice(0,++charIdx);
  let delay = isDeleting ? 40 : 80;
  if(!isDeleting && charIdx===phrase.length){delay=2000;isDeleting=true;}
  else if(isDeleting && charIdx===0){isDeleting=false;phraseIdx=(phraseIdx+1)%typingPhrases.length;delay=300;}
  setTimeout(type,delay);
}
type();

/* ── Scroll Reveal ── */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if(e.isIntersecting){e.target.classList.add('visible');revealObs.unobserve(e.target);} });
},{threshold:0.08});
document.querySelectorAll('.reveal').forEach((el,i) => {
  el.style.transitionDelay = (i%5)*0.07+'s';
  revealObs.observe(el);
});

/* ── Active Nav ── */
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current='';
  sections.forEach(s => { if(window.scrollY >= s.offsetTop-140) current=s.id; });
  navLinks.forEach(l => l.style.color = l.getAttribute('href')==='#'+current ? 'var(--accent)' : '');
});

/* ── Navbar shrink ── */
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if(!nav)return;
  if(window.scrollY>80){nav.style.padding='.7rem 4rem';} else {nav.style.padding='1.1rem 4rem';}
});

/* ── Gallery Filter ── */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    document.querySelectorAll('.gitem').forEach(item => {
      const show = f==='all' || item.dataset.cat===f;
      item.style.display = show ? 'block' : 'none';
      if(show){ item.style.animation='none'; item.offsetHeight; item.style.animation='fadeUp .4s ease forwards'; }
    });
  });
});

/* ── Testimonial Slider ── */
const sliderEl = document.getElementById('tSlider');
const tcards   = document.querySelectorAll('.tcard');
const dotsC    = document.getElementById('tDots');
let tIdx = 0;
const visCount = () => window.innerWidth < 600 ? 1 : window.innerWidth < 1024 ? 2 : 3;

if(dotsC && tcards.length) {
  tcards.forEach((_,i) => {
    const dot = document.createElement('button');
    dot.className = 'tdot'+(i===0?' active':'');
    dot.addEventListener('click', ()=>goTo(i));
    dotsC.appendChild(dot);
  });
}

function goTo(n) {
  if(!sliderEl||!tcards.length)return;
  const maxIdx = Math.max(0, tcards.length - visCount());
  tIdx = Math.max(0, Math.min(n, maxIdx));
  const cardW = (tcards[0].offsetWidth || 320) + 24;
  sliderEl.style.transform = `translateX(-${tIdx*cardW}px)`;
  document.querySelectorAll('.tdot').forEach((d,i)=>d.classList.toggle('active',i===tIdx));
}
const tPrev = document.getElementById('tPrev');
const tNext = document.getElementById('tNext');
if(tPrev) tPrev.addEventListener('click', ()=>goTo(tIdx-1));
if(tNext) tNext.addEventListener('click', ()=>goTo(tIdx+1));
window.addEventListener('resize', ()=>goTo(tIdx));
setInterval(()=>{ if(tcards.length) goTo(tIdx+1 <= tcards.length-visCount() ? tIdx+1 : 0); }, 4500);

/* ── Form Submit with EmailJS ── */
async function handleSubmit(e) {
  e.preventDefault();
  const btn   = document.getElementById('submitBtn');
  const toast = document.getElementById('toast');
  if(!btn||!toast)return;

  btn.disabled = true;
  btn.textContent = 'Sending...';

  const form = e.target;
  const templateParams = {
    first_name : form.first_name?.value || '',
    last_name  : form.last_name?.value  || '',
    phone      : form.phone?.value      || '',
    device     : form.device?.value     || '',
    service    : form.service?.value    || '',
    message    : form.message?.value    || '',
    to_email   : 'chronicledaniel10@gmail.com'
  };

  try {
    if (typeof emailjs !== 'undefined' && EMAILJS_SERVICE_ID !== 'YOUR_SERVICE_ID') {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams);
      toast.textContent = '✅ Booking sent to email! We\'ll contact you on WhatsApp shortly.';
    } else {
      // EmailJS not configured yet – simulate success and show setup note
      toast.textContent = '✅ Booking received! (Set up EmailJS in script.js to receive emails)';
    }
    toast.classList.add('show');
    form.reset();
  } catch(err) {
    toast.textContent = '❌ Failed to send. Please WhatsApp us directly at 0594598584.';
    toast.classList.add('show');
  }

  btn.disabled = false;
  btn.textContent = 'Submit Booking Request →';
  setTimeout(()=>toast.classList.remove('show'), 6000);
}

/* ── QUIZ POPUP ── */
const quizQuestions = [
  {
    q: "What's the main problem with your phone?",
    opts: ["Cracked / broken screen", "Battery dies too fast", "Dropped in water", "Won't charge", "Camera issues", "Want to upgrade"]
  },
  {
    q: "How long have you had this problem?",
    opts: ["Just happened today", "A few days ago", "Over a week", "More than a month"]
  },
  {
    q: "Which brand is your phone?",
    opts: ["iPhone (Apple)", "Samsung", "Tecno / Infinix / Itel", "Huawei / Other"]
  }
];

const serviceMap = {
  "Cracked / broken screen"  : { name:"Screen Repair",      page:"screen-repair.html",    icon:"📱", price:"From GH₵ 80" },
  "Battery dies too fast"    : { name:"Battery Replacement", page:"battery.html",           icon:"🔋", price:"From GH₵ 50" },
  "Dropped in water"         : { name:"Water Damage Repair", page:"water-damage.html",      icon:"💧", price:"From GH₵ 120" },
  "Won't charge"             : { name:"Charging Port Fix",   page:"charging-port.html",     icon:"🔌", price:"From GH₵ 60" },
  "Camera issues"            : { name:"Camera Repair",       page:"camera-repair.html",     icon:"📷", price:"From GH₵ 90" },
  "Want to upgrade"          : { name:"Phone Swapping",      page:"swapping.html",          icon:"🔄", price:"Great Deals!" }
};

let quizStep = 0, quizAnswers = [];

function renderQuiz() {
  const content = document.getElementById('quizContent');
  const bar     = document.getElementById('quizBar');
  if(!content)return;
  bar.style.width = ((quizStep+1)/quizQuestions.length*100)+'%';

  if(quizStep < quizQuestions.length) {
    const q = quizQuestions[quizStep];
    content.innerHTML = `
      <div class="quiz-question">${q.q}</div>
      <div class="quiz-options">
        ${q.opts.map(o=>`<button class="quiz-opt" onclick="answerQuiz('${o}')">${o}</button>`).join('')}
      </div>
      <div class="quiz-nav"><span class="quiz-step">Question ${quizStep+1} of ${quizQuestions.length}</span></div>
    `;
  } else {
    const first = quizAnswers[0];
    const rec   = serviceMap[first] || { name:"General Repair", page:"index.html#contact", icon:"🔧", price:"Contact us" };
    content.innerHTML = `
      <div class="quiz-result show">
        <strong>${rec.icon} We recommend: ${rec.name}</strong>
        <p style="margin:.3rem 0;color:var(--muted);font-size:.85rem">${rec.price} · Same-day service in Dodowa</p>
        <p style="font-size:.85rem">Based on your answers, our technicians can fix this quickly!</p>
      </div>
      <div style="display:flex;gap:1rem;flex-wrap:wrap">
        <a href="${rec.page}" class="btn-primary" style="flex:1;text-align:center">View ${rec.name} →</a>
        <a href="https://wa.me/233594598584?text=Hi! I need ${rec.name}" target="_blank" class="btn-wa" style="flex:1;justify-content:center">WhatsApp Now</a>
      </div>
    `;
    bar.style.width='100%';
  }
}

function answerQuiz(answer) {
  quizAnswers.push(answer);
  quizStep++;
  renderQuiz();
}

function closeQuiz() {
  const overlay = document.getElementById('quizOverlay');
  if(overlay){ overlay.style.animation='fadeOut .3s ease forwards'; setTimeout(()=>overlay.remove(),300); }
  localStorage.setItem('chronicleQuizShown','1');
}

// Show quiz once
window.addEventListener('load', () => {
  const overlay = document.getElementById('quizOverlay');
  if(!overlay)return;
  if(localStorage.getItem('chronicleQuizShown')) { overlay.remove(); return; }
  setTimeout(()=>{ renderQuiz(); overlay.style.display='flex'; }, 2000);
});

// Add fadeOut keyframe
const style = document.createElement('style');
style.textContent = '@keyframes fadeOut{to{opacity:0}}';
document.head.appendChild(style);
