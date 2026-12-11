/* Lomuier — scroll reveal. Vanilla, ~1 KB, no libraries.
   html.motion is set by the inline head script; if this file never runs the
   class is removed after 3s so nothing can stay hidden. */
(function () {
  var d = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduce || !('IntersectionObserver' in window)) {
    d.classList.remove('motion');
    window.__rvOk = true;
    return;
  }

  var sel = '.scene:not(.hero) > *, .storybar a, .article h2, .article figure,' +
            ' .article table, .article ul, .band, .card, .finale > *';
  var els = [].slice.call(document.querySelectorAll(sel));
  var vh = window.innerHeight;

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        en.target.classList.add('in');
        io.unobserve(en.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });

  els.forEach(function (el) {
    if (el.classList.contains('rv')) return;
    // never touch anything already on the first screen (protects LCP and first paint)
    if (el.getBoundingClientRect().top < vh * 0.92) return;
    var idx = 0;
    if (el.parentElement) idx = [].slice.call(el.parentElement.children).indexOf(el);
    el.style.setProperty('--rv-i', Math.min(idx, 5));
    el.classList.add('rv');
    io.observe(el);
  });

  window.__rvOk = true;
})();
