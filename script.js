document.documentElement.classList.add('js');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navMenu');
const navBackdrop = document.getElementById('navBackdrop');
const shuffleBtn = document.getElementById('shuffleBtn');
const projectsGrid = document.getElementById('projectsGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const projectsStatus = document.getElementById('projectsStatus');
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');
const formSecondaryCta = document.getElementById('formSecondaryCta');
const messageInput = document.getElementById('message');
const messageCounter = document.getElementById('messageCounter');
const revealItems = document.querySelectorAll('.reveal');

if (navToggle && navLinks) {
  const setMenuState = (isOpen) => {
    navLinks.classList.toggle('open', isOpen);
    navLinks.setAttribute('aria-hidden', String(!isOpen));
    navBackdrop?.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('nav-open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };
  const closeNavMenu = () => setMenuState(false);
  navToggle.addEventListener('click', () => setMenuState(!navLinks.classList.contains('open')));
  navBackdrop?.addEventListener('click', closeNavMenu);
  document.addEventListener('keydown', (e) => e.key === 'Escape' && closeNavMenu());
  window.addEventListener('resize', () => window.innerWidth > 900 && closeNavMenu());
  navLinks.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeNavMenu));
}

if (shuffleBtn && projectsGrid) {
  shuffleBtn.addEventListener('click', () => {
    const cards = Array.from(projectsGrid.children).filter((c) => !c.hidden);
    cards.sort(() => Math.random() - 0.5).forEach((c) => projectsGrid.appendChild(c));
    if (projectsStatus) projectsStatus.textContent = `تم ترتيب ${cards.length} مشاريع بشكل عشوائي.`;
  });
}

if (filterButtons.length) {
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      projectCards.forEach((c) => (c.hidden = btn.dataset.filter !== 'all' && c.dataset.category !== btn.dataset.filter));
      if (projectsStatus) {
        const count = Array.from(projectCards).filter((c) => !c.hidden).length;
        projectsStatus.textContent = `تم عرض ${count} مشاريع ضمن فلتر ${btn.textContent.trim()}.`;
      }
    });
  });
}

if (messageInput && messageCounter) {
  messageInput.addEventListener('input', () => { messageCounter.textContent = `${messageInput.value.length} / 15`; });
}

if (contactForm && formFeedback) {
  const inputs = contactForm.querySelectorAll('input, select, textarea');
  const setError = (input, msg) => {
    formFeedback.textContent = msg;
    formFeedback.className = 'form-feedback error';
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', 'formFeedback');
    input.focus();
  };

  inputs.forEach((input) => {
    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true') {
        input.removeAttribute('aria-invalid');
        formFeedback.textContent = '';
      }
    });
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(contactForm);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const service = String(data.get('service') || '').trim();
    const msg = String(data.get('message') || '').trim();

    if (name.length < 2) return setError(contactForm.name, 'حقل الاسم: اكتب اسمك الحقيقي بحيث لا يقل عن حرفين.');
    if (!email.includes('@') || !email.includes('.')) return setError(contactForm.email, 'حقل البريد الإلكتروني: أدخل بريدًا صالحًا.');
    if (!service) return setError(contactForm.service, 'حقل نوع الخدمة: اختر الخدمة الأقرب لاحتياج مشروعك.');
    if (msg.length < 15) return setError(contactForm.message, 'حقل نبذة المشروع: أضف تفاصيل أكثر بحد أدنى 15 حرفًا.');

    formFeedback.textContent = `شكرًا ${name}، تم استلام طلبك بنجاح.`;
    formFeedback.className = 'form-feedback success';
    if (formSecondaryCta) {
      formSecondaryCta.innerHTML = 'خطوة إضافية: تابعنا على المنصات أو أرسل ملفاتك إلى <a href="mailto:hello@lianstudio.com">hello@lianstudio.com</a>.';
      formSecondaryCta.hidden = false;
    }
    contactForm.reset();
    if (messageCounter) messageCounter.textContent = '0 / 15';
  });
}

if ('IntersectionObserver' in window) {
  const obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('show'); obs.unobserve(e.target); } }), { threshold: 0.15 });
  revealItems.forEach((item) => obs.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('show'));
}
