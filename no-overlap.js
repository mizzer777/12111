
// no-overlap.js — ensure buttons never cover each other
(function(){
  'use strict';
  const MOBILE = window.matchMedia('(max-width: 640px)');
  const PADDING = 6;

  function rect(el){
    const r = el.getBoundingClientRect();
    return {left:r.left, top:r.top, right:r.right, bottom:r.bottom, width:r.width, height:r.height};
  }
  function intersects(a,b, pad=PADDING){
    return !(a.right + pad < b.left || a.left - pad > b.right || a.bottom + pad < b.top || a.top - pad > b.bottom);
  }
  function clamp(v, min, max){ return Math.max(min, Math.min(max, v)); }

  function placeFab(){
    if (!MOBILE.matches) return; // desktop uses header button
    const fab = document.getElementById('settingsFab');
    if (!fab) return;

    // Reset to defaults
    document.documentElement.style.setProperty('--fab-top', '');
    document.documentElement.style.setProperty('--fab-right', '');

    const othersSel = [
      'button[data-role="stop"]',
      '#nextBtn',
      '#resetBtn',
      '#autoBtn',
      '.func-badge',
      '.topbar .nav .mini' // hidden on mobile but keep as safety
    ];
    const others = othersSel.map(s=>Array.from(document.querySelectorAll(s))).flat().filter(el=>el && el.offsetParent !== null);

    // If nothing else is visible, nothing to do
    if (others.length === 0) return;

    // Try to resolve overlaps by nudging left, then down
    let rightPx = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--fab-right')) || 72;
    let topPx   = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--fab-top')) || 10;
    let iter = 0, maxIter = 80;
    const stepX = 8, stepY = 10;
    const vw = Math.max(document.documentElement.clientWidth, window.innerWidth || 0);
    const vh = Math.max(document.documentElement.clientHeight, window.innerHeight || 0);

    function setPos(){
      document.documentElement.style.setProperty('--fab-right', rightPx + 'px');
      document.documentElement.style.setProperty('--fab-top', topPx + 'px');
    }
    setPos();

    function anyOverlap(){
      const Rfab = rect(fab);
      for (const el of others){
        const R = rect(el);
        if (intersects(Rfab, R)) return true;
      }
      return false;
    }

    while (anyOverlap() && iter++ < maxIter){
      // Prefer moving left within viewport
      rightPx = clamp(rightPx + stepX, 0, Math.max(0, vw - 36)); // 36 is min width
      setPos();
      if (!anyOverlap()) break;

      // If still overlapping, move a bit down too
      topPx = clamp(topPx + stepY, 6, Math.max(6, vh - 120)); // keep above footer
      setPos();
    }
  }

  const run = ()=> window.requestAnimationFrame(placeFab);

  window.addEventListener('resize', run);
  window.addEventListener('orientationchange', run);
  window.addEventListener('DOMContentLoaded', run);
  setTimeout(run, 0);
  setTimeout(run, 300);
  window.addEventListener('onmind:render', run);
  window.addEventListener('onmind:settings-change', run);
})();
