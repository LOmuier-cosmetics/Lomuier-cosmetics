/* Lomuier — light interactions. No GSAP, no ScrollTrigger, no scroll pinning. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- top bar: appears after the first screen, flips theme over light scenes ---- */
  var topbar = document.getElementById('topbar');
  var lightScenes = [].slice.call(document.querySelectorAll('.scene.light, .scene.cream'));
  var ticking = false;
  function paint() {
    ticking = false;
    if (!topbar) return;
    topbar.classList.toggle('show', window.scrollY > window.innerHeight * 0.55);
    var isLight = false;
    for (var i = 0; i < lightScenes.length; i++) {
      var r = lightScenes[i].getBoundingClientRect();
      if (r.top <= 70 && r.bottom >= 70) { isLight = true; break; }
    }
    topbar.classList.toggle('on-light', isLight);
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(paint); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  paint();

  /* ---- hero box tilts with the pointer (desktop only, transform only) ---- */
  var box = document.getElementById('boxCard');
  if (box && !reduce && window.matchMedia('(pointer: fine)').matches) {
    var wrap = document.querySelector('.box-wrap');
    if (wrap) wrap.style.perspective = '1100px';
    window.addEventListener('mousemove', function (e) {
      var cx = window.innerWidth / 2, cy = window.innerHeight / 2;
      var ry = ((e.clientX - cx) / cx) * 9;
      var rx = ((e.clientY - cy) / cy) * -6;
      box.style.transform = 'rotateY(' + ry.toFixed(2) + 'deg) rotateX(' + rx.toFixed(2) + 'deg)';
    }, { passive: true });
  }

  /* ---- pause the gallery marquee while it is off screen ---- */
  var marquee = document.querySelector('.marquee');
  if (marquee && 'IntersectionObserver' in window) {
    marquee.classList.add('paused');
    new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        marquee.classList.toggle('paused', !en.isIntersecting);
      });
    }, { rootMargin: '200px 0px' }).observe(marquee);
  }
})();
