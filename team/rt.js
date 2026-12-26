/* MTB COACH Racing Team – Team-Bereich. Wird per Code-Block auf mtbcoach.de/racingteam eingebunden.
   Texte der Rückseiten hier pflegen (bio, disc, goal, quote). Leere Felder werden nicht angezeigt. */
(function () {
  var B = 'https://racing.mtbcoach.de/team/';
  var riders = [
    { n: 'Takeo', a: 21, img: 'leo.jpg', alt: 'Leo mit Rad im Herbstlaub', bio: 'Takeo ist sein Rennname und sein japanischer Name. Eigentlich heißt er Leopold, kurz Leo. Schon mit zwei Jahren fetzte er auf dem Laufrad herum, mit viereinhalb saß er auf dem Mountainbike. Bei der Deutschen Meisterschaft fuhr er unter die Top 30. Sein Bike ist das Specialized Stumpjumper 15.', disc: 'Enduro', goal: 'Mehrere Rennen fahren, vor allem im europäischen Ausland, und dabei möglichst schnell sein.', quote: '' },
    { n: 'Leon', a: 22, img: 'leon.jpg', alt: 'Leon lächelt in die Kamera', bio: '', disc: '', goal: '', quote: '' },
    { n: 'Louis', a: 16, img: 'louis.jpg', alt: 'Louis mit Rad im Herbstlaub', bio: '', disc: '', goal: '', quote: '' },
    { n: 'Lucie', a: 19, img: '', alt: '', bio: '', disc: '', goal: '', quote: '' },
    { n: 'Philip', a: 17, img: 'philip.jpg', alt: 'Philip mit Rad im Herbstlaub', bio: '', disc: '', goal: '', quote: '' },
    { n: 'Nils', a: 15, img: 'nils.jpg', alt: 'Nils mit Rad im Herbstlaub', bio: '', disc: '', goal: '', quote: '' },
    { n: 'Nynke', a: 17, img: 'nynke.jpg', alt: 'Nynke im pinken Helm', bio: '', disc: '', goal: '', quote: '' },
    { n: 'Jona', a: 18, img: 'jona.jpg', alt: 'Jona mit Rad im Herbstlaub', bio: 'Jona fährt seit sieben Jahren Mountainbike und seit zwei Jahren Enduro-Rennen. Bike: Raaw Madonna V3.', disc: 'Enduro', goal: 'Spaß auf dem Bike haben, möglichst viele Rennen mitnehmen und dabei verletzungsfrei bleiben.', quote: '' }
  ];
  /* Nachwuchsteam: Einträge wie oben ergänzen (nur Vorname, Alter). Solange leer, bleibt der Bereich unsichtbar. */
  var kids = [
    { n: 'Adi', a: '12', img: '', alt: '', disc: 'Downhill', bio: 'Adi ist 12 Jahre alt und fährt seit sieben Jahren Rad. Aktuell sitzt er auf einem Canyon Sender CFR 2027.', goal: 'Erste Erfahrungen im iXS Cup U15 sammeln, im Propain Rookie Cup unter die Top 20 fahren und vor allem jede Menge Spaß haben.', quote: '' },
    { n: 'Moritz', a: '[Alter]', img: '', alt: '' },
    { n: 'Nicolas', a: '[Alter]', img: '', alt: '' },
    { n: 'Mika', a: '[Alter]', img: '', alt: '' },
    { n: 'Max', a: '[Alter]', img: '', alt: '' }
  ];
  var tilt = ['-1.8', '1.2', '-0.8', '1.8'];
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function photo(r) {
    return r.img ? '<img class="rt-ph" loading="lazy" src="' + B + r.img + '" alt="' + esc(r.alt) + '">'
      : '<div class="rt-nop"><b>?</b><span>Foto folgt</span></div>';
  }
  function card(r, i, tag, off) {
    if (tag === 'div' && (r.bio || r.goal)) { tag = 'button'; i = riders.length + i; off = 1; }
    return '<' + tag + ' class="rt-card" style="transform:rotate(' + tilt[(i + off) % 4] + 'deg)"' +
      (tag === 'button' ? ' type="button" data-i="' + i + '" aria-label="' + esc(r.n) + ', ' + r.a + ' Jahre, Karte öffnen"' : '') + '>' +
      photo(r) + '<div class="rt-cap"><div><div class="rt-nm">' + esc(r.n) + '</div><div class="rt-ag">' + r.a + ' Jahre</div></div>' +
      (tag === 'button' ? '<div class="rt-plus" aria-hidden="true">+</div>' : '') + '</div></' + tag + '>';
  }
  var html = '<div class="rt-in"><h2 class="rt-c">Das Team</h2><div class="rt-sub">' + (kids.length ? 'Core-Team und Nachwuchs. Ein Ziel: schneller.' : 'Acht Fahrer. Ein Ziel: schneller.') + '</div>' +
    '<div class="rt-kick">Core-Team</div><div class="rt-grid">' + riders.map(function (r, i) { return card(r, i, 'button', 0); }).join('') + '</div>';
  if (kids.length) {
    html += '<div class="rt-kick" style="margin-top:88px">Nachwuchsteam</div><p class="rt-p">Die nächste Generation, mit dem gleichen Ziel. Hier fahren die Jüngsten im Team.</p>' +
      '<div class="rt-grid">' + kids.map(function (r, i) { return card(r, i, 'div', 1); }).join('') + '</div>';
  }
  html += '<div class="rt-head"><div><div class="rt-kick">Direkt vom Trail</div><h2 style="margin-top:10px">Rennalltag. Ungefiltert.</h2></div>' +
    '<a class="rt-btn" href="https://www.instagram.com/mtbcoach.racingteam/" target="_blank" rel="noopener">@mtbcoach.racingteam folgen</a></div>' +
    '<div class="rt-shots">' +
    '<div style="grid-column:span 5;grid-row:span 2"><img loading="lazy" src="' + B + 'rennalltag-leo.jpg" alt="Leo in der Luft vor Bergkulisse"></div>' +
    '<div style="grid-column:span 7"><img loading="lazy" src="' + B + 'rennalltag-pink.jpg" alt="Fahrerin im pinken Helm fährt schnell durch den Wald"></div>' +
    '<div style="grid-column:span 7"><img loading="lazy" style="object-position:50% 30%" src="' + B + 'rennalltag-leon.jpg" alt="Leon springt auf einem steinigen Hang"></div></div>' +
    '<div class="rt-cta"><h2>Hier fehlt noch dein Logo.</h2><p>Sichtbar auf Trikot, Bike und in jedem Reel. Wir finden gemeinsam das Format, das passt.</p>' +
    '<a class="rt-btn" href="https://racing.mtbcoach.de/?utm_source=mtbcoach&utm_medium=website&utm_campaign=racingteam">Partner werden →</a></div></div>';

  var root = document.getElementById('rt-root');
  if (!root) return;
  root.className = 'rt';
  /* Squarespace-Block auf volle Breite stellen (Fluid Engine gibt nur ein schmales Raster vor) */
  try {
    var sec = root.closest('section');
    if (sec) {
      sec.style.background = '#f5f5f5'; sec.style.minHeight = '0';
      var fe = root.closest('.fluid-engine'); if (fe) { fe.style.display = 'block'; fe.style.padding = '0'; fe.style.minHeight = '0'; }
      var cw = sec.querySelector('.content-wrapper'); if (cw) { cw.style.padding = '0'; }
      var blk = root.closest('.fe-block'); if (blk) { blk.style.gridArea = 'auto'; blk.style.width = '100%'; blk.style.position = 'relative'; }
    }
  } catch (e) {}
  root.innerHTML = html;

  var ov = null, cur = 0, last = null, timer = null;
  var reduced = false; try { reduced = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
  function back(r) {
    return '<div class="rt-bk">MTB COACH Racing Team</div><div class="rt-bn">' + esc(r.n) + '</div><div class="rt-ba">' + r.a + ' Jahre</div><div class="rt-hr"></div>' +
      (r.bio ? '<div class="rt-bio">' + esc(r.bio) + '</div>' : '<div class="rt-bio">Steckbrief folgt.</div>') +
      ((r.disc || r.goal) ? '<div class="rt-kv">' + (r.disc ? '<i>Disziplin:</i> ' + esc(r.disc) + '<br>' : '') + (r.goal ? '<i>Ziel 2027:</i> ' + esc(r.goal) : '') + '</div>' : '') +
      (r.quote ? '<div class="rt-q">' + esc(r.quote) + '</div>' : '');
  }
  function show(i) {
    var all = riders.concat(kids); cur = (i + all.length) % all.length; var r = all[cur];
    ov.querySelector('.rt-fp').classList.remove('on');
    ov.querySelector('.rt-fl').textContent = 'Umdrehen';
    ov.querySelector('.rt-f').innerHTML = (r.img ? '<img src="' + B + r.img + '" alt="' + esc(r.alt) + '">' : '<div class="rt-nop"><b>?</b><span>Foto folgt</span></div>') +
      '<div class="rt-fn"><div class="rt-nm">' + esc(r.n) + '</div><div class="rt-ag">' + r.a + ' Jahre</div></div>';
    ov.querySelector('.rt-b').innerHTML = back(r);
    clearTimeout(timer); timer = setTimeout(flip, reduced ? 0 : 450);
  }
  function flip() {
    var fp = ov.querySelector('.rt-fp'); fp.classList.toggle('on');
    ov.querySelector('.rt-fl').textContent = fp.classList.contains('on') ? 'Zurück zum Foto' : 'Umdrehen';
  }
  function close() { clearTimeout(timer); if (ov) { ov.remove(); ov = null; } document.removeEventListener('keydown', key); if (last) last.focus(); }
  function key(e) { if (e.key === 'Escape') close(); else if (e.key === 'ArrowLeft') show(cur - 1); else if (e.key === 'ArrowRight') show(cur + 1); }
  function open(i, btn) {
    last = btn; if (ov) ov.remove();
    ov = document.createElement('div'); ov.className = 'rt';
    ov.style.cssText = 'background:none;padding:0';
    ov.innerHTML = '<div class="rt-ov" role="dialog" aria-modal="true" aria-label="Fahrerkarte"><div class="rt-bd"></div>' +
      '<button type="button" class="rt-x" aria-label="Schließen">×</button><div class="rt-row">' +
      '<button type="button" class="rt-nv" data-d="-1" aria-label="Vorheriger Fahrer">‹</button><div class="rt-col"><div class="rt-per"><div class="rt-fp"><div class="rt-f"></div><div class="rt-b"></div></div></div>' +
      '<button type="button" class="rt-fl">Umdrehen</button></div><button type="button" class="rt-nv" data-d="1" aria-label="Nächster Fahrer">›</button></div></div>';
    document.body.appendChild(ov);
    ov.querySelector('.rt-bd').onclick = close; ov.querySelector('.rt-x').onclick = close;
    ov.querySelector('.rt-fl').onclick = flip;
    Array.prototype.forEach.call(ov.querySelectorAll('.rt-nv'), function (b) { b.onclick = function () { show(cur + parseInt(b.getAttribute('data-d'), 10)); }; });
    document.addEventListener('keydown', key);
    show(i); ov.querySelector('.rt-x').focus();
  }
  root.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('button[data-i]') : null;
    if (b) open(parseInt(b.getAttribute('data-i'), 10), b);
  });
})();

