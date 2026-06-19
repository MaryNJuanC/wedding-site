(function(){
  const heroes = Array.from(document.querySelectorAll('.hero'));
  if (!heroes.length) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return;

  let ticking = false;

  function updateHeroParallax(){
    const viewportH = window.innerHeight || 800;
    heroes.forEach(hero => {
      const rect = hero.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > viewportH) return;
      const progress = (rect.top + rect.height / 2 - viewportH / 2) / viewportH;
      const offset = Math.max(-18, Math.min(18, progress * -24));
      hero.style.setProperty('--hero-parallax-y', offset.toFixed(1) + 'px');
    });
    ticking = false;
  }

  function requestUpdate(){
    if (!ticking){
      window.requestAnimationFrame(updateHeroParallax);
      ticking = true;
    }
  }

  window.addEventListener('scroll', requestUpdate, { passive:true });
  window.addEventListener('resize', requestUpdate);
  updateHeroParallax();
})();
