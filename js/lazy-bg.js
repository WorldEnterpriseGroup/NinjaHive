(function () {
  'use strict';
  // Sections carry data-bg="<image url>"; the background is applied when the section is within 600px of the viewport.
  var nodes = document.querySelectorAll('[data-bg]');
  function apply(el) {
    el.style.backgroundImage = 'url(' + el.getAttribute('data-bg') + ')';
    el.removeAttribute('data-bg');
  }
  if (!('IntersectionObserver' in window)) {
    Array.prototype.forEach.call(nodes, apply);
    return;
  }
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      apply(entry.target);
    });
  }, { rootMargin: '600px 0px' });
  Array.prototype.forEach.call(nodes, function (el) { observer.observe(el); });
})();
