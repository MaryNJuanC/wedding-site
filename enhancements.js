(function(){
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reduce) {
    const layer = document.createElement('div');
    layer.className = 'petal-layer';
    for (let i = 0; i < 18; i += 1) {
      const petal = document.createElement('span');
      petal.className = 'rose-petal';
      petal.style.setProperty('--x', Math.round(Math.random() * 100) + 'vw');
      petal.style.setProperty('--s', (10 + Math.random() * 13).toFixed(1) + 'px');
      petal.style.setProperty('--o', (0.32 + Math.random() * 0.42).toFixed(2));
      petal.style.setProperty('--r', Math.round(Math.random() * 360) + 'deg');
      petal.style.setProperty('--d', (9 + Math.random() * 11).toFixed(1) + 's');
      petal.style.setProperty('--delay', (-Math.random() * 16).toFixed(1) + 's');
      petal.style.setProperty('--drift', (Math.random() > .5 ? '' : '-') + Math.round(25 + Math.random() * 70) + 'px');
      layer.appendChild(petal);
    }
    document.body.appendChild(layer);
  }

  const btn = document.createElement('button');
  btn.className = 'music-toggle';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'Toggle music');
  btn.innerHTML = '<span>♪</span>';
  document.body.appendChild(btn);

  let audioCtx, oscillator, gain;
  function startMusic(){
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    gain = audioCtx.createGain();
    gain.gain.value = 0.025;
    gain.connect(audioCtx.destination);
    oscillator = audioCtx.createOscillator();
    oscillator.type = 'sine';
    oscillator.frequency.value = 392;
    oscillator.connect(gain);
    oscillator.start();
    btn.classList.add('playing');
  }
  function stopMusic(){
    if (oscillator) {
      oscillator.stop();
      oscillator.disconnect();
      oscillator = null;
    }
    if (gain) {
      gain.disconnect();
      gain = null;
    }
    btn.classList.remove('playing');
  }
  btn.addEventListener('click', function(){ oscillator ? stopMusic() : startMusic(); });

  const revealItems = document.querySelectorAll('.section, .detail-card, .timeline-item, .paper-card');
  revealItems.forEach(el => el.classList.add('reveal'));
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('is-visible');
    });
  }, { threshold: 0.12 });
  revealItems.forEach(el => observer.observe(el));
})();
