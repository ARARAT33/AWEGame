/* AWE Motion Flight — ES5 CLASSIC fallback for browsers without modules/WebGL. */
(function () {
  function startLegacy() {
    if (window.__AWE_LEGACY_STARTED__) return;
    window.__AWE_LEGACY_STARTED__ = true;
    window.__AWE_LEGACY_MODE__ = true;

    var style = document.createElement('style');
    style.type = 'text/css';
    style.appendChild(document.createTextNode(
      '#aweLegacy{position:absolute;z-index:1;top:0;right:0;bottom:0;left:0;width:100%;height:100%;background:#071426;color:#eef8ff;font:16px Arial,sans-serif;text-align:center;overflow:hidden}' +
      '#aweLegacy .top{padding:14px;background:#0b2036;border-bottom:1px solid #31506b}' +
      '#aweLegacy .play{position:relative;width:100%;height:65%;min-height:240px;overflow:hidden;background:linear-gradient(#102e4b,#071426);touch-action:none;cursor:crosshair}' +
      '#aweLegacy .plane{position:absolute;left:50%;top:75%;font-size:42px;transform:translate(-50%,-50%);pointer-events:none}' +
      '#aweLegacy .obj{position:absolute;font-size:28px;transform:translate(-50%,-50%);pointer-events:none}' +
      '#aweLegacy .bar{padding:12px;background:#0b2036}' +
      '#aweLegacy button{padding:12px 18px;margin:5px;border:1px solid #4b7896;border-radius:9px;background:#153653;color:white;font-weight:bold;font-size:16px;cursor:pointer}' +
      '#aweLegacy .hint{font-size:13px;color:#b8d1e3;line-height:1.6;padding:8px}' +
      '#aweLegacy .score{font-weight:bold;color:#63dcff;padding:7px}'
    ));
    (document.head || document.getElementsByTagName('head')[0]).appendChild(style);

    var host = document.getElementById('world') || document.body;
    var oldCanvas = host.getElementsByTagName ? host.getElementsByTagName('canvas') : [];
    for (var ci = 0; ci < oldCanvas.length; ci++) oldCanvas[ci].style.display = 'none';

    var root = document.createElement('div');
    root.id = 'aweLegacy';
    root.innerHTML =
      '<div class="top"><b>AWE MOTION FLIGHT — CLASSIC MODE</b><div class="score" id="aweLegacyScore">Միավորներ՝ 0</div></div>' +
      '<div class="play" id="aweLegacyPlay"><div class="plane" id="aweLegacyPlane">✈</div></div>' +
      '<div class="bar"><button type="button" id="aweLeft">◀ Ձախ</button><button type="button" id="aweStart">Սկսել / Նորից</button><button type="button" id="aweRight">Աջ ▶</button></div>' +
      '<div class="hint">CLASSIC համատեղելի ռեժիմ։ Մկնիկը շարժիր խաղադաշտում կամ օգտագործիր ← → ↑ ↓ / W A S D։ Հպումով՝ սահեցրու ինքնաթիռը։ Տեսախցիկ կամ 3D արագացուցիչ պետք չէ։</div>';
    host.appendChild(root);

    var modal = document.getElementById('modal');
    var controls = document.getElementById('controls');
    var cameraStage = document.getElementById('cameraStage');
    var hint = document.getElementById('hint');
    var banner = document.getElementById('banner');
    if (modal) modal.style.display = 'none';
    if (controls) controls.style.display = 'none';
    if (cameraStage) cameraStage.style.display = 'none';
    if (hint) hint.style.display = 'none';
    if (banner) banner.style.display = 'none';

    var play = document.getElementById('aweLegacyPlay');
    var plane = document.getElementById('aweLegacyPlane');
    var scoreEl = document.getElementById('aweLegacyScore');
    var x = 50, y = 75, score = 0, running = false, keys = {}, objects = [], tick = 0, timer = null;

    function pos() {
      plane.style.left = x + '%';
      plane.style.top = y + '%';
    }
    function pointer(e) {
      var r = play.getBoundingClientRect();
      if (!r.width || !r.height) return;
      x = Math.max(5, Math.min(95, (e.clientX - r.left) / r.width * 100));
      y = Math.max(18, Math.min(92, (e.clientY - r.top) / r.height * 100));
      pos();
    }
    play.onmousemove = function (e) { pointer(e); };
    play.onmousedown = function (e) { pointer(e); };
    play.ontouchstart = function (e) {
      if (e.touches && e.touches[0]) pointer(e.touches[0]);
      if (e.preventDefault) e.preventDefault();
    };
    play.ontouchmove = function (e) {
      if (e.touches && e.touches[0]) pointer(e.touches[0]);
      if (e.preventDefault) e.preventDefault();
    };

    function spawn() {
      var o = document.createElement('div');
      o.className = 'obj';
      o.innerHTML = Math.random() > 0.48 ? '⭕' : '☄';
      o.style.left = (8 + Math.random() * 84) + '%';
      o.style.top = '-8%';
      play.appendChild(o);
      objects.push({ el: o, y: -8, x: parseFloat(o.style.left), ring: o.innerHTML === '⭕' });
    }
    function step() {
      if (!running) return;
      if (keys[37] || keys[65]) x -= 3;
      if (keys[39] || keys[68]) x += 3;
      if (keys[38] || keys[87]) y -= 2;
      if (keys[40] || keys[83]) y += 2;
      x = Math.max(5, Math.min(95, x));
      y = Math.max(18, Math.min(92, y));
      pos();
      tick++;
      if (tick % 22 === 0) spawn();
      for (var i = objects.length - 1; i >= 0; i--) {
        var o = objects[i];
        o.y += 1.7;
        o.el.style.top = o.y + '%';
        if (o.y > y - 4 && o.y < y + 5 && Math.abs(o.x - x) < 8) {
          if (o.ring) score += 10;
          else score = Math.max(0, score - 5);
          scoreEl.innerHTML = 'Միավորներ՝ ' + score;
          if (o.el.parentNode) play.removeChild(o.el);
          objects.splice(i, 1);
        } else if (o.y > 108) {
          if (o.el.parentNode) play.removeChild(o.el);
          objects.splice(i, 1);
        }
      }
    }
    function begin() {
      for (var i = 0; i < objects.length; i++) {
        if (objects[i].el.parentNode) play.removeChild(objects[i].el);
      }
      objects = [];
      x = 50; y = 75; score = 0; tick = 0;
      scoreEl.innerHTML = 'Միավորներ՝ 0';
      pos();
      running = true;
      if (timer) window.clearInterval(timer);
      timer = window.setInterval(step, 55);
    }
    function bind(id, key) {
      var b = document.getElementById(id);
      b.onmousedown = function () { keys[key] = true; };
      b.onmouseup = b.onmouseleave = function () { keys[key] = false; };
      b.ontouchstart = function (e) {
        keys[key] = true;
        if (e.preventDefault) e.preventDefault();
      };
      b.ontouchend = function () { keys[key] = false; };
    }
    bind('aweLeft', 37);
    bind('aweRight', 39);
    document.getElementById('aweStart').onclick = begin;
    if (document.addEventListener) {
      document.addEventListener('keydown', function (e) {
        var k = e.keyCode || e.which;
        keys[k] = true;
        if (k >= 37 && k <= 40 && e.preventDefault) e.preventDefault();
      });
      document.addEventListener('keyup', function (e) { keys[e.keyCode || e.which] = false; });
    } else {
      document.onkeydown = function (e) { e = e || window.event; keys[e.keyCode || e.which] = true; };
      document.onkeyup = function (e) { e = e || window.event; keys[e.keyCode || e.which] = false; };
    }
    begin();
  }

  window.__AWE_START_LEGACY__ = startLegacy;
  var probe = document.createElement('script');
  var modules = 'noModule' in probe;
  var gl = null;
  try {
    var c = document.createElement('canvas');
    gl = c.getContext && (c.getContext('webgl2') || c.getContext('webgl') || c.getContext('experimental-webgl'));
  } catch (e) {}
  if (!modules || !gl) {
    if (document.readyState === 'loading' && document.addEventListener) {
      document.addEventListener('DOMContentLoaded', startLegacy);
    } else {
      startLegacy();
    }
  }
}());
