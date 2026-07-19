// ===== Theme =====
(function(){
  const root = document.documentElement;
  const saved = localStorage.getItem('tabarak-theme');
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  root.setAttribute('data-theme', saved || (prefersLight ? 'light' : 'dark'));

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('themeToggle');
    if (toggle) {
      toggle.addEventListener('click', () => {
        const cur = root.getAttribute('data-theme');
        const next = cur === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        localStorage.setItem('tabarak-theme', next);
      });
    }
  });
})();

// ===== Loader (5s) =====
window.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('locked');
});
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (!loader) { document.body.classList.remove('locked'); return; }
  const MIN_TIME = 5000;
  const start = performance.now();
  const finish = () => {
    const elapsed = performance.now() - start;
    const wait = Math.max(0, MIN_TIME - elapsed);
    setTimeout(() => {
      loader.classList.add('hide');
      document.body.classList.remove('locked');
    }, wait);
  };
  finish();
});

// ===== Mobile nav =====
document.addEventListener('DOMContentLoaded', () => {
  const burger = document.getElementById('burger');
  const panel = document.getElementById('mobilePanel');
  const overlay = document.getElementById('mobileOverlay');
  const close = document.getElementById('mobileClose');
  const openPanel = () => { panel.classList.add('open'); overlay.classList.add('open'); };
  const closePanel = () => { panel.classList.remove('open'); overlay.classList.remove('open'); };
  if (burger) burger.addEventListener('click', openPanel);
  if (close) close.addEventListener('click', closePanel);
  if (overlay) overlay.addEventListener('click', closePanel);
  panel && panel.querySelectorAll('a').forEach(a => a.addEventListener('click', closePanel));
});

// ===== Reveal on scroll =====
document.addEventListener('DOMContentLoaded', () => {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  items.forEach(i => io.observe(i));
});

// ===== Back to top =====
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('toTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 500);
  });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
});

// ===== Lightbox (used on product page) =====
function openLightbox(src) {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  if (!lb || !img) return;
  img.src = src;
  lb.classList.add('open');
}
document.addEventListener('DOMContentLoaded', () => {
  const lb = document.getElementById('lightbox');
  const closeBtn = document.getElementById('lbClose');
  if (!lb) return;
  const close = () => lb.classList.remove('open');
  closeBtn && closeBtn.addEventListener('click', close);
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
});