/* Hero: Überschrift, Text und Kennzahlen als ein Block am unteren Bildrand (ersetzt den alten Absatz) */
(function () {
  var tries = 0;
  function init() {
    try {
      var root = document.getElementById('rt-root');
      var secs = document.querySelectorAll('main section.page-section'), hero = null;
      for (var i = 0; i < secs.length; i++) { if (root && !secs[i].contains(root)) { hero = secs[i]; break; } }
      var blk = null;
      if (hero) { var bl = hero.querySelectorAll('.fe-block'); for (var j = 0; j < bl.length; j++) { if (/Rennteam/.test(bl[j].textContent)) { blk = bl[j]; break; } } }
      if (!hero || !blk) { if (tries++ < 40) setTimeout(init, 250); return; }
      if (hero.querySelector('.rt-hero')) return;
      if (getComputedStyle(hero).position === 'static') hero.style.position = 'relative';
      blk.style.display = 'none';
      var box = document.createElement('div'); box.className = 'rt-hero';
      box.innerHTML = '<div class="rt-hk">Racing Team</div><h1 class="rt-h1">Klein im Team.<br>Groß auf der Stage.</h1>' +
        '<p class="rt-hp">Wir sind ein <span class="rt-ul">kleines Rennteam mit großen Ideen</span> und einer Leidenschaft für’s Racing, egal ob CC, Marathon, Enduro oder DH!</p>' +
        '<div class="rt-stats">' + [['8', 'Racer im Core-Team'], ['15–22', 'Jahre im Core-Team'], ['3', 'Disziplinen, Fokus Enduro'], ['1,6 Mio.', 'Reel-Aufrufe, 70 % von Nicht-Followern']]
          .map(function (x) { return '<div><div class="rt-sn">' + x[0] + '</div><div class="rt-sl">' + x[1] + '</div></div>'; }).join('') + '</div>';
      var sh = document.createElement('div'); sh.className = 'rt-shade'; hero.appendChild(sh);
      hero.appendChild(box);
    } catch (e) {}
  }
  init();
})();

