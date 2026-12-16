/* ICONS 4 player: CTH-branded audio list with GA4 play tracking.
   Mount: <div class="icons4-player" data-ep="all|1..5"></div> then load this script. */
(function () {
  var BASE = (document.currentScript && document.currentScript.src) ? document.currentScript.src.replace(/[^/]*$/, 'audio/') : 'audio/';
  var EPISODES = [
    { n: 1, title: '“Our Women & What They Think”: An Ode to Amy Jacques Garvey',
      writer: 'Nambi E. Kelley', performer: 'Gillian Glasco', len: '19:08',
      blurb: 'Amy Jacques Garvey speaks after her husband, Marcus Garvey, is arrested and jailed for fraud.',
      file: 'ICONS4-01-Our-Women-and-What-They-Think.m4a' },
    { n: 2, title: 'A Lady Emblazoned in Gold: Henrietta Vinton Davis',
      writer: 'Nia Latriese', performer: 'Tina Fabrique', len: '16:14',
      blurb: 'A former actress and pillar of the U.N.I.A. movement has returned to Belize.',
      file: 'ICONS4-02-A-Lady-Emblazoned-in-Gold.m4a' },
    { n: 3, title: 'The First Lady of {Negro} Empowerment: Elizabeth Hendrickson – “Fuck Landlords”',
      writer: 'Jes Washington', performer: 'Akyiaa Wilson', len: '15:21',
      blurb: 'A well-known Harlem street corner speaker, active in the Harlem Tenants League in the 1920s.',
      file: 'ICONS4-03-The-First-Lady-of-Negro-Empowerment.m4a' },
    { n: 4, title: 'When They Come Knockin’',
      writer: 'Rudy Bamenga', performer: 'Charles Everett', len: '8:53',
      blurb: 'Charles Everett plays the Jamaican-born poet Claude McKay.',
      file: 'ICONS4-04-When-They-Come-Knockin.m4a' },
    { n: 5, title: '40 Days on 135th with Babs',
      writer: 'Dennis A. Allen II', performer: 'Andy Lucien', len: '14:21',
      blurb: 'Babs reflects on the inspiration of the U.N.I.A. movement and Pan-Africanism.',
      file: 'ICONS4-05-40-Days-on-135th-with-Babs.m4a' }
  ];

  var where = (function () {
    if (window.top === window) return location.hostname;
    try { return 'embed:' + new URL(document.referrer).hostname; } catch (e) { return 'embed:unknown'; }
  })();

  function track(name, ep, extra) {
    var p = { episode_number: ep.n, episode_title: ep.title, player_location: where };
    for (var k in (extra || {})) p[k] = extra[k];
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'icons4_ep' + ep.n + '_' + name, p);
      window.gtag('event', 'icons4_' + name, p);
    }
  }

  function fmt(s) {
    if (!isFinite(s)) return '0:00';
    s = Math.floor(s);
    return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
  }

  var css = '' +
    '.i4p{font-family:inherit;color:#f4ede1;background:#1c0f0f;border:1px solid #5a1d1d;border-radius:6px;overflow:hidden;max-width:760px}' +
    '.i4p *{box-sizing:border-box}' +
    '.i4p-head{display:flex;gap:16px;align-items:center;padding:16px;background:#2a1212;border-bottom:1px solid #5a1d1d}' +
    '.i4p-head img{width:84px;height:84px;object-fit:cover;border-radius:4px;flex:none}' +
    '.i4p-kicker{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#d9a43b;margin:0 0 4px}' +
    '.i4p-show{font-size:20px;line-height:1.2;margin:0;font-weight:700}' +
    '.i4p-ep{display:grid;grid-template-columns:44px 1fr;gap:12px;padding:14px 16px;border-bottom:1px solid #3b1717}' +
    '.i4p-ep:last-child{border-bottom:0}' +
    '.i4p-btn{width:44px;height:44px;border-radius:50%;border:0;background:#d9a43b;color:#1c0f0f;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0}' +
    '.i4p-btn:hover{background:#f0bd52}.i4p-btn:focus-visible{outline:2px solid #fff;outline-offset:2px}' +
    '.i4p-btn svg{width:18px;height:18px;fill:currentColor}' +
    '.i4p-t{font-size:16px;font-weight:700;margin:0 0 2px;line-height:1.3}' +
    '.i4p-n{color:#d9a43b;margin-right:6px}' +
    '.i4p-c{font-size:13px;color:#cbbfae;margin:0 0 4px}' +
    '.i4p-b{font-size:13px;color:#a99d8d;margin:0 0 8px}' +
    '.i4p-bar{display:flex;align-items:center;gap:10px;font-size:12px;color:#cbbfae;font-variant-numeric:tabular-nums}' +
    '.i4p-bar input{flex:1;accent-color:#d9a43b;height:4px}' +
    '.i4p-lock{background:#3b1717;color:#d9a43b;cursor:default}.i4p-lock:hover{background:#3b1717}' +
    '.i4p-soon .i4p-t{color:#cbbfae}.i4p-date{font-size:13px;color:#d9a43b;margin:0;font-weight:700}' +
    '.i4p-foot{padding:10px 16px;font-size:12px;color:#a99d8d;background:#2a1212;border-top:1px solid #5a1d1d}' +
    '.i4p-foot a{color:#d9a43b}';

  var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l14 8-14 8z"/></svg>';
  var CLOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm1 5v5.2l3.6 2.1-.8 1.4L11 13V7h2z"/></svg>';
  var PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';

  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function mount(root) {
    if (!document.getElementById('i4p-css')) {
      var st = document.createElement('style'); st.id = 'i4p-css'; st.textContent = css; document.head.appendChild(st);
    }
    var which = root.getAttribute('data-ep') || 'all';
    var list = which === 'all' ? EPISODES : EPISODES.filter(function (e) { return String(e.n) === which; });
    var html = '<div class="i4p"><div class="i4p-head"><img src="' + BASE + 'ICONS4-cover-1400.jpg" alt="ICONS 4: Significant Immigrants cover art">' +
      '<div><p class="i4p-kicker">The Classical Theatre of Harlem</p><p class="i4p-show">ICONS 4: Significant Immigrants</p></div></div>';
    var STATUS = window.ICONS4_STATUS || {};
    list.forEach(function (e) {
      var s = STATUS[e.n];
      if (s && !s.released) {
        html += '<div class="i4p-ep i4p-soon" data-n="' + e.n + '"><span class="i4p-btn i4p-lock" aria-hidden="true">' + CLOCK + '</span>' +
          '<div><p class="i4p-t"><span class="i4p-n">' + e.n + '.</span>' + esc(e.title) + '</p>' +
          '<p class="i4p-c">Written by ' + esc(e.writer) + ' · Performed by ' + esc(e.performer) + '</p>' +
          '<p class="i4p-date">Coming ' + esc(s.date) + '</p></div></div>';
        return;
      }
      html += '<div class="i4p-ep" data-n="' + e.n + '"><button class="i4p-btn" type="button" aria-label="Play episode ' + e.n + '">' + PLAY + '</button>' +
        '<div><p class="i4p-t"><span class="i4p-n">' + e.n + '.</span>' + esc(e.title) + '</p>' +
        '<p class="i4p-c">Written by ' + esc(e.writer) + ' · Performed by ' + esc(e.performer) + '</p>' +
        '<p class="i4p-b">' + esc(e.blurb) + '</p>' +
        '<div class="i4p-bar"><span class="i4p-cur">0:00</span><input type="range" min="0" max="1000" value="0" aria-label="Seek episode ' + e.n + '"><span class="i4p-len">' + e.len + '</span></div>' +
        '<audio preload="none" src="' + BASE + e.file + '"></audio></div></div>';
    });
    html += '<div class="i4p-foot">Stage directions read by Langston Darby. Produced by The Classical Theatre of Harlem with Venus Radio Theater. <a href="https://www.cthnyc.org" target="_blank" rel="noopener">cthnyc.org</a></div></div>';
    root.innerHTML = html;

    var audios = root.querySelectorAll('audio');
    root.querySelectorAll('.i4p-ep:not(.i4p-soon)').forEach(function (row) {
      var ep = EPISODES[Number(row.getAttribute('data-n')) - 1];
      var a = row.querySelector('audio'), btn = row.querySelector('.i4p-btn'),
          seek = row.querySelector('input'), cur = row.querySelector('.i4p-cur'), len = row.querySelector('.i4p-len');
      var started = false, half = false, done = false, dragging = false;
      btn.addEventListener('click', function () {
        if (a.paused) {
          document.querySelectorAll('.i4p audio').forEach(function (o) { if (o !== a) o.pause(); });
          a.play();
        } else a.pause();
      });
      a.addEventListener('play', function () {
        btn.innerHTML = PAUSE; btn.setAttribute('aria-label', 'Pause episode ' + ep.n);
        if (!started) { started = true; track('play', ep); }
      });
      a.addEventListener('pause', function () { btn.innerHTML = PLAY; btn.setAttribute('aria-label', 'Play episode ' + ep.n); });
      a.addEventListener('loadedmetadata', function () { len.textContent = fmt(a.duration); });
      a.addEventListener('timeupdate', function () {
        if (!dragging && a.duration) seek.value = Math.round(a.currentTime / a.duration * 1000);
        cur.textContent = fmt(a.currentTime);
        if (a.duration) {
          var f = a.currentTime / a.duration;
          if (!half && f >= 0.5) { half = true; track('half', ep); }
          if (!done && f >= 0.95) { done = true; track('complete', ep); }
        }
      });
      seek.addEventListener('input', function () { dragging = true; if (a.duration) cur.textContent = fmt(seek.value / 1000 * a.duration); });
      seek.addEventListener('change', function () {
        dragging = false;
        if (a.duration) a.currentTime = seek.value / 1000 * a.duration;
        else { a.play(); }
      });
    });
  }

  function init() { document.querySelectorAll('.icons4-player:not([data-mounted])').forEach(function (r) { r.setAttribute('data-mounted', '1'); mount(r); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
