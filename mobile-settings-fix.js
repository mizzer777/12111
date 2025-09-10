
// mobile-settings-fix.js (updated): keep settings button in header on mobile
(function(){
  'use strict';
  const MOBILE_Q = '(max-width: 640px)';
  const mq = window.matchMedia(MOBILE_Q);

  function ensureBtn(){
    let btn = document.getElementById('settingsBtn');
    if(!btn){
      btn = document.createElement('button');
      btn.id = 'settingsBtn';
      btn.className = 'mini icon';
      btn.type = 'button';
      btn.title = 'Настройки';
      btn.setAttribute('aria-haspopup','dialog');
      btn.setAttribute('aria-controls','settingsPanel');
      btn.textContent = '⚙️';
    }
    return btn;
  }

  function placeInHeader(){
    const btn = ensureBtn();
    const nav = document.querySelector('.topbar .nav');
    if (nav && btn.parentElement !== nav){
      nav.appendChild(btn);
    }
    btn.classList.remove('floating-settings');
  }

  function apply(){
    // Always keep in header on mobile; desktop unaffected
    if (mq.matches) placeInHeader();
  }

  mq.addEventListener('change', apply);
  window.addEventListener('DOMContentLoaded', apply);
  setTimeout(apply, 0);
})();
