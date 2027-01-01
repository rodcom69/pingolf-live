// DPC NYE TV party burst (Rodney 2026-12-31): fireworks and a greeting over the #tv board, at random moments.
(function(){
  if (!/tv/i.test(location.hash) || new URLSearchParams(location.search).get('e') !== 'dpc') return;
  var SHOW_MS = 4000, COLORS = ['#ffd54a', '#ff4d6d', '#4ad7ff', '#7cff6b', '#c58bff', '#ff9f1c', '#ffffff'];
  var css = document.createElement('style');
  css.textContent = '#nye{position:fixed;inset:0;z-index:999;pointer-events:none;display:flex;align-items:center;justify-content:center;background:rgba(5,4,16,.86);animation:nyeFade ' + SHOW_MS + 'ms ease forwards}' +
    '#nye canvas{position:absolute;inset:0;width:100%;height:100%}' +
    '#nye .msg{position:relative;text-align:center;font-family:Teko,Impact,sans-serif;font-weight:700;line-height:1;animation:nyeBoom .9s cubic-bezier(.2,1.6,.35,1) both}' +
    '#nye .a{font-size:8vw;color:#fff;text-shadow:0 0 1.2vw #4ad7ff,0 0 3vw #c58bff}' +
    '#nye .b{font-size:11.5vw;color:#ffd54a;text-shadow:0 0 1.2vw #ff9f1c,0 0 3.5vw #ff4d6d;white-space:nowrap}' +
    '@keyframes nyeBoom{from{transform:scale(.1) rotate(-8deg);opacity:0}to{transform:scale(1) rotate(0);opacity:1}}' +
    '@keyframes nyeFade{0%{opacity:0}6%{opacity:1}90%{opacity:1}100%{opacity:0}}';
  document.head.appendChild(css);
  function rand(a, b){ return a + Math.random() * (b - a); }
  // The two greetings take turns: [white line, big gold line].
  var MESSAGES = [['Welcome to DPC2', 'Happy New Year!!!'], ['Still time to get your', 'Pingolf holes in!!!!']], turn = 0;
  function show(){
    if (document.getElementById('nye')) return;  // never two at once
    var lines = MESSAGES[turn++ % MESSAGES.length];
    var box = document.createElement('div'); box.id = 'nye';
    var cv = document.createElement('canvas'), msg = document.createElement('div'); msg.className = 'msg';
    [['a', lines[0]], ['b', lines[1]]].forEach(function(l){ var d = document.createElement('div'); d.className = l[0]; d.textContent = l[1]; msg.appendChild(d); });
    box.appendChild(cv); box.appendChild(msg); document.body.appendChild(box);
    var w = cv.width = window.innerWidth, h = cv.height = window.innerHeight, g = cv.getContext('2d'), parts = [], on = true;
    function burst(){
      var x = rand(w * .08, w * .92), y = rand(h * .08, h * .75), c = COLORS[Math.floor(rand(0, COLORS.length))], s = w / 260;
      for (var i = 0; i < 70; i++) { var t = i / 70 * Math.PI * 2, v = rand(.35, 1) * s; parts.push({x: x, y: y, vx: Math.cos(t) * v, vy: Math.sin(t) * v, life: 1, c: c}); }
    }
    for (var k = 0; k < 4; k++) burst();
    var timer = setInterval(burst, 320);
    (function frame(){
      if (!on) return;
      g.clearRect(0, 0, w, h);
      parts = parts.filter(function(p){ return p.life > 0; });
      parts.forEach(function(p){
        p.x += p.vx; p.y += p.vy; p.vy += w / 26000; p.vx *= .985; p.vy *= .985; p.life -= .013;
        g.globalAlpha = Math.max(p.life, 0); g.strokeStyle = p.c; g.lineWidth = w / 420; g.lineCap = 'round';
        g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - p.vx * 3, p.y - p.vy * 3); g.stroke();
      });
      requestAnimationFrame(frame);
    })();
    setTimeout(function(){ on = false; clearInterval(timer); box.remove(); }, SHOW_MS);
  }
  // Quick interruptions, so the scores stay up most of the time: 4 seconds, then 45 to 75 seconds of board.
  function later(ms){ setTimeout(function(){ show(); later(SHOW_MS + rand(45000, 75000)); }, ms); }
  window.nyeShow = show;
  later(8000);
})();
