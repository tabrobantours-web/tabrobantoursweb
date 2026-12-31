(() => {
  const gallery = document.querySelector('[data-guest-gallery]');
  if (!gallery) return;
  const viewport = gallery.querySelector('[data-guest-scroll]');
  const prev = gallery.querySelector('[data-guest-prev]');
  const next = gallery.querySelector('[data-guest-next]');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const limit = () => Math.max(0, viewport.scrollWidth - viewport.clientWidth);
  function update() {
    prev.disabled = viewport.scrollLeft <= 2;
    next.disabled = viewport.scrollLeft >= limit() - 2;
  }
  function go(direction) {
    viewport.scrollBy({
      left: direction * Math.max(180, Math.round(viewport.clientWidth * .78)),
      behavior: reduce.matches ? 'instant' : 'smooth'
    });
  }
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  viewport.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  viewport.addEventListener('keydown', event => {
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'Home' || event.key === 'End') {
      viewport.scrollTo({ left: event.key === 'Home' ? 0 : limit(), behavior: reduce.matches ? 'instant' : 'smooth' });
    } else go(event.key === 'ArrowLeft' ? -1 : 1);
  });
  // Touch users retain the browser's natural swipe and inertial scrolling.
  // Mouse users can physically drag the complete rope and its attached prints.
  let drag = null;
  viewport.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    drag = { id: event.pointerId, x: event.clientX, scroll: viewport.scrollLeft, moved: false };
    viewport.setPointerCapture(event.pointerId);
  });
  viewport.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId) return;
    const distance = drag.x - event.clientX;
    if (!drag.moved && Math.abs(distance) < 4) return;
    if (!drag.moved) {
      drag.moved = true;
      viewport.classList.add('is-dragging');
    }
    event.preventDefault();
    viewport.scrollLeft = drag.scroll + distance;
  });
  function finish(event) {
    if (!drag || drag.id !== event.pointerId) return;
    const id = drag.id;
    drag = null;
    viewport.classList.remove('is-dragging');
    if (viewport.hasPointerCapture(id)) viewport.releasePointerCapture(id);
    update();
  }
  viewport.addEventListener('pointerup', finish);
  viewport.addEventListener('pointercancel', finish);
  viewport.addEventListener('lostpointercapture', finish);
  update();
})();
