// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function () {
  var burger = document.querySelector('.burger');
  var menu = document.getElementById('menu');
  if (burger && menu) {
    burger.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { menu.classList.remove('open'); });
    });
  }
});

// Hero background film: fetch and play only when motion is allowed.
// No source in the markup, so a reduced-motion visitor downloads only the poster.
(function () {
  var video = document.querySelector('.hero-loop');
  if (!video) return;
  var query = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var started = false;

  function start() {
    if (query && query.matches) return; // poster stays
    if (started) {
      var again = video.play();
      if (again && again.catch) again.catch(function () {});
      return;
    }
    started = true;
    var source = document.createElement('source');
    source.src = video.getAttribute('data-src');
    source.type = 'video/mp4';
    video.appendChild(source);
    video.load();
    var played = video.play();
    if (played && played.catch) played.catch(function () {}); // blocked autoplay: poster stays
  }

  function stop() {
    video.pause();
  }

  function unload() {
    stop();
    var sources = video.querySelectorAll('source');
    for (var i = 0; i < sources.length; i++) sources[i].remove();
    video.removeAttribute('src');
    video.load();
    started = false;
  }

  start();

  if (query && query.addEventListener) {
    query.addEventListener('change', function () {
      if (query.matches) unload();
      else start();
    });
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) start();
        else stop();
      });
    }, { threshold: 0.05 }).observe(video);
  }
})();
