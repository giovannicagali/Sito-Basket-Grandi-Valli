// ==========================================================================
// DECORAZIONI E ANIMAZIONI NATALIZIE — Basket Grandi Valli (BGV)
// Gestisce: banner auguri, filo di luci, cappellino logo, nevicata su Canvas
// ==========================================================================

(function () {
  document.addEventListener('DOMContentLoaded', function () {
    var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var snowEnabled = localStorage.getItem('bgv_xmas_snow') !== 'off' && !reducedMotion;

    // 1. Banner auguri in cima alla pagina
    var header = document.querySelector('.site-header');
    if (header && !document.querySelector('.xmas-banner')) {
      var banner = document.createElement('div');
      banner.className = 'xmas-banner';
      banner.innerHTML =
        '<span class="xmas-badge">Buone Feste</span>' +
        'Basket Grandi Valli augura a giocatori, famiglie e tifosi un Buon Natale e un felice Anno Nuovo! 🏀🎄';
      header.parentNode.insertBefore(banner, header);
    }

    // 2. Cappellino di Babbo Natale sul logo nella navbar
    var brand = document.querySelector('.site-header .brand');
    if (brand && !brand.querySelector('.xmas-santa-hat')) {
      var hat = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      hat.setAttribute('viewBox', '0 0 64 64');
      hat.setAttribute('class', 'xmas-santa-hat');
      hat.setAttribute('aria-hidden', 'true');
      hat.innerHTML =
        '<path d="M12 44 C14 20, 36 10, 52 22 C44 24, 38 30, 38 44 Z" fill="#E0521E"/>' +
        '<path d="M12 44 C16 24, 34 15, 48 22" fill="none" stroke="#B8400F" stroke-width="2"/>' +
        '<rect x="8" y="41" width="34" height="9" rx="4.5" fill="#FFFFFF"/>' +
        '<circle cx="53" cy="23" r="5.5" fill="#FFFFFF"/>';
      brand.appendChild(hat);
    }

    // 3. Filo di lucine natalizie sotto l'header
    if (header && !header.querySelector('.xmas-lights-bar')) {
      var lightsBar = document.createElement('div');
      lightsBar.className = 'xmas-lights-bar';
      lightsBar.setAttribute('aria-hidden', 'true');
      var wire = document.createElement('div');
      wire.className = 'xmas-lights-wire';
      var bulbCount = Math.max(18, Math.floor(window.innerWidth / 48));
      for (var i = 0; i < bulbCount; i++) {
        var bulb = document.createElement('span');
        bulb.className = 'xmas-bulb';
        wire.appendChild(bulb);
      }
      lightsBar.appendChild(wire);
      header.appendChild(lightsBar);
    }

    // 4. Canvas nevicata leggera (fiocchi di neve + qualche mini pallone da basket natalizio)
    var canvas = document.createElement('canvas');
    canvas.id = 'bgv-snow-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);

    var ctx = canvas.getContext('2d');
    var width = (canvas.width = window.innerWidth);
    var height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', function () {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    var flakeCount = Math.min(55, Math.floor(width / 24));
    var flakes = [];

    function createFlake(initialY) {
      return {
        x: Math.random() * width,
        y: initialY ? Math.random() * height : -10,
        r: Math.random() * 2.6 + 1.2,
        speedY: Math.random() * 0.9 + 0.45,
        speedX: Math.random() * 0.5 - 0.25,
        drift: Math.random() * Math.PI * 2,
        opacity: Math.random() * 0.55 + 0.25,
        isGold: Math.random() < 0.18 // 18% scintille dorate/arancio BGV
      };
    }

    for (var j = 0; j < flakeCount; j++) {
      flakes.push(createFlake(true));
    }

    var animId = null;
    function renderSnow() {
      ctx.clearRect(0, 0, width, height);
      if (!snowEnabled) return;

      for (var k = 0; k < flakes.length; k++) {
        var f = flakes[k];
        f.drift += 0.015;
        f.y += f.speedY;
        f.x += f.speedX + Math.sin(f.drift) * 0.3;

        if (f.y > height + 10) {
          flakes[k] = createFlake(false);
        }
        if (f.x > width + 10) f.x = -10;
        if (f.x < -10) f.x = width + 10;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = f.isGold
          ? 'rgba(243, 146, 40, ' + f.opacity + ')'
          : 'rgba(255, 255, 255, ' + f.opacity + ')';
        ctx.fill();
      }
      animId = requestAnimationFrame(renderSnow);
    }

    // 5. Pulsante discreto in basso a destra per attivare/disattivare la neve
    if (!reducedMotion) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'xmas-toggle-btn' + (snowEnabled ? '' : ' is-off');
      btn.setAttribute('aria-label', 'Attiva o disattiva la neve natalizia');
      btn.innerHTML = snowEnabled ? '❄️ Neve: ON' : '❄️ Neve: OFF';

      btn.addEventListener('click', function () {
        snowEnabled = !snowEnabled;
        localStorage.setItem('bgv_xmas_snow', snowEnabled ? 'on' : 'off');
        btn.classList.toggle('is-off', !snowEnabled);
        btn.innerHTML = snowEnabled ? '❄️ Neve: ON' : '❄️ Neve: OFF';
        if (snowEnabled) {
          renderSnow();
        } else {
          if (animId) cancelAnimationFrame(animId);
          ctx.clearRect(0, 0, width, height);
        }
      });

      document.body.appendChild(btn);
    }

    if (snowEnabled) {
      renderSnow();
    }
  });
})();
