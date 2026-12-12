/* Guided cursor: a dot that turns into a labelled circle (Scroll, Hover, Read, View, Open) */
(function () {
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  var reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var c = document.createElement('div'); c.className = 'cur'; c.innerHTML = '<span></span>'; document.body.appendChild(c);
  var t = c.firstChild, x = -100, y = -100, tx = -100, ty = -100, label = '', idle = 0, shown = false, moved = false, hintOn = false;
  document.documentElement.classList.add('has-cur');
  function set(l) { if (l === label) return; label = l; t.textContent = l; c.classList.toggle('lab', !!l); }
  function loop() { x += (tx - x) * (reduce ? 1 : 0.22); y += (ty - y) * (reduce ? 1 : 0.22); c.style.transform = 'translate(' + x + 'px,' + y + 'px)'; requestAnimationFrame(loop); }
  addEventListener('mousemove', function (e) {
    tx = e.clientX; ty = e.clientY; if (!shown) { x = tx; y = ty; shown = true; c.classList.add('on'); }
    moved = true; idle = 0; if (hintOn) { hintOn = false; }
    var el = e.target.closest && e.target.closest('[data-cursor]');
    var tag = e.target.closest && e.target.closest('a,button,summary,input,textarea,select,label');
    if (el) { set(el.getAttribute('data-cursor')); c.classList.remove('ring'); }
    else { if (!hintOn) set(''); c.classList.toggle('ring', !!tag); }
    var txt = e.target.closest && e.target.closest('input,textarea,select');
    c.classList.toggle('off', !!txt);
  }, { passive: true });
  document.addEventListener('mouseleave', function () { c.classList.remove('on'); shown = false; });
  addEventListener('scroll', function () { idle = 0; if (hintOn) { hintOn = false; set(''); } }, { passive: true });
  /* Interval hints: after a pause, nudge the visitor to scroll (near the top) */
  setInterval(function () {
    idle++;
    if (!shown || !moved) return;
    if (idle === 3 && scrollY < 240) { hintOn = true; set('Scroll'); c.classList.remove('ring'); }
    else if (idle === 6 && hintOn) { hintOn = false; set(''); }
  }, 1000);
  loop();
})();