/* Zitat-Band im Footer: nur auf dieser Seite anderes Foto */
(function () {
  var tries = 0;
  function swap() {
    try {
      var f = document.querySelector('footer');
      var img = f && f.querySelector('section .section-background img');
      var sec = img && img.closest('section');
      if (!img || !/LIFE IS TOO SHORT/i.test(sec.textContent)) { if (tries++ < 40) setTimeout(swap, 250); return; }
      if (img.getAttribute('data-rt')) return;
      img.setAttribute('data-rt', '1');
      img.removeAttribute('srcset'); img.removeAttribute('sizes'); img.removeAttribute('data-src'); img.removeAttribute('data-srcset');
      img.src = 'https://racing.mtbcoach.de/team/band.jpg';
      img.style.objectFit = 'cover'; img.style.objectPosition = '20% 50%';
      var sh = document.createElement('div');
      sh.style.cssText = 'position:absolute;inset:0;background:linear-gradient(90deg,rgba(20,20,20,0) 30%,rgba(20,20,20,.72) 100%);pointer-events:none';
      img.parentNode.appendChild(sh);
      var h = [].filter.call(sec.querySelectorAll('h1,h2,h3'), function (x) { return /LIFE IS/i.test(x.textContent); })[0];
      if (h) {
        var sp = h.parentElement, c = sp.parentElement;
        h.textContent = 'Full Commitment.';
        h.style.cssText += ';text-transform:uppercase!important;font-style:italic!important;font-weight:800!important;letter-spacing:-.01em!important;text-align:left!important;font-size:clamp(26px,3.6vw,52px)!important;line-height:1.05!important;white-space:normal!important;word-break:normal!important;overflow-wrap:normal!important;margin:0!important';
        sp.style.cssText += ';display:block!important;width:100%;font-size:inherit!important;white-space:normal!important;word-break:normal!important;overflow-wrap:normal!important';
        c.style.cssText += ';position:absolute!important;right:56px;top:46%;transform:translateY(-50%);width:520px;max-width:calc(100% - 112px);display:block!important;height:auto!important;padding:0!important;z-index:3';
        sec.style.position = 'relative';
      }
    } catch (e) {}
  }
  swap();
})();
