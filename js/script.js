/* ===================================================================
   JesDev Portfolio — Script
   Loader, cursor, node-grid bg, nav, rotator, counters, reveal,
   skill bars, project filter, theme toggle, contact form, toast
   =================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ============ LOADING SCREEN ============ */
  (function loader(){
    const loaderEl = document.getElementById('loader');
    const bar = document.getElementById('loaderProgress');
    const pct = document.getElementById('loaderPct');
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 18 + 6;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => loaderEl.classList.add('is-hidden'), 350);
      }
      bar.style.width = progress + '%';
      pct.textContent = Math.floor(progress) + '%';
    }, 140);
  })();

  /* ============ CUSTOM CURSOR (desktop only) ============ */
  (function cursor(){
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
    const dot = document.getElementById('cursorDot');
    const ring = document.getElementById('cursorRing');
    let mx = 0, my = 0, rx = 0, ry = 0;

    window.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + 'px';
      dot.style.top = my + 'px';
    });

    function animateRing(){
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.left = rx + 'px';
      ring.style.top = ry + 'px';
      requestAnimationFrame(animateRing);
    }
    animateRing();

    document.querySelectorAll('a, button, .project-card, .service-card, input, textarea').forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('is-active'));
      el.addEventListener('mouseleave', () => ring.classList.remove('is-active'));
    });
  })();

  /* ============ NODE-GRID AMBIENT BACKGROUND ============ */
  (function nodeGrid(){
    const canvas = document.getElementById('nodeCanvas');
    const ctx = canvas.getContext('2d');
    let w, h, nodes = [];
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function getThemeColor(){
      return getComputedStyle(document.documentElement).getPropertyValue('--primary').trim() || '#6366F1';
    }

    function resize(){
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      const count = Math.min(70, Math.floor((w * h) / 22000));
      nodes = Array.from({length: count}, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25
      }));
    }

    function hexToRgb(hex){
      const m = hex.replace('#','').match(/.{1,2}/g);
      return m ? m.map(x => parseInt(x,16)) : [99,102,241];
    }

    function draw(){
      ctx.clearRect(0,0,w,h);
      const [r,g,b] = hexToRgb(getThemeColor());

      nodes.forEach(n => {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      });

      for (let i = 0; i < nodes.length; i++){
        for (let j = i + 1; j < nodes.length; j++){
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx*dx + dy*dy);
          if (dist < 140){
            ctx.strokeStyle = `rgba(${r},${g},${b},${0.14 * (1 - dist/140)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }
      nodes.forEach(n => {
        ctx.fillStyle = `rgba(${r},${g},${b},0.5)`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.6, 0, Math.PI*2);
        ctx.fill();
      });

      if (!prefersReduced) requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener('resize', resize);
  })();

  /* ============ NAVBAR SCROLL STATE ============ */
  const navbar = document.getElementById('navbar');
  function handleNavScroll(){
    navbar.classList.toggle('is-scrolled', window.scrollY > 30);
  }
  handleNavScroll();
  window.addEventListener('scroll', handleNavScroll);

  /* ============ MOBILE MENU ============ */
  const burger = document.getElementById('navBurger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileOverlay = document.getElementById('mobileOverlay');

  function toggleMobileMenu(open){
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open);
    mobileMenu.classList.toggle('is-open', open);
    mobileOverlay.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', () => toggleMobileMenu(!mobileMenu.classList.contains('is-open')));
  mobileOverlay.addEventListener('click', () => toggleMobileMenu(false));
  document.querySelectorAll('#mobileMenu a').forEach(a => a.addEventListener('click', () => toggleMobileMenu(false)));

  /* ============ ACTIVE NAV HIGHLIGHTING ============ */
  const sections = document.querySelectorAll('main section, .hero');
  const navLinks = document.querySelectorAll('.nav__link');

  function updateActiveNav(){
    let current = 'home';
    const scrollPos = window.scrollY + window.innerHeight * 0.35;
    sections.forEach(sec => {
      if (sec.offsetTop <= scrollPos) current = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }
  updateActiveNav();
  window.addEventListener('scroll', updateActiveNav);

  /* ============ TYPING TEXT ROTATOR ============ */
  (function rotator(){
    const el = document.getElementById('rotatorText');
    const words = ['Front-End Developer', 'Web System Developer', 'UI/UX Designer', 'Computer Science Student'];
    let wIndex = 0, charIndex = 0, deleting = false;

    function tick(){
      const word = words[wIndex];
      if (!deleting){
        charIndex++;
        el.textContent = word.slice(0, charIndex);
        if (charIndex === word.length){
          deleting = true;
          setTimeout(tick, 1600);
          return;
        }
      } else {
        charIndex--;
        el.textContent = word.slice(0, charIndex);
        if (charIndex === 0){
          deleting = false;
          wIndex = (wIndex + 1) % words.length;
        }
      }
      setTimeout(tick, deleting ? 35 : 65);
    }
    tick();
  })();

  /* ============ ANIMATED COUNTERS ============ */
  (function counters(){
    const statEls = document.querySelectorAll('.stat__num');
    let animated = false;

    function animate(){
      if (animated) return;
      animated = true;
      statEls.forEach(el => {
        const target = parseInt(el.dataset.count, 10);
        let current = 0;
        const step = Math.max(1, target / 40);
        const update = () => {
          current += step;
          if (current >= target){
            el.textContent = target;
          } else {
            el.textContent = Math.floor(current);
            requestAnimationFrame(update);
          }
        };
        update();
      });
    }

    const heroStats = document.querySelector('.hero__stats');
    if (heroStats){
      const obs = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) animate(); });
      }, { threshold: 0.4 });
      obs.observe(heroStats);
    }
  })();

  /* ============ SCROLL REVEAL ============ */
  (function reveal(){
    const items = document.querySelectorAll('.reveal');
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting){
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(item => obs.observe(item));
  })();

  /* ============ SKILL BARS ============ */
  (function skillBars(){
    const cat = document.querySelector('.skills__grid');
    if (!cat) return;
    let done = false;

    function fill(){
      if (done) return;
      done = true;
      document.querySelectorAll('.skill-bar__fill').forEach(bar => {
        const target = bar.dataset.fill;
        requestAnimationFrame(() => { bar.style.width = target + '%'; });
      });
      document.querySelectorAll('.skill-bar__pct').forEach(pctEl => {
        const target = parseInt(pctEl.dataset.pct, 10);
        let current = 0;
        const step = Math.max(1, target / 40);
        const update = () => {
          current += step;
          if (current >= target){
            pctEl.textContent = target + '%';
          } else {
            pctEl.textContent = Math.floor(current) + '%';
            requestAnimationFrame(update);
          }
        };
        update();
      });
    }

    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) fill(); });
    }, { threshold: 0.3 });
    obs.observe(cat);
  })();

  /* ============ PROJECT FILTER ============ */
  (function projectFilter(){
    const buttons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.project-card');

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected','false'); });
        btn.classList.add('active');
        btn.setAttribute('aria-selected','true');
        const filter = btn.dataset.filter;

        cards.forEach(card => {
          const tags = card.dataset.tags.split(' ');
          const show = filter === 'all' || tags.includes(filter);
          card.classList.toggle('is-hidden', !show);
        });
      });
    });
  })();

  /* ============ DEMO / SOURCE PLACEHOLDER LINKS ============ */
  document.querySelectorAll('[data-demo], [data-source]').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      showToast(link.hasAttribute('data-demo')
        ? 'Live demo link coming soon — this project is being prepared for deployment.'
        : 'Source code link coming soon — repository is being finalized.', 'info');
    });
  });

  /* ============ THEME TOGGLE ============ */
  (function theme(){
    const toggle = document.getElementById('themeToggle');
    const stored = localStorage.getItem('jesdev-theme');
    if (stored === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
      toggle.setAttribute('aria-pressed', 'true');
    }

    toggle.addEventListener('click', () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      if (isLight){
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('jesdev-theme', 'dark');
        toggle.setAttribute('aria-pressed', 'false');
      } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('jesdev-theme', 'light');
        toggle.setAttribute('aria-pressed', 'true');
      }
    });
  })();

  /* ============ BACK TO TOP ============ */
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('is-visible', window.scrollY > 500);
  });
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ============ TOAST ============ */
  const toastEl = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  let toastTimer;

  function showToast(message, type = 'success'){
    toastMsg.textContent = message;
    toastEl.style.color = type === 'success' ? '#34D399' : '#94A3B8';
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 3800);
  }

  /* ============ CONTACT FORM VALIDATION ============ */
  (function contactForm(){
    const form = document.getElementById('contactForm');
    if (!form) return;

    const fields = {
      name: { el: document.getElementById('name'), error: document.getElementById('nameError') },
      email: { el: document.getElementById('email'), error: document.getElementById('emailError') },
      subject: { el: document.getElementById('subject'), error: document.getElementById('subjectError') },
      message: { el: document.getElementById('message'), error: document.getElementById('messageError') }
    };

    function setError(field, msg){
      fields[field].error.textContent = msg;
      fields[field].el.closest('.form-group').classList.toggle('has-error', !!msg);
    }

    function validEmail(value){
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    function validate(){
      let valid = true;

      if (!fields.name.el.value.trim()){
        setError('name', 'Please enter your name.');
        valid = false;
      } else setError('name', '');

      if (!fields.email.el.value.trim()){
        setError('email', 'Please enter your email.');
        valid = false;
      } else if (!validEmail(fields.email.el.value.trim())){
        setError('email', 'Please enter a valid email address.');
        valid = false;
      } else setError('email', '');

      if (!fields.subject.el.value.trim()){
        setError('subject', 'Please enter a subject.');
        valid = false;
      } else setError('subject', '');

      if (!fields.message.el.value.trim()){
        setError('message', 'Please write a short message.');
        valid = false;
      } else if (fields.message.el.value.trim().length < 10){
        setError('message', 'Message should be at least 10 characters.');
        valid = false;
      } else setError('message', '');

      return valid;
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (validate()){
        showToast('Message sent successfully! I\'ll get back to you soon.', 'success');
        form.reset();
      }
    });

    Object.values(fields).forEach(({ el }) => {
      el.addEventListener('blur', validate);
    });
  })();

});
