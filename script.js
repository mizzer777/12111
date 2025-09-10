(function () {
  const text = "Let's learn english";
  const headline = document.getElementById('headline');
  const startBtn = document.getElementById('startBtn');

  const frag = document.createDocumentFragment();
  const baseDelay = 50;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const span = document.createElement('span');
    span.className = 'char';
    if (ch === ' ') span.innerHTML = '&nbsp;'; else span.textContent = ch;
    span.style.animationDelay = (i * baseDelay) + 'ms';
    frag.appendChild(span);
  }
  headline.appendChild(frag);

  document.addEventListener('keydown', (e) => { if (e.key === 'Enter') startBtn.click(); });
  startBtn.addEventListener('click', () => { window.location.href = 'app.html'; });
})();