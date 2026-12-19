/* ===== Bangladesh waving flag: hero background ===== */
(function () {
  // ---- Settings you can change ----
  var CONFIG = {
    target: '#home',      // the hero section selector
    green: '#005c43',
    red: '#e11d38',
    circleX: 0.42,        // circle position: 0 = left edge, 1 = right edge
    circleY: 0.50,        // 0 = top, 1 = bottom
    circleSize: 0.21,     // circle radius as a share of the smaller side
    period: 4,            // wave time in seconds (smaller = faster)
    strips: 48,           // desktop strips (phones use fewer automatically)
    stripsMobile: 28
  };

  var host = document.querySelector(CONFIG.target) || document.body;
  var box = document.createElement('div');
  box.className = 'bd-flag-bg';
  box.setAttribute('aria-hidden', 'true');
  host.insertBefore(box, host.firstChild);

  function build() {
    var w = host.offsetWidth, h = host.offsetHeight;
    if (!w || !h) return;
    var n = w < 700 ? CONFIG.stripsMobile : CONFIG.strips;
    var sw = w / n;
    var r = Math.min(w, h) * CONFIG.circleSize;
    var cx = w * CONFIG.circleX, cy = h * 1.12 * CONFIG.circleY; // strips are 112% tall
    var bg = 'radial-gradient(circle at ' + cx + 'px ' + cy + 'px, ' +
             CONFIG.red + ' 0, ' + CONFIG.red + ' ' + r + 'px, transparent ' + (r + 1) + 'px), ' +
             CONFIG.green;

    box.innerHTML = '';
    for (var i = 0; i < n; i++) {
      var s = document.createElement('div');
      s.className = 'strip';
      s.style.left = (i * sw - 0.5) + 'px';
      s.style.width = (sw + 1) + 'px';
      var delay = '-' + (CONFIG.period - (i / n) * CONFIG.period * 1.2) + 's';
      s.style.animationDuration = CONFIG.period + 's,' + CONFIG.period + 's';
      s.style.animationDelay = delay + ',' + delay;

      var f = document.createElement('i');
      f.style.width = w + 'px';
      f.style.left = (-i * sw) + 'px';
      f.style.background = bg;
      s.appendChild(f);
      box.appendChild(s);
    }
  }

  build();

  // Rebuild when the hero size changes (resize, rotate phone)
  var timer;
  function later() { clearTimeout(timer); timer = setTimeout(build, 200); }
  if ('ResizeObserver' in window) { new ResizeObserver(later).observe(host); }
  else { window.addEventListener('resize', later); }

  // Pause the animation when the hero is not visible (saves battery)
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) {
      box.classList.toggle('is-paused', !e[0].isIntersecting);
    }).observe(host);
  }
})();
