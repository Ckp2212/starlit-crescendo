(() => {
  const gallery = document.querySelector('.showcase');
  if (!gallery) return;
  const slides = Array.from(gallery.querySelectorAll('.slide'));
  const picks = Array.from(gallery.querySelectorAll('.thumbs button'));
  const arrows = gallery.querySelectorAll('.arrows button');
  let index = 0;
  function show(n) {
    index = (n + slides.length) % slides.length;
    slides.forEach((s,i) => {s.hidden = i !== index; picks[i].setAttribute('aria-pressed',String(i === index))});
  }
  picks.forEach((b,i) => b.addEventListener('click', () => show(i)));
  arrows.forEach((b,i) => b.addEventListener('click', () => show(index + (i ? 1 : -1))));
  gallery.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault(); show(index + (e.key === 'ArrowRight' ? 1 : -1));
      if (e.target.closest('.thumbs')) picks[index].focus();
    }
  });
  let start;
  gallery.addEventListener('touchstart', e => {start=e.touches.length===1?e.touches[0]:null}, {passive:true});
  gallery.addEventListener('touchend', e => {
    if (!start || !e.target.closest('.still')) return;
    const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
    if(Math.abs(dx)>45 && Math.abs(dx)>2*Math.abs(dy)) show(index+(dx<0?1:-1));
    start=null;
  }, {passive:true});
  show(0);
  gallery.querySelectorAll('.thumbs,.arrows').forEach(n => n.hidden = false);
  gallery.classList.add('ready');
})();
