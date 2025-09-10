(function(){
  'use strict';
  const DATA = {"roots": [{"root": "water", "pos": "noun", "topic": ["food", "cafe"], "A": {"word": "water", "translation": "вода", "ipa": "/ˈwɔːtər/"}, "B": [{"phrase": "still water", "translation": "вода без газа"}, {"phrase": "a glass of water", "translation": "стакан воды"}, {"phrase": "water bottle", "translation": "бутылка воды"}], "C": [{"sentence": "Could I get a glass of water, please?", "translation": "Можно стакан воды, пожалуйста?"}, {"sentence": "I always carry a water bottle.", "translation": "Я всегда ношу бутылку воды."}], "DIALOG": [{"who": "🧑‍✈️ таксист", "en": "Would you like some water?", "ru": "Хотите воды?"}, {"who": "🧑‍🦳 пассажир", "en": "Yes, please.", "ru": "Да, пожалуйста."}, {"who": "🧑‍✈️ таксист", "en": "Still or sparkling?", "ru": "Без газа или с газом?"}], "QA": [{"q": "Would you like some water?", "a": "Yes, please."}, {"q": "Still or sparkling water?", "a": "Still, please."}], "RAYS": {"q": ["Could I have a glass of water, please?", "Could I have a glass of water, please?", "Could I have a glass of water, please?", "Could I have a glass of water, please?", "Could I have a glass of water, please?", "Could I have a glass of water, please?", "Could I have a glass of water, please?", "Could I have a glass of water, please?", "Could I have a glass of water, please?", "Could I have a glass of water, please?"], "a": ["Of course. I'll bring it right away.", "Of course. I'll bring it right away.", "Of course. I'll bring it right away.", "Of course. I'll bring it right away.", "Of course. I'll bring it right away.", "Of course. I'll bring it right away.", "Of course. I'll bring it right away.", "Of course. I'll bring it right away.", "Of course. I'll bring it right away.", "Of course. I'll bring it right away."]}}, {"root": "buy", "pos": "verb", "topic": ["shop"], "A": {"word": "buy", "translation": "покупать", "ipa": "/baɪ/"}, "B": [{"phrase": "buy food", "translation": "покупать еду"}, {"phrase": "buy a ticket", "translation": "купить билет"}, {"phrase": "buy online", "translation": "покупать онлайн"}], "C": [{"sentence": "I want to buy a ticket.", "translation": "Я хочу купить билет."}, {"sentence": "We can buy food later.", "translation": "Мы можем купить еду позже."}], "DIALOG": [{"who": "🛍️ продавец", "en": "Can I help you buy something?", "ru": "Могу помочь с покупкой?"}, {"who": "🧑 покупатель", "en": "I want to buy a ticket.", "ru": "Я хочу купить билет."}, {"who": "🛍️ продавец", "en": "Right this way.", "ru": "Пожалуйста, сюда."}], "QA": [{"q": "What do you want to buy?", "a": "A ticket."}, {"q": "Can you buy online?", "a": "Yes."}], "RAYS": {"q": ["Can I buy a ticket?", "Can I buy a ticket?", "Can I buy a ticket?", "Can I buy a ticket?", "Can I buy a ticket?", "Can I buy a ticket?", "Can I buy a ticket?", "Can I buy a ticket?", "Can I buy a ticket?", "Can I buy a ticket?"], "a": ["Yes, you can.", "Yes, you can.", "Yes, you can.", "Yes, you can.", "Yes, you can.", "Yes, you can.", "Yes, you can.", "Yes, you can.", "Yes, you can.", "Yes, you can."]}}, {"root": "go", "pos": "verb", "topic": ["transport"], "A": {"word": "go", "translation": "идти / ехать", "ipa": "/ɡoʊ/"}, "B": [{"phrase": "go home", "translation": "идти домой"}, {"phrase": "go by bus", "translation": "ехать на автобусе"}, {"phrase": "go out", "translation": "выходить в город"}], "C": [{"sentence": "Let's go home now.", "translation": "Давай пойдём домой."}, {"sentence": "We can go by bus.", "translation": "Мы можем поехать на автобусе."}], "DIALOG": [{"who": "🚕 таксист", "en": "Where do you want to go?", "ru": "Куда хотите поехать?"}, {"who": "🧑 пассажир", "en": "I want to go home.", "ru": "Хочу поехать домой."}], "QA": [{"q": "How do you go to work?", "a": "By bus."}, {"q": "When do we go?", "a": "Now."}], "RAYS": {"q": ["Where do you go?", "Where do you go?", "Where do you go?", "Where do you go?", "Where do you go?", "Where do you go?", "Where do you go?", "Where do you go?", "Where do you go?", "Where do you go?"], "a": ["I go home.", "I go home.", "I go home.", "I go home.", "I go home.", "I go home.", "I go home.", "I go home.", "I go home.", "I go home."]}}, {"root": "help", "pos": "verb", "topic": ["service"], "A": {"word": "help", "translation": "помогать", "ipa": "/hɛlp/"}, "B": [{"phrase": "help me", "translation": "помоги мне"}, {"phrase": "help with bags", "translation": "помочь с сумками"}, {"phrase": "help a customer", "translation": "помочь клиенту"}], "C": [{"sentence": "Could you help me, please?", "translation": "Не могли бы вы мне помочь?"}, {"sentence": "I can help a customer now.", "translation": "Я могу помочь клиенту сейчас."}], "DIALOG": [{"who": "👩‍🍳 официантка", "en": "Can I help you?", "ru": "Могу я вам помочь?"}, {"who": "🧑 гость", "en": "Yes, I need a menu.", "ru": "Да, мне нужно меню."}], "QA": [{"q": "Can you help me?", "a": "Sure."}, {"q": "Who can help?", "a": "I can."}], "RAYS": {"q": ["Can you help me?", "Can you help me?", "Can you help me?", "Can you help me?", "Can you help me?", "Can you help me?", "Can you help me?", "Can you help me?", "Can you help me?", "Can you help me?"], "a": ["Sure, no problem.", "Sure, no problem.", "Sure, no problem.", "Sure, no problem.", "Sure, no problem.", "Sure, no problem.", "Sure, no problem.", "Sure, no problem.", "Sure, no problem.", "Sure, no problem."]}}, {"root": "table", "pos": "noun", "topic": ["cafe"], "A": {"word": "table", "translation": "стол", "ipa": "/ˈteɪbəl/"}, "B": [{"phrase": "book a table", "translation": "забронировать стол"}, {"phrase": "table for two", "translation": "столик на двоих"}, {"phrase": "clean the table", "translation": "протереть стол"}], "C": [{"sentence": "We have a table for two.", "translation": "У нас есть столик на двоих."}, {"sentence": "Please clean the table.", "translation": "Пожалуйста, протрите стол."}], "DIALOG": [{"who": "🧑‍🍳 администратор", "en": "Do you have a table for two?", "ru": "У вас есть столик на двоих?"}, {"who": "🧑 гость", "en": "Yes, we booked a table.", "ru": "Да, мы бронировали стол."}], "QA": [{"q": "Do you have a table?", "a": "Yes."}, {"q": "Table for how many?", "a": "For two."}], "RAYS": {"q": ["Do you have a table?", "Do you have a table?", "Do you have a table?", "Do you have a table?", "Do you have a table?", "Do you have a table?", "Do you have a table?", "Do you have a table?", "Do you have a table?", "Do you have a table?"], "a": ["Yes, this way.", "Yes, this way.", "Yes, this way.", "Yes, this way.", "Yes, this way.", "Yes, this way.", "Yes, this way.", "Yes, this way.", "Yes, this way.", "Yes, this way."]}}]};
  const roots = DATA.roots;

  

  /*───────────────────────────────────────────────────────────
    CONFIG (single source of truth for tunables)
  ───────────────────────────────────────────────────────────*/
  const CONFIG = {
    defaultSpeedMs: 1000,   // 1x
    storageKey: 'onmindSettings'
  };
// State
  /** Index of current root item */

  let rootIdx = 0;     // index in roots
  let func = 'F1';     // 'F1' | 'F2' | 'F3' | 'F4'
  let stage = 'A';     // for F1: 'A'|'B'|'C'
  let bIdx = 0;
  let cIdx = 0;
  let qaIdx = 0;       // for F3 (question index)
  let rayIdx = 0;      // for F4 (pair index)
  let rayPhase = 'Q';
  // ── Runtime flags (no UI coupling) ────────────────────────
  let auto = false;
  let timer = null;
  let busy = false;              // prevents double Next()
  let speedMs = CONFIG.defaultSpeedMs;
  let mode = 'en_tr_ipa';
  let shownCount = 0;

  // Restore persisted settings
  try {
    const saved = JSON.parse(localStorage.getItem(CONFIG.storageKey) || '{}');
    if (saved.speedMs) speedMs = saved.speedMs;
    if (saved.mode) mode = saved.mode;
  } catch(e) {}

  function saveSettings() {
    localStorage.setItem(CONFIG.storageKey, JSON.stringify({ speedMs, mode }));
  }
  // 'Q' or 'A'

  let auto = false;
  let timer = null;
  const stepDelay = 2600;
  const ttsEnabled = true;

  // Refs
  /*───────────────────────────────────────────────────────────
  DOM (single place for all refs)
──────────────────────────────────────────────────────────*/
  const $main = document.getElementById('main');
  const $history = document.getElementById('historyList');
  const $auto = document.getElementById('autoBtn');
  const $reset = document.getElementById('resetBtn');
  const $next = document.getElementById('nextBtn');

  // Nav buttons
  document.querySelectorAll('.nav .mini').forEach(btn => {
    btn.addEventListener('click', () => {
      func = btn.dataset.go;
      // reset internal indices for clarity
      stage = 'A'; bIdx = 0; cIdx = 0; qaIdx = 0; rayIdx = 0; rayPhase = 'Q';
      render();
    });
  });

  // Helpers
  function currentRoot() { return roots[rootIdx]; }
  function highlightRoot(text, root) {
    const re = new RegExp('(' + root.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'i');
    return text.replace(re, '<span class="highlight-root">$1</span>');
  }
  function guessVerb(phrase) { return phrase.split(/\s+/)[0]; }
  function highlightVerb(phrase, verb) {
    const re = new RegExp('(^|\\b)(' + verb.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(\\b|$)', 'i');
    return phrase.replace(re, (m,p1,core,p3)=> `${p1}<span class="verb">${core}</span>${p3}`);
  }
  function stripHTML(html) { const tmp = document.createElement('div'); tmp.innerHTML = html; return tmp.textContent || tmp.innerText || ''; }

  // TTS
  function speakSequence(texts, langs) {
    if (!ttsEnabled) return;
    const synth = window.speechSynthesis; if (!synth) return;
    synth.cancel();
    let i = 0;
    function step() {
      if (i >= texts.length) return;
      const u = new SpeechSynthesisUtterance(texts[i]);
      const lang = langs[i];
      u.lang = lang === 'en' ? 'en-US' : 'ru-RU';
      u.rate = 1;
      u.onend = () => { i++; step(); };
      synth.speak(u);
    }
    step();
  }

  // History
  function pushHistory(root) {
    const li = document.createElement('li');
    li.className = 'history-item';
    li.innerHTML = `
      <div class="root">${root.root}</div>
      <div class="mini">A: ${root.A.word}</div>
      <div class="mini">B: ${root.B.map(x=>x.phrase).join(' · ')}</div>
      <div class="mini">C: ${root.C.map(x=>x.sentence).join(' · ')}</div>
    `;
    $history.prepend(li);
    while ($history.children.length > 5) $history.removeChild($history.lastChild);
  }

  // Render per function
  function renderF1() {
    const r = currentRoot();
    let html = `
      <div class="stage-indicator">Функция 1 — Лестница (${
        stage === 'A' ? 'Этап A — СЛОВО (1/3)' : stage === 'B' ? 'Этап B — СЛОВОСОЧЕТАНИЯ (2/3)' : 'Этап C — ПРЕДЛОЖЕНИЯ (3/3)'
      })</div>
      <div style="text-align:center;"><span class="tag">ROOT: ${r.root}</span></div>
    `;
    if (stage === 'A') {
      html += `
        <div class="en" id="enText">${r.A.word}</div>
        <div class="sub">
          <div class="trans" id="translation">${r.A.translation}</div>
          <div class="ipa" id="ipa">${r.A.ipa || ''}</div>
        </div>
      `;
      $main.innerHTML = html;
      speakSequence([r.A.word, r.A.translation, r.A.word, r.A.word], ['en','ru','en','en']);
    } else if (stage === 'B') {
      const item = r.B[bIdx];
      html += `
        <div class="en" id="enText">${highlightVerb(item.phrase, guessVerb(item.phrase))}</div>
        <div class="sub"><div class="trans" id="translation">${item.translation}</div></div>
      `;
      $main.innerHTML = html;
      const clean = stripHTML(item.phrase);
      speakSequence([clean, item.translation, clean], ['en','ru','en']);
    } else {
      const item = r.C[cIdx];
      html += `
        <div class="en" id="enText">${highlightRoot(item.sentence, r.root)}</div>
        <div class="sub"><div class="trans" id="translation">${item.translation}</div></div>
      `;
      $main.innerHTML = html;
      const clean = stripHTML(item.sentence);
      speakSequence([clean, item.translation, clean], ['en','ru','en']);
    }
  }

  function renderF2() {
    const r = currentRoot();
    const reps = r.DIALOG;
    let html = `
      <div class="stage-indicator">Функция 2 — Диалог</div>
      <div style="text-align:center;"><span class="tag">ROOT: ${r.root}</span></div>
    `;
    reps.forEach((rep, i) => {
      html += `
        <div class="en" style="font-size: clamp(20px, 5.4vw, 42px); margin-top: 10px;">
          <span style="opacity:.8; font-size: .8em;">${rep.who}:</span>
          ${highlightRoot(rep.en, r.root)}
        </div>
        <div class="sub"><div class="trans">${rep.ru}</div></div>
      `;
    });
    $main.innerHTML = html;
    // Speak EN -> RU -> EN for each rep
    const seq = []; const langs = [];
    reps.forEach(rep => { seq.push(rep.en, rep.ru, rep.en); langs.push('en','ru','en'); });
    speakSequence(seq, langs);
  }

  function renderF3() {
    const r = currentRoot();
    const pair = r.QA[qaIdx % r.QA.length];
    const seconds = 3; // pause duration (can be tied to speed later)
    let html = `
      <div class="stage-indicator">Функция 3 — Вопрос с паузой</div>
      <div style="text-align:center;"><span class="tag">ROOT: ${r.root}</span></div>
      <div class="en" id="question">${pair.q}</div>
      <div class="timer"><div class="bar" id="bar"></div></div>
      <div class="sub" id="answerWrap" style="visibility:hidden;">
        <div class="trans">Пример ответа:</div>
        <div class="en" id="answer" style="font-size: clamp(20px, 5.4vw, 42px); margin-top:4px;">${pair.a}</div>
      </div>
    `;
    $main.innerHTML = html;
    // Timer animation
    const bar = document.getElementById('bar');
    let t = 0; const total = seconds*10;
    const iv = setInterval(() => {
      t++; bar.style.width = (t/total*100)+'%';
      if (t>=total) {
        clearInterval(iv);
        document.getElementById('answerWrap').style.visibility='visible';
        speakSequence([pair.q, pair.a, pair.q], ['en','en','en']); // Q -> A -> Q (all EN)
      }
    }, 100);
  }

  function renderF4() {
    const r = currentRoot();
    const q = r.RAYS.q; const a = r.RAYS.a;
    const activeArray = (rayPhase === 'Q') ? q : a;
    const title = (rayPhase === 'Q') ? 'Вопросы (10)' : 'Ответы (10)';
    let html = `
      <div class="stage-indicator">Функция 4 — Лучи (${
        title
      })</div>
      <div style="text-align:center;"><span class="tag">ROOT: ${r.root}</span></div>
      <div class="grid10">
        ${activeArray.map((txt, i)=> `<div class="cell ${i===rayIdx?'active':''}">${txt}</div>`).join('')}
      </div>
    `;
    $main.innerHTML = html;
    // Speak current cell
    const cur = activeArray[rayIdx];
    speakSequence([cur], ['en']);
  }

  /** Render current state to DOM */
  function render()
  {
    try{ const m=document.getElementById('main'); if(m&&typeof mode==='string') m.dataset.mode=mode; }catch(e){}
 {
    if (func === 'F1') renderF1();
    else if (func === 'F2') renderF2();
    else if (func === 'F3') renderF3();
    else renderF4();
  }

  // Transitions
  /** Advance function F1 (A→B→C stages) */
  function nextF1() {
    const r = currentRoot();
    if (stage === 'A') stage = 'B';
    else if (stage === 'B') { if (bIdx < r.B.length-1) bIdx++; else stage='C'; }
    else { if (cIdx < r.C.length-1) cIdx++; else { pushHistory(r); func='F2'; stage='A'; bIdx=0; cIdx=0; } }
  }

  /** Advance function F2 (roots only) */
  function nextF2() { func = 'F3'; }
  /** Advance function F3 (Q/A pairs) */
  function nextF3() { qaIdx = (qaIdx + 1) % currentRoot().QA.length; func = 'F4'; }
  /** Advance function F4 (ray Q→A) */
  function nextF4() {
    const r = currentRoot();
    if (rayPhase === 'Q') { rayPhase = 'A'; rayIdx = 0; }
    else {
      if (rayIdx < 9) rayIdx++; else {
        // completed answers -> next root then back to F1
        rootIdx = (rootIdx + 1) % roots.length;
        func = 'F1'; stage='A'; bIdx=0; cIdx=0; qaIdx=0; rayIdx=0; rayPhase='Q';
      }
      return;
    }
  }

  function next() {
    if (busy) return; busy = true;
    if (func === 'F1') nextF1();
    else if (func === 'F2') nextF2();
    else if (func === 'F3') nextF3();
    else nextF4();
    render(); busy=false;
  }

  function reset() {
    stopAuto();
    auto = false;
    $auto.setAttribute('aria-pressed','false');
    $auto.textContent = 'Авто';
    rootIdx = 0; func = 'F1'; stage='A'; bIdx=0; cIdx=0; qaIdx=0; rayIdx=0; rayPhase='Q';
    render();
  }

  function startAuto(){ stopAuto(); timer=setInterval(()=>{ next(); }, speedMs);}
  function stopAuto(){ if(timer) clearInterval(timer); timer=null; } }

  /*───────────────────────────────────────────────────────────
  EVENTS (all bindings below)
──────────────────────────────────────────────────────────*/
  // Controls
  $next.addEventListener('click', next);
  $reset.addEventListener('click', reset);
  $auto.addEventListener('click', () => {
    auto = !auto;
    if (auto) { startAuto(); $auto.setAttribute('aria-pressed','true'); $auto.textContent='Авто: вкл.'; }
    else { stopAuto(); $auto.setAttribute('aria-pressed','false'); $auto.textContent='Авто'; }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') next();
    if (e.key.toLowerCase() === 'r') $reset.click();
    if (e.key.toLowerCase() === 'a') $auto.click();
  });
  /*──────────────────────────────────────────────────────────*/

  // Init
  render();
})();