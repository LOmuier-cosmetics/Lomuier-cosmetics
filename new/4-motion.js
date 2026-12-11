/* Lomuier — scroll reveal + micro-interactions. Vanilla, ~1.3 KB, no libraries.
   Safety: this file is the only thing that adds html.motion, and html.motion is
   the only thing that hides content. If it never runs (JS off, file fails,
   reduced motion, no IntersectionObserver) nothing is hidden. A 4s failsafe
   reveals anything still hidden inside the viewport. */
(function () {
  var d = document.documentElement;
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    var sel = '.scene:not(.hero) > *, .storybar a, .article h2, .article figure,' +
              ' .article table, .article ul, .band, .card, .finale > *';
    var els = [].slice.call(document.querySelectorAll(sel));
    var vh = window.innerHeight;
    var targets = [];

    els.forEach(function (el) {
      // never touch anything already on the first screen (protects LCP and first paint)
      if (el.getBoundingClientRect().top < vh * 0.92) return;
      var idx = 0;
      if (el.parentElement) idx = [].slice.call(el.parentElement.children).indexOf(el);
      el.style.setProperty('--rv-i', Math.min(idx, 5));
      el.classList.add('rv');
      targets.push(el);
    });

    if (!targets.length) return;

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });

    targets.forEach(function (el) { io.observe(el); });
    d.classList.add('motion');

    // failsafe: nothing may stay hidden in view
    setTimeout(function () {
      targets.forEach(function (el) {
        if (el.classList.contains('in')) return;
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('in');
      });
    }, 4000);

    window.__rvOk = true;
  } catch (e) {
    d.classList.remove('motion');
  }
})();
