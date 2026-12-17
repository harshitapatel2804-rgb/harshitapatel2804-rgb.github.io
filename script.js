{
  document.documentElement.classList.add('js');

  // Fade sections in as they scroll into view
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(el => io.observe(el));
  }
  // Safety net: never leave anything hidden
  setTimeout(() => items.forEach(el => el.classList.add('in')), 1800);

  // Enlarge boards in a viewer, with previous and next
  const dlg = document.getElementById('viewer');
  const img = document.getElementById('vimg');
  const cap = document.getElementById('vcap');
  const zooms = [...document.querySelectorAll('button.zoom')];
  let at = 0;
  const show = i => {
    at = (i + zooms.length) % zooms.length;
    const z = zooms[at], src = z.querySelector('img');
    img.src = src.currentSrc || src.src;
    img.alt = src.alt;
    cap.textContent = z.dataset.cap || src.alt;
  };
  zooms.forEach((z, i) => z.addEventListener('click', () => {
    show(i);
    if (dlg.showModal) dlg.showModal(); else window.open(img.src, '_blank');
  }));
  document.getElementById('vclose').addEventListener('click', () => dlg.close());
  document.getElementById('vprev').addEventListener('click', () => show(at - 1));
  document.getElementById('vnext').addEventListener('click', () => show(at + 1));
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  document.addEventListener('keydown', e => {
    if (!dlg.open) return;
    if (e.key === 'ArrowLeft') show(at - 1);
    if (e.key === 'ArrowRight') show(at + 1);
  });
}
