/* ═══════════════════════════════════════════════════════════
   MEK LAB — Shared JavaScript
   All pages load this at the bottom of <body>
═══════════════════════════════════════════════════════════ */

/* ── Custom Cursor ── */
(function() {
  if (!window.matchMedia('(pointer: fine)').matches) return;
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;
  let mx = window.innerWidth/2, my = window.innerHeight/2;
  let rx = mx, ry = my;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; dot.style.left = mx+'px'; dot.style.top = my+'px'; });
  function lerp() { rx += (mx-rx)*.14; ry += (my-ry)*.14; ring.style.left = rx+'px'; ring.style.top = ry+'px'; requestAnimationFrame(lerp); }
  lerp();
  document.querySelectorAll('a,button,.card,.faq-item,.service-card,.agent-item,.proof-card,.process-step,.use-case-card').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
})();

/* ── Particle Field ── */
(function() {
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];
  let mx = window.innerWidth/2, my = window.innerHeight/2;
  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random()*W; this.y = Math.random()*H;
      this.r = Math.random()*1.2+0.3;
      this.vx = (Math.random()-.5)*.3; this.vy = (Math.random()-.5)*.3;
      this.alpha = Math.random()*.5+.1;
      this.color = Math.random()>.85 ? '#f5a623' : '#ffffff';
    }
    update() {
      this.x += this.vx; this.y += this.vy;
      const dx = this.x-mx, dy = this.y-my, dist = Math.sqrt(dx*dx+dy*dy);
      if (dist < 100) { this.vx += dx/dist*.4; this.vy += dy/dist*.4; }
      const speed = Math.sqrt(this.vx*this.vx+this.vy*this.vy);
      if (speed > 1.5) { this.vx = (this.vx/speed)*1.5; this.vy = (this.vy/speed)*1.5; }
      if (this.x<0) this.x=W; if (this.x>W) this.x=0;
      if (this.y<0) this.y=H; if (this.y>H) this.y=0;
    }
    draw() {
      ctx.beginPath(); ctx.arc(this.x,this.y,this.r,0,Math.PI*2);
      ctx.fillStyle = this.color; ctx.globalAlpha = this.alpha; ctx.fill();
    }
  }

  for (let i=0;i<140;i++) particles.push(new Particle());

  function animate() {
    ctx.clearRect(0,0,W,H);
    for (let i=0;i<particles.length;i++) {
      for (let j=i+1;j<particles.length;j++) {
        const dx=particles[i].x-particles[j].x, dy=particles[i].y-particles[j].y;
        const dist=Math.sqrt(dx*dx+dy*dy);
        if (dist<90) {
          ctx.beginPath(); ctx.moveTo(particles[i].x,particles[i].y); ctx.lineTo(particles[j].x,particles[j].y);
          ctx.strokeStyle='#f5a623'; ctx.globalAlpha=(1-dist/90)*.06; ctx.lineWidth=.5; ctx.stroke();
        }
      }
    }
    particles.forEach(p => { p.update(); p.draw(); });
    ctx.globalAlpha=1;
    requestAnimationFrame(animate);
  }
  animate();
})();

/* ── Sticky Nav ── */
(function() {
  const nav = document.getElementById('nav');
  if (!nav) return;
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 60));
})();

/* ── Scroll Reveal ── */
(function() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('visible'); obs.unobserve(e.target); } });
  }, { threshold: .1 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
})();

/* ── Magnetic Buttons ── */
(function() {
  document.querySelectorAll('.magnetic').forEach(el => {
    el.addEventListener('mousemove', e => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`;
    });
    el.addEventListener('mouseleave', () => el.style.transform = '');
  });
})();

/* ── FAQ Accordion ── */
(function() {
  document.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('.faq-q')?.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
})();

/* ── Counter Animation ── */
window.animateCounters = function() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    let current = 0;
    const step = target / (1400/16);
    const iv = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(iv); }
      el.textContent = prefix + Math.floor(current) + suffix;
    }, 16);
  });
};
(function() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting){ window.animateCounters(); obs.disconnect(); } });
  }, { threshold: .3 });
  const statsEl = document.querySelector('.stats-row, .stats-grid');
  if (statsEl) obs.observe(statsEl);
})();

/* ── CTA Form submit ── */
(function() {
  document.querySelectorAll('.cta-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const input = form.querySelector('input');
      const btn = form.querySelector('button');
      const orig = btn.innerHTML;
      btn.textContent = '✓ Sent!';
      btn.style.background = '#3dffa0';
      btn.style.color = '#080808';
      input.value = '';
      setTimeout(() => { btn.innerHTML = orig; btn.style.background=''; btn.style.color=''; }, 3000);
    });
  });
})();

/* ── Active nav link ── */
(function() {
  const path = window.location.pathname;
  document.querySelectorAll('.nav-links a').forEach(a => {
    if (a.getAttribute('href') === path || a.getAttribute('href') === path.replace(/\/$/, '')) {
      a.classList.add('active');
    }
  });
})();
