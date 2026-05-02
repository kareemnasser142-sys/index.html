/* ============================================================
   SIGNAL SHIELD — script.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ============================================================
     1. NAVBAR — scroll state + active links + hamburger
     ============================================================ */
  const navbar = document.getElementById('navbar');
  const navLinks = document.getElementById('navLinks');
  const hamburger = document.getElementById('hamburger');
  const allNavLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    updateActiveNavLink();
  });

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target)) {
      navLinks.classList.remove('open');
    }
  });

  allNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });

  function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 100;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    allNavLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  /* ============================================================
     2. PHONE CLOCK — live time
     ============================================================ */
  const phoneTime = document.getElementById('phoneTime');
  function updatePhoneClock() {
    const now = new Date();
    const h = now.getHours().toString().padStart(2, '0');
    const m = now.getMinutes().toString().padStart(2, '0');
    if (phoneTime) phoneTime.textContent = h + ':' + m;
  }
  updatePhoneClock();
  setInterval(updatePhoneClock, 30000);

  /* ============================================================
     3. HERO PARTICLES
     ============================================================ */
  const particleContainer = document.getElementById('heroParticles');
  if (particleContainer) {
    const count = 40;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.style.cssText = `
        position: absolute;
        width: ${Math.random() * 2 + 1}px;
        height: ${Math.random() * 2 + 1}px;
        background: ${Math.random() > 0.7 ? '#00e5ff' : '#0066ff'};
        border-radius: 50%;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        opacity: ${Math.random() * 0.5 + 0.1};
        animation: particleFloat ${Math.random() * 8 + 6}s linear ${Math.random() * 5}s infinite;
      `;
      particleContainer.appendChild(p);
    }

    const style = document.createElement('style');
    style.textContent = `
      @keyframes particleFloat {
        0%   { transform: translateY(0) translateX(0); opacity: 0; }
        10%  { opacity: 0.4; }
        90%  { opacity: 0.2; }
        100% { transform: translateY(-120px) translateX(${Math.random() > 0.5 ? '' : '-'}${Math.floor(Math.random()*40)}px); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  /* ============================================================
     4. COUNTER ANIMATION
     ============================================================ */
  const counters = document.querySelectorAll('.stat-num');
  let countersStarted = false;

  function startCounters() {
    if (countersStarted) return;
    const hero = document.getElementById('home');
    const rect = hero ? hero.getBoundingClientRect() : null;
    if (!rect || rect.top < window.innerHeight) {
      countersStarted = true;
      counters.forEach(counter => {
        const target = parseInt(counter.dataset.count);
        const duration = 1800;
        const start = performance.now();
        function step(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          counter.textContent = Math.floor(eased * target);
          if (progress < 1) requestAnimationFrame(step);
          else counter.textContent = target;
        }
        requestAnimationFrame(step);
      });
    }
  }

  startCounters();
  window.addEventListener('scroll', startCounters, { passive: true });

  /* ============================================================
     5. SCROLL REVEAL (fade-up + feature cards)
     ============================================================ */
  const fadeEls = document.querySelectorAll('.fade-up, .feature-card, .tech-card, .about-card, .team-card, .step, .pricing-card, .app-row, .alert-row');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  fadeEls.forEach(el => {
    if (!el.classList.contains('feature-card')) {
      el.classList.add('fade-up');
    }
    revealObserver.observe(el);
  });

  /* ============================================================
     6. NETWORK GRAPH — animated canvas
     ============================================================ */
  const canvas = document.getElementById('networkGraph');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const W = canvas.offsetWidth || 340;
    const H = canvas.offsetHeight || 160;
    canvas.width = W;
    canvas.height = H;

    const points = 60;
    const normalData = Array.from({ length: points }, (_, i) => ({
      x: i,
      y: 60 + Math.sin(i * 0.35) * 20 + Math.random() * 15
    }));
    const spikeData = Array.from({ length: points }, (_, i) => ({
      x: i,
      y: i >= 40 && i <= 43 ? 120 + Math.random() * 20 : 20 + Math.random() * 10
    }));

    let offset = 0;

    function drawGraph() {
      ctx.clearRect(0, 0, W, H);

      // Grid
      ctx.strokeStyle = 'rgba(0,229,255,0.06)';
      ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 40) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = 0; y < H; y += 30) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }

      const visiblePoints = 50;
      const xStep = W / visiblePoints;

      // Normal traffic line
      ctx.beginPath();
      ctx.strokeStyle = '#0066ff';
      ctx.lineWidth = 1.5;
      ctx.shadowColor = '#0066ff';
      ctx.shadowBlur = 6;
      for (let i = 0; i < visiblePoints; i++) {
        const idx = (i + offset) % points;
        const px = i * xStep;
        const py = H - normalData[idx].y * (H / 160);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Suspicious traffic line
      ctx.beginPath();
      ctx.strokeStyle = '#ff3b5c';
      ctx.lineWidth = 1.5;
      ctx.shadowColor = '#ff3b5c';
      ctx.shadowBlur = 6;
      for (let i = 0; i < visiblePoints; i++) {
        const idx = (i + offset) % points;
        const px = i * xStep;
        const py = H - spikeData[idx].y * (H / 160);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      offset = (offset + 1) % points;
      requestAnimationFrame(drawGraph);
    }

    drawGraph();
  }

  /* ============================================================
     7. SCAN BUTTON — fake scan animation
     ============================================================ */
  const scanBtn = document.getElementById('scanBtn');
  if (scanBtn) {
    let scanning = false;
    scanBtn.addEventListener('click', () => {
      if (scanning) return;
      scanning = true;
      scanBtn.classList.add('scanning');
      scanBtn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Scanning...';

      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 15 + 5;
        if (progress >= 100) {
          clearInterval(interval);
          scanning = false;
          scanBtn.classList.remove('scanning');
          scanBtn.innerHTML = '<i class="fas fa-circle-check"></i> Scan Complete';
          scanBtn.style.background = 'var(--safe)';
          setTimeout(() => {
            scanBtn.innerHTML = '<i class="fas fa-radar"></i> Scan Now';
            scanBtn.style.background = '';
          }, 2500);
        }
      }, 120);
    });
  }

  /* ============================================================
     8. CONTACT FORM
     ============================================================ */
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('.full-btn');
      btn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Sending...';
      btn.disabled = true;
      setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
        btn.disabled = false;
        contactForm.reset();
        if (formSuccess) formSuccess.classList.add('visible');
        setTimeout(() => formSuccess && formSuccess.classList.remove('visible'), 5000);
      }, 1500);
    });
  }

  /* ============================================================
     9. SMOOTH SCROLL for anchor links
     ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ============================================================
     10. DASHBOARD NAV — active item toggle
     ============================================================ */
  const dashNavItems = document.querySelectorAll('.dash-nav-item');
  dashNavItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      dashNavItems.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
    });
  });

  /* ============================================================
     11. PHONE MOCKUP — cycling alert messages
     ============================================================ */
  const phoneAlert = document.querySelector('.phone-alert span');
  const alerts = [
    'Suspicious network call blocked',
    'FlashLight Pro: mic access denied',
    'Unknown_APK_v2 quarantined',
    'C&C connection attempt blocked',
    'Anomalous data upload stopped',
  ];
  let alertIdx = 0;
  if (phoneAlert) {
    setInterval(() => {
      alertIdx = (alertIdx + 1) % alerts.length;
      phoneAlert.style.opacity = '0';
      setTimeout(() => {
        phoneAlert.textContent = alerts[alertIdx];
        phoneAlert.style.opacity = '1';
      }, 300);
    }, 3500);
  }

  /* ============================================================
     12. TYPING CURSOR EFFECT on hero title
     ============================================================ */
  const accentGlow = document.querySelector('.hero-title .accent-glow');
  if (accentGlow) {
    const words = ['Shield', 'Guard', 'Defense', 'Sentinel'];
    let wordIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function type() {
      const current = words[wordIdx];
      if (deleting) {
        accentGlow.textContent = current.substring(0, charIdx - 1);
        charIdx--;
      } else {
        accentGlow.textContent = current.substring(0, charIdx + 1);
        charIdx++;
      }

      let delay = deleting ? 60 : 110;

      if (!deleting && charIdx === current.length) {
        delay = 2200;
        deleting = true;
      } else if (deleting && charIdx === 0) {
        deleting = false;
        wordIdx = (wordIdx + 1) % words.length;
        delay = 400;
      }

      setTimeout(type, delay);
    }

    setTimeout(type, 1500);
  }

  /* ============================================================
     13. THREAT TICKER — animated alert in dashboard
     ============================================================ */
  const alertRows = document.querySelectorAll('.alert-row');
  const newAlerts = [
    { type: 'warning', icon: 'fa-triangle-exclamation', msg: '<b>Chrome</b> — Unusual DNS lookup to flagged domain detected', time: 'just now' },
    { type: 'critical', icon: 'fa-skull-crossbones', msg: '<b>Unknown_APK_v2</b> — Attempted C&C server connection to 192.168.X.X blocked', time: '1 min ago' },
    { type: 'warning', icon: 'fa-triangle-exclamation', msg: '<b>FlashLight Pro</b> — Requesting RECORD_AUDIO permission without user trigger', time: '14 min ago' },
    { type: 'warning', icon: 'fa-triangle-exclamation', msg: '<b>Game Booster X</b> — Abnormal background data upload: 4.3MB in 60s', time: '31 min ago' },
  ];

  let alertCycle = 0;
  const dashAlerts = document.querySelector('.dash-alerts');
  if (dashAlerts) {
    setInterval(() => {
      alertCycle = (alertCycle + 1) % newAlerts.length;
      const a = newAlerts[alertCycle];
      const firstAlert = dashAlerts.querySelector('.alert-row');
      if (firstAlert) {
        firstAlert.className = 'alert-row ' + a.type;
        firstAlert.querySelector('i').className = 'fas ' + a.icon;
        firstAlert.querySelector('.alert-info').innerHTML = a.msg;
        firstAlert.querySelector('.alert-time').textContent = a.time;
        firstAlert.style.animation = 'none';
        firstAlert.offsetHeight;
        firstAlert.style.animation = 'fadeInAlert 0.4s ease';
      }
    }, 5000);

    const alertStyle = document.createElement('style');
    alertStyle.textContent = `
      @keyframes fadeInAlert {
        from { opacity: 0; transform: translateX(-10px); }
        to   { opacity: 1; transform: translateX(0); }
      }
    `;
    document.head.appendChild(alertStyle);
  }

  /* ============================================================
     14. SECURITY SCORE METER — animate on scroll
     ============================================================ */
  const scoreCard = document.querySelector('.info-card .dash-stat-num');
  if (scoreCard) {
    const scoreObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          let score = 0;
          const target = 87;
          const interval = setInterval(() => {
            score += 3;
            if (score >= target) { score = target; clearInterval(interval); }
            scoreCard.textContent = score;
          }, 30);
          scoreObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    scoreObserver.observe(scoreCard);
  }

  /* ============================================================
     15. PRICING — highlight on hover + glow effect
     ============================================================ */
  document.querySelectorAll('.pricing-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      document.querySelectorAll('.pricing-card').forEach(c => {
        if (c !== card) c.style.opacity = '0.7';
      });
    });
    card.addEventListener('mouseleave', () => {
      document.querySelectorAll('.pricing-card').forEach(c => {
        c.style.opacity = '';
      });
    });
  });

});
