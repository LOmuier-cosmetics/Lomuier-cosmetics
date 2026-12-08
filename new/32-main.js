/* Lomuier — scroll-driven scenes */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGSAP = typeof gsap !== 'undefined';
  if (hasGSAP && typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);

  /* ---- top bar appears after the first screen ---- */
  var topbar = document.getElementById('topbar');
  var lightScenes = [].slice.call(document.querySelectorAll('.scene.light, .scene.cream'));
  function updateTheme() {
    var isLight = false;
    for (var i = 0; i < lightScenes.length; i++) {
      var r = lightScenes[i].getBoundingClientRect();
      if (r.top <= 70 && r.bottom >= 70) { isLight = true; break; }
    }
    topbar.classList.toggle('on-light', isLight);
  }
  function onScroll() {
    if (window.scrollY > window.innerHeight * 0.55) topbar.classList.add('show');
    else topbar.classList.remove('show');
    updateTheme();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- hero: box tilts with the pointer ---- */
  var box = document.getElementById('boxCard');
  if (box && !reduce) {
    var stage = document.querySelector('.box-wrap');
    if (stage) stage.style.perspective = '1100px';
    window.addEventListener('mousemove', function (e) {
      var cx = window.innerWidth / 2, cy = window.innerHeight / 2;
      var ry = ((e.clientX - cx) / cx) * 11;
      var rx = ((e.clientY - cy) / cy) * -7;
      if (hasGSAP) gsap.to(box, { rotateY: ry, rotateX: rx, duration: 0.9, ease: 'power2.out' });
    });
  }

  if (!hasGSAP) return;

  /* ---- 2 · reveal ---- */
  var stage2 = document.querySelector('.reveal-stage');
  if (stage2) stage2.style.perspective = '1100px';

  var tlOpen = gsap.timeline({
    scrollTrigger: { trigger: '#open', start: 'top top', end: 'bottom bottom', scrub: 0.6 }
  });
  tlOpen
    .fromTo('#boxMini',
      { rotateY: 0, x: 0, opacity: 1 },
      { rotateY: -104, x: -30, opacity: 0, duration: 0.42, ease: 'power2.in' }, 0)
    .fromTo('#jarPhoto',
      { scale: 1.24, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.36, ease: 'power2.out' }, 0.44)
    .to('#capA', { opacity: 0, y: -14, duration: 0.2 }, 0.02)
    .fromTo('#capB', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.28 }, 0.66);

  /* ---- 3 · formula layers ---- */
  var tlLayers = gsap.timeline({
    scrollTrigger: { trigger: '#anatomy', start: 'top top', end: 'bottom bottom', scrub: 0.6 }
  });
  tlLayers
    .fromTo('#layer1', { y: 0 }, { y: -46, duration: 0.6, ease: 'power2.out' }, 0)
    .fromTo('#layer3', { y: 0 }, { y: 46, duration: 0.6, ease: 'power2.out' }, 0)
    .fromTo('.layer .lname, .layer .lar', { opacity: 0.25 }, { opacity: 1, stagger: 0.06, duration: 0.4 }, 0.18)
    .fromTo('.foot-note', { opacity: 0 }, { opacity: 0.55, duration: 0.3 }, 0.4);

  /* ---- 4 · real product ---- */
  gsap.fromTo('#macroPhoto img',
    { scale: 1.3, yPercent: -3 },
    {
      scale: 1, yPercent: 0, ease: 'none',
      scrollTrigger: { trigger: '#product', start: 'top top', end: 'bottom bottom', scrub: 0.5 }
    });
  gsap.fromTo('.macro-copy > *',
    { opacity: 0, y: 24 },
    {
      opacity: 1, y: 0, stagger: 0.08, duration: 0.6, ease: 'power2.out',
      scrollTrigger: { trigger: '#product', start: 'top 70%', end: 'top 20%', scrub: 0.5 }
    });

  /* ---- 5 · three versions ---- */
  gsap.fromTo('.card',
    { y: 70, opacity: 0, scale: 0.94, rotate: 0 },
    {
      y: 0, opacity: 1, scale: 1, rotate: 0, stagger: 0.1, duration: 0.6, ease: 'power2.out',
      scrollTrigger: { trigger: '#ages', start: 'top top', end: 'bottom bottom', scrub: 0.6 }
    });
  gsap.fromTo('.c1', { rotate: -3 }, {
    rotate: -1.5, ease: 'none',
    scrollTrigger: { trigger: '#ages', start: 'top top', end: 'bottom bottom', scrub: 0.6 }
  });
  gsap.fromTo('.c3', { rotate: 3 }, {
    rotate: 1.5, ease: 'none',
    scrollTrigger: { trigger: '#ages', start: 'top top', end: 'bottom bottom', scrub: 0.6 }
  });

  /* ---- hero copy drifts away ---- */
  gsap.to('.hero-copy', {
    y: -60, opacity: 0.15, ease: 'none',
    scrollTrigger: { trigger: '#intro', start: 'top top', end: 'bottom top', scrub: 0.4 }
  });

  /* ---- debug: jump to a scene for previews (?sec=anatomy&p=0.55 or #y=2400) ---- */
  var q = new URLSearchParams(location.search);
  function jump(fn) {
    document.documentElement.style.scrollBehavior = 'auto';
    setTimeout(function () { fn(); ScrollTrigger.refresh(); }, 600);
  }
  if (q.has('sec')) {
    jump(function () {
      var el = document.querySelector('#' + q.get('sec'));
      if (!el) return;
      var p = parseFloat(q.get('p') || '0.5');
      var extra = Math.max(0, el.offsetHeight - window.innerHeight);
      window.scrollTo(0, el.offsetTop + extra * p);
      document.documentElement.setAttribute('data-dbg', JSON.stringify({y: window.scrollY, off: el.offsetTop, h: el.offsetHeight, ih: window.innerHeight}));
    });
  } else {
    var m = (location.hash + location.search).match(/y=(\d+)/);
    if (m) jump(function () { window.scrollTo(0, parseInt(m[1], 10)); document.documentElement.setAttribute('data-dbg', 'y=' + window.scrollY); });
  }
})();
