(function(){
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const root = document.documentElement;
  const btnTheme = document.getElementById('btnTheme');
  const btnMotion = document.getElementById('btnMotion');
  const btnFocus = document.getElementById('btnFocus');
  const btnCmd = document.getElementById('btnCmd');
  const btnCmd2 = document.getElementById('btnCmd2');
  const btnCelebration = document.getElementById('btnCelebration');

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Active nav by path
  const path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const map = { 'index.html':'home', 'projects.html':'projects', 'about.html':'about', 'contact.html':'contact', 'project.html':'projects' };
  const activeKey = map[path] || 'home';
  document.querySelectorAll('[data-nav]').forEach(a => {
    if (a.getAttribute('data-nav') === activeKey) a.classList.add('is-active');
  });

  // Theme
  function applyTheme(theme){
    if(theme === 'light') root.setAttribute('data-theme','light');
    else root.removeAttribute('data-theme');
    localStorage.setItem('theme', theme);
    btnTheme?.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
  }
  applyTheme(localStorage.getItem('theme') || 'dark');
  btnTheme?.addEventListener('click', () => {
    const isLight = root.getAttribute('data-theme') === 'light';
    applyTheme(isLight ? 'dark' : 'light');
  });

  // Motion
  const savedMotion = localStorage.getItem('motion');
  const motionEnabled = savedMotion ? savedMotion === 'on' : !prefersReduced;
  document.body.classList.toggle('motion', motionEnabled);
  btnMotion?.setAttribute('aria-pressed', motionEnabled ? 'true' : 'false');
  btnMotion?.addEventListener('click', () => {
    const enabled = document.body.classList.toggle('motion');
    localStorage.setItem('motion', enabled ? 'on' : 'off');
    btnMotion.setAttribute('aria-pressed', enabled ? 'true' : 'false');
  });

  // Focus mode
  btnFocus?.addEventListener('click', () => document.body.classList.toggle('focus'));

  // Reveal
  const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));
  if (!('IntersectionObserver' in window) || !document.body.classList.contains('motion') || prefersReduced) {
    revealEls.forEach(el => el.classList.add('revealed'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('revealed');
          io.unobserve(en.target);
        }
      });
    }, {threshold: 0.12});
    revealEls.forEach(el => io.observe(el));
  }

  // Tilt
  const tiltMax = 10;
  function onMove(e){
    if (!document.body.classList.contains('motion')) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    el.style.transform = `rotateX(${(0.5 - y) * tiltMax}deg) rotateY(${(x - 0.5) * tiltMax}deg) translateZ(0)`;
  }
  function onLeave(e){ e.currentTarget.style.transform = ''; }
  document.querySelectorAll('.tilt').forEach(el => {
    if (el.dataset.tiltWired) return;
    el.dataset.tiltWired = '1';
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
  });

  // Spotlight follow cursor (desktop)
  const spotlight = document.querySelector('.spotlight');
  window.addEventListener('mousemove', (ev) => {
    if (!spotlight || !document.body.classList.contains('motion')) return;
    spotlight.style.background = `radial-gradient(380px 260px at ${ev.clientX}px ${ev.clientY}px, rgba(33,212,253,.13), transparent 60%)`;
  });

  // Magnetic buttons
  document.querySelectorAll('.magnetic').forEach(el => {
    if (el.dataset.magWired) return;
    el.dataset.magWired = '1';
    el.addEventListener('mousemove', (e) => {
      if (!document.body.classList.contains('motion')) return;
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width/2)) / rect.width;
      const dy = (e.clientY - (rect.top + rect.height/2)) / rect.height;
      el.style.transform = `translate(${dx * 10}px, ${dy * 8}px)`;
    });
    el.addEventListener('mouseleave', () => { el.style.transform = ''; });
  });

  // Shared project dataset
  const projects = [
    {
      slug: 'neon-landing',
      title: 'لندینگ نئونی سه‌بعدی',
      desc: 'لندینگ با گرادیانت‌های نئونی، کارت‌های شیشه‌ای و افکت Tilt برای عمق بیشتر.',
      tags: ['Landing', 'CSS', 'UX'],
      role: 'Front-end',
      time: '۲ هفته',
      output: 'Landing / UI',
      live: '#',
      repo: '#',
      story: {
        problem: 'کارفرما یک لندینگ می‌خواست که سریع لود شود، حس پریمیوم بدهد و نرخ تبدیل خوبی داشته باشد.',
        goal: 'بهبود خوانایی + ساخت حس 3D بدون سنگین شدن سایت.',
        solution: 'یک سیستم بصری با گرادیانت، نویز و کارت‌های شیشه‌ای + تعاملات سبک طراحی و پیاده‌سازی شد.',
        design: 'تمرکز روی سلسله‌مراتب تایپوگرافی، کنتراست و ریتم فاصله‌ها بود.',
        build: 'پیاده‌سازی با HTML/CSS/JS و توجه به پرفورمنس و دسترس‌پذیری.',
        result: 'خروجی نهایی یک لندینگ سریع با حس پریمیوم بود که روی موبایل و دسکتاپ عالی اجرا می‌شود.'
      }
    },
    {
      slug: 'task-dashboard',
      title: 'وب‌اپ مدیریت وظایف (UI)',
      desc: 'طراحی و پیاده‌سازی داشبورد سبک با کامپوننت‌های قابل استفاده‌مجدد و ریسپانسیو.',
      tags: ['Dashboard', 'Components', 'Responsive', 'JS'],
      role: 'Front-end',
      time: '۳ هفته',
      output: 'Dashboard',
      live: '#',
      repo: '#',
      story: {
        problem: 'نیاز به یک داشبورد سبک با ناوبری واضح و کامپوننت‌های قابل استفاده مجدد وجود داشت.',
        goal: 'کاهش پیچیدگی UI و افزایش سرعت تعامل کاربر.',
        solution: 'چیدمان گریدی، کامپوننت‌های قابل تکرار و تعاملات ساده برای مسیرهای اصلی.',
        design: 'سیستم فاصله‌ها و تایپوگرافی یکدست برای حس محصولی.',
        build: 'پیاده‌سازی فرانت‌اند با JS و رعایت اصول ریسپانسیو.',
        result: 'داشبوردی خوانا و سریع برای استفاده روزمره تیم.'
      }
    },
    {
      slug: 'portfolio-motion',
      title: 'پورتفولیو مینیمال + موشن',
      desc: 'پورتفولیو با انیمیشن‌های نرم و احترام به Reduced Motion، همراه با مدال جزئیات پروژه.',
      tags: ['Portfolio', 'A11y', 'JS'],
      role: 'Front-end',
      time: '۱ هفته',
      output: 'Portfolio',
      live: '#',
      repo: '#',
      story: {
        problem: 'نیاز به یک معرفی شخصی تمیز و سریع برای نمایش پروژه‌ها.',
        goal: 'ساخت تجربه خاص بدون قربانی کردن سرعت.',
        solution: 'موشن‌های کنترل‌شده، تم و مود حرکت، و ساختار چندصفحه‌ای.',
        design: 'ساده، خوانا، با تأکید روی محتوا.',
        build: 'HTML/CSS/JS و بهینه‌سازی انیمیشن‌ها.',
        result: 'یک پورتفولیو سبک و قابل توسعه.'
      }
    }
  ];

  // Projects page: render list -> project detail
  const workGrid = document.getElementById('workGrid');
  function renderProjects(filterTag){
    if (!workGrid) return;
    const list = (!filterTag || filterTag === 'all') ? projects : projects.filter(p => p.tags.includes(filterTag));
    workGrid.innerHTML = list.map((p) => {
      const tags = p.tags.map(t => `<span class="tag">${t}</span>`).join('');
      return `
        <a class="tile tilt" href="project.html?id=${encodeURIComponent(p.slug)}" aria-label="مشاهده کیس استادی: ${p.title}">
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
          <div class="tile-footer">
            <div class="tags">${tags}</div>
            <span class="pill pill-soft">Case Study</span>
          </div>
        </a>
      `;
    }).join('');
  }
  if (workGrid) renderProjects('all');

  document.querySelector('.filters')?.addEventListener('click', (e) => {
    const btn = e.target.closest?.('button[data-filter]');
    if (!btn) return;
    const tag = btn.getAttribute('data-filter');
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('is-active'));
    btn.classList.add('is-active');
    renderProjects(tag);
  });

  // Project detail hydration
  function getQuery(name){
    const u = new URL(location.href);
    return u.searchParams.get(name);
  }

  if (path === 'project.html') {
    const id = getQuery('id') || projects[0].slug;
    const p = projects.find(x => x.slug === id) || projects[0];

    document.getElementById('projTitle').textContent = p.title;
    document.getElementById('projDesc').textContent = p.desc;
    document.getElementById('projRole').textContent = p.role;
    document.getElementById('projTime').textContent = p.time;
    document.getElementById('projOutput').textContent = p.output;

    const live = document.getElementById('projLive');
    const repo = document.getElementById('projRepo');
    live.href = p.live || '#';
    repo.href = p.repo || '#';

    const tags = document.getElementById('projTags');
    tags.innerHTML = p.tags.map(t => `<span class="chip-mini">${t}</span>`).join('');

    document.getElementById('sProblem').textContent = p.story.problem;
    document.getElementById('sGoal').textContent = p.story.goal;
    document.getElementById('sSolution').textContent = p.story.solution;
    document.getElementById('sDesign').textContent = p.story.design;
    document.getElementById('sBuild').textContent = p.story.build;
    document.getElementById('sResult').textContent = p.story.result;

    // rail progress
    const railPct = document.getElementById('railPct');
    const railItems = Array.from(document.querySelectorAll('#railList li'));
    const storyBlocks = Array.from(document.querySelectorAll('[data-story]'));

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(en => {
          if (!en.isIntersecting) return;
          const step = Number(en.target.getAttribute('data-story'));
          railItems.forEach(li => li.classList.toggle('is-active', Number(li.dataset.step) === step));
          const pct = Math.round((step / 4) * 100);
          railPct.textContent = pct + '%';
        });
      }, {threshold: 0.55});
      storyBlocks.forEach(b => io.observe(b));
    }

    // before/after slider
    const range = document.getElementById('baRange');
    const after = document.getElementById('baAfter');
    const handle = document.getElementById('baHandle');
    function setBA(v){
      const val = Math.max(0, Math.min(100, Number(v)));
      after.style.width = val + '%';
      handle.style.left = val + '%';
      handle.setAttribute('aria-valuenow', String(Math.round(val)));
    }
    if (range && after && handle) {
      setBA(range.value);
      range.addEventListener('input', () => setBA(range.value));
      handle.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        e.preventDefault();
        const step = e.key === 'ArrowLeft' ? -2 : 2;
        range.value = String(Number(range.value) + step);
        setBA(range.value);
      });
    }
  }

  // Confetti celebration
  function celebrate(){
    if (!document.body.classList.contains('motion') || prefersReduced) return;
    if (typeof confetti !== 'function') return;
    confetti({ particleCount: 90, spread: 70, startVelocity: 38, origin: { y: 0.7 } });
  }
  btnCelebration?.addEventListener('click', celebrate);

  // Project Lab prefs
  const togGlow = document.getElementById('togGlow');
  const togContrast = document.getElementById('togContrast');
  const selDensity = document.getElementById('selDensity');
  function setAttr(name, value){
    if (value == null || value === 'off') root.removeAttribute(name);
    else root.setAttribute(name, value);
  }
  const glow = localStorage.getItem('glow') || 'off';
  const contrast = localStorage.getItem('contrast') || 'off';
  const density = localStorage.getItem('density') || 'cozy';
  setAttr('data-contrast', contrast === 'on' ? 'high' : null);
  setAttr('data-density', density);
  root.style.setProperty('--card-glow', glow === 'on' ? '1' : '0');
  if (togGlow) togGlow.checked = glow === 'on';
  if (togContrast) togContrast.checked = contrast === 'on';
  if (selDensity) selDensity.value = density;
  togGlow?.addEventListener('change', () => {
    const on = togGlow.checked;
    localStorage.setItem('glow', on ? 'on' : 'off');
    root.style.setProperty('--card-glow', on ? '1' : '0');
  });
  togContrast?.addEventListener('change', () => {
    const on = togContrast.checked;
    localStorage.setItem('contrast', on ? 'on' : 'off');
    setAttr('data-contrast', on ? 'high' : null);
  });
  selDensity?.addEventListener('change', () => {
    const v = selDensity.value;
    localStorage.setItem('density', v);
    setAttr('data-density', v);
  });

  // Ambient (silent placeholder)
  const btnAmbient = document.getElementById('btnAmbient');
  let ambient = null;
  let ambientOn = false;
  function ensureAmbient(){
    if (ambient) return;
    ambient = new Audio('../peter_ries_-_resonance_1');
    ambient.loop = true;
    ambient.volume = 0.0001;
  }
  btnAmbient?.addEventListener('click', async () => {
    try{
      ensureAmbient();
      if (!ambientOn) {
        await ambient.play();
        ambientOn = true;
        btnAmbient.innerHTML = '<i class="fa-solid fa-volume-xmark" aria-hidden="true"></i> توقف';
      } else {
        ambient.pause();
        ambientOn = false;
        btnAmbient.innerHTML = '<i class="fa-solid fa-volume-high" aria-hidden="true"></i> پخش/توقف';
      }
    } catch(err){
      console.warn('Ambient audio blocked:', err);
    }
  });

  // Command palette
  const cmdk = document.getElementById('cmdk');
  const cmdkInput = document.getElementById('cmdkInput');
  const cmdkList = document.getElementById('cmdkList');

  const actions = [
    { key: 'home', label: 'خانه', hint: 'index.html', run: () => location.href = 'index.html' },
    { key: 'projects', label: 'نمونه‌کارها', hint: 'projects.html', run: () => location.href = 'projects.html' },
    { key: 'about', label: 'درباره', hint: 'about.html', run: () => location.href = 'about.html' },
    { key: 'contact', label: 'تماس', hint: 'contact.html', run: () => location.href = 'contact.html' },
    { key: 'theme', label: 'تغییر تم (روشن/تاریک)', hint: 'toggle', run: () => btnTheme?.click() },
    { key: 'motion', label: 'حرکت (روشن/خاموش)', hint: 'toggle', run: () => btnMotion?.click() },
    { key: 'celebrate', label: 'Celebration', hint: 'confetti', run: () => celebrate() }
  ];

  let selectedIndex = 0;
  function openCmdk(){
    if (!cmdk) return;
    cmdk.classList.add('open');
    cmdk.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    selectedIndex = 0;
    renderCmdk('');
    setTimeout(() => cmdkInput?.focus(), 0);
  }
  function closeCmdk(){
    if (!cmdk) return;
    cmdk.classList.remove('open');
    cmdk.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function renderCmdk(query){
    if (!cmdkList) return;
    const q = (query || '').trim().toLowerCase();
    const filtered = !q ? actions : actions.filter(a => (a.label + ' ' + a.hint + ' ' + a.key).toLowerCase().includes(q));
    if (selectedIndex >= filtered.length) selectedIndex = 0;

    cmdkList.innerHTML = filtered.map((a, idx) => {
      const cls = idx === selectedIndex ? 'cmdk-item is-selected' : 'cmdk-item';
      return `<div class="${cls}" role="button" tabindex="0" data-action="${a.key}">
        <strong>${a.label}</strong>
        <span class="hint">${a.hint}</span>
      </div>`;
    }).join('') || `<div class="cmdk-item" aria-disabled="true"><strong>چیزی پیدا نشد</strong><span class="hint">عبارت دیگری بزن</span></div>`;

    cmdkList.dataset.filtered = JSON.stringify(filtered.map(a => a.key));
  }

  function runSelected(){
    const keys = JSON.parse(cmdkList?.dataset.filtered || '[]');
    const key = keys[selectedIndex];
    const act = actions.find(a => a.key === key);
    if (!act) return;
    closeCmdk();
    act.run();
  }

  btnCmd?.addEventListener('click', openCmdk);
  btnCmd2?.addEventListener('click', openCmdk);

  document.addEventListener('keydown', (e) => {
    const isMac = navigator.platform.toLowerCase().includes('mac');
    const mod = isMac ? e.metaKey : e.ctrlKey;
    if (mod && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openCmdk();
    }

    if (!cmdk?.classList.contains('open')) return;

    if (e.key === 'ArrowDown') { e.preventDefault(); selectedIndex++; renderCmdk(cmdkInput?.value || ''); }
    if (e.key === 'ArrowUp') { e.preventDefault(); selectedIndex = Math.max(0, selectedIndex-1); renderCmdk(cmdkInput?.value || ''); }
    if (e.key === 'Enter') { e.preventDefault(); runSelected(); }
    if (e.key === 'Escape') { e.preventDefault(); closeCmdk(); }
  });

  cmdkInput?.addEventListener('input', (e) => {
    selectedIndex = 0;
    renderCmdk(e.target.value);
  });

  cmdk?.addEventListener('click', (e) => {
    const t = e.target;
    if (t.closest?.('[data-cmdk-close]')) closeCmdk();
    const item = t.closest?.('[data-action]');
    if (item) {
      const key = item.getAttribute('data-action');
      const act = actions.find(a => a.key === key);
      if (act) { closeCmdk(); act.run(); }
    }
  });
})();
