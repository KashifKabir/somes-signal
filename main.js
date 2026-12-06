// Gallery lightbox: show the clicked image in the modal
document.querySelectorAll('.gallery-item').forEach(function (item) {
  item.addEventListener('click', function () {
    var img = item.querySelector('img');
    document.getElementById('lightboxImg').src = img.src;
    document.getElementById('lightboxImg').alt = img.alt;
    document.getElementById('lightboxCaption').textContent = item.dataset.caption;
  });
});

// Close the mobile menu after a link is tapped
document.querySelectorAll('#menu a').forEach(function (link) {
  link.addEventListener('click', function () {
    var menu = document.getElementById('menu');
    if (menu.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

// Counters count up when they scroll into view
var counters = document.querySelectorAll('.counter');
var observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (!entry.isIntersecting) return;
    var el = entry.target;
    var target = parseInt(el.dataset.target, 10);
    var start = null;
    function step(time) {
      if (!start) start = time;
      var progress = Math.min((time - start) / 1500, 1);
      el.textContent = Math.floor(progress * target);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
    observer.unobserve(el);
  });
}, { threshold: 0.5 });
counters.forEach(function (c) { observer.observe(c); });
