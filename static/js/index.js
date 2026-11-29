// Minimal behaviour: open external links in a new tab, copy BibTeX on click, play turntable videos while visible.
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('a.external-link').forEach(function (a) {
    if (a.getAttribute('href') && a.getAttribute('href') !== '#') {
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener');
    }
  });

  var pre = document.querySelector('#BibTeX pre');
  if (pre && navigator.clipboard) {
    pre.title = 'Click to copy';
    pre.style.cursor = 'pointer';
    pre.addEventListener('click', function () {
      navigator.clipboard.writeText(pre.innerText).then(function () {
        var old = pre.title;
        pre.title = 'Copied';
        setTimeout(function () { pre.title = old; }, 1500);
      });
    });
  }

  // Turntable videos load and play only while on screen. With reduced motion they stay on their poster and get controls.
  var videos = Array.prototype.slice.call(document.querySelectorAll('video.turntable'));
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function play(v) { var p = v.play(); if (p && p.catch) { p.catch(function () { v.controls = true; }); } }
  if (still) {
    videos.forEach(function (v) { v.controls = true; });
  } else if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { play(e.target); } else { e.target.pause(); } });
    }, { rootMargin: '200px 0px' });
    videos.forEach(function (v) { io.observe(v); });
  } else {
    videos.forEach(play);
  }
});
