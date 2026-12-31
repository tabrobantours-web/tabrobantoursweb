(() => {
  // Prefer the selected brand artwork when the exact file is present;
  // keep the locally bundled transparent official logo as fallback.
  const bannerLogo = document.querySelector('[data-home-logo]');
  if (bannerLogo) {
    const suppliedLogo = new Image();
    suppliedLogo.onload = () => { bannerLogo.src = suppliedLogo.src; };
    suppliedLogo.src = bannerLogo.dataset.homeLogo;
  }
  const track = document.querySelector('[data-journey-track]');
  if (track) {
    // The canonical itinerary cards stay in the DOM. Two identical visual copies
    // provide a runway at either end, so the next/previous card is never blank.
    const originals = [...track.querySelectorAll('.tb-journey-card')];
    const count = originals.length;
    const prev = document.querySelector('[data-slide-prev]');
    const next = document.querySelector('[data-slide-next]');
    const progress = document.querySelector('[data-slide-progress]');
    const title = document.querySelector('[data-active-title]');
    const desc = document.querySelector('[data-active-description]');
    const duration = document.querySelector('[data-active-duration]');
    const activeLink = document.querySelector('[data-active-link]');
    const copy = document.querySelector('[data-tour-copy]');
    const categories = [...document.querySelectorAll('[data-jump-tour]')];
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const makeCopies = () => {
      const fragment = document.createDocumentFragment();
      originals.forEach(card => {
        const duplicate = card.cloneNode(true);
        duplicate.dataset.loopCopy = 'true';
        duplicate.setAttribute('aria-hidden', 'true');
        duplicate.tabIndex = -1;
        const img = duplicate.querySelector('img');
        if (img) img.loading = 'lazy';
        fragment.append(duplicate);
      });
      return fragment;
    };
    track.prepend(makeCopies());
    track.append(makeCopies());
    track.classList.add('is-looping');
    const cards = [...track.querySelectorAll('.tb-journey-card')];
    const modulo = index => ((index % count) + count) % count;
    const cardX = index => cards[index].offsetLeft - cards[0].offsetLeft;
    let active = 0, displayed = 0, physical = count, pendingText = null;
    let requested = null, textTimer, scrollTimer, scrollFrame, rebaseFrame, resizing;
    let dragging = null, suppressClick = false;
    const nearest = () => {
      let best = count, distance = Infinity;
      const x = track.scrollLeft;
      cards.forEach((card, i) => {
        const dist = Math.abs(cardX(i) - x);
        if (dist < distance) { distance = dist; best = i; }
      });
      return best;
    };
    // Move to an identical point in the center copy without a visible animation.
    // Disabling snapping briefly also preserves fractional position during dragging.
    function jump(left) {
      track.classList.add('is-rebasing');
      track.scrollLeft = left;
      cancelAnimationFrame(rebaseFrame);
      rebaseFrame = requestAnimationFrame(() => track.classList.remove('is-rebasing'));
    }
    function rebase(index) {
      if (index >= count && index < count * 2) return index;
      const centered = count + modulo(index);
      const dx = cardX(centered) - cardX(index);
      jump(track.scrollLeft + dx);
      if (dragging) dragging.scroll += dx;
      if (requested !== null) requested = Math.max(0, Math.min(cards.length - 1, requested + centered - index));
      return centered;
    }
    function updateText(index) {
      if (displayed === index) {
        clearTimeout(textTimer);
        pendingText = null;
        copy.classList.remove('is-changing');
        return;
      }
      if (pendingText === index) return;
      clearTimeout(textTimer);
      pendingText = index;
      const change = () => {
        title.textContent = originals[index].querySelector('h3').textContent;
        desc.textContent = originals[index].querySelector('p').textContent;
        if (duration) duration.textContent = originals[index].dataset.duration;
        if (activeLink) activeLink.href = originals[index].href;
        displayed = index;
        pendingText = null;
        copy.classList.remove('is-changing');
      };
      if (reducedMotion.matches) change();
      else { copy.classList.add('is-changing'); textTimer = setTimeout(change, 170); }
    }
    function sync(force = false) {
      physical = nearest();
      active = modulo(physical);
      prev.disabled = false;
      next.disabled = false;
      if (progress) progress.style.transform = 'scaleX(' + ((active + 1) / count) + ')';
      cards.forEach((card, i) => {
        const r = cardX(i) - track.scrollLeft;
        const width = card.offsetWidth || 1;
        card.style.opacity = r < 0 ? String(Math.max(0, Math.min(1, (r + width) / width))) : '1';
        if (i === physical) card.setAttribute('data-current', 'true');
        else card.removeAttribute('data-current');
      });
      categories.forEach(button => {
        const selected = +button.dataset.jumpTour === active;
        button.classList.toggle('is-selected', selected);
        button.setAttribute('aria-pressed', String(selected));
      });
      if (force || active !== displayed) updateText(active);
    }
    function settle() {
      if (dragging?.moved) return;
      requested = null;
      rebase(nearest());
      sync(true);
    }
    function syncOnScroll() {
      cancelAnimationFrame(scrollFrame);
      scrollFrame = requestAnimationFrame(() => {
        const index = nearest();
        // Extreme trackpad flings or long mouse drags can otherwise reach the
        // actual ends of the outer copies. Rebase before the runway runs out.
        if (index < Math.ceil(count / 3) || index >= Math.floor(count * 8 / 3)) {
          rebase(index);
        }
        sync();
      });
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(settle, 210);
    }
    function advance(index) {
      // Handle arbitrarily fast arrow presses even before the previous smooth
      // scroll has finished: keep the target inside a full copy of the rail.
      if (index < 0 || index >= count * 3 - 4) {
        const current = nearest();
        const delta = index - current;
        const centered = rebase(current);
        index = centered + delta;
        if (index < 0 || index >= count * 3 - 4) index = count + modulo(index);
      }
      requested = index;
      const left = cardX(index);
      if (reducedMotion.matches) {
        jump(left);
        settle();
      } else {
        track.scrollTo({left, behavior:'smooth'});
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(settle, 700);
      }
    }
    prev.addEventListener('click', () => advance((requested ?? physical) - 1));
    next.addEventListener('click', () => advance((requested ?? physical) + 1));
    categories.forEach(button => button.addEventListener('click', () => {
      const target = +button.dataset.jumpTour;
      if (!Number.isInteger(target) || target < 0 || target >= count) return;
      const from = requested ?? physical;
      const options = [target, count + target, 2 * count + target];
      const nearestTarget = options.reduce((best, option) =>
        Math.abs(option - from) < Math.abs(best - from) ? option : best
      );
      advance(nearestTarget);
      // On the stacked layout the selected itinerary is below the scenic hero.
      // Reveal it when a travel-interest tile is deliberately selected.
      if (matchMedia('(max-width: 850px)').matches) {
        document.querySelector('.tb-journeys')?.scrollIntoView({
          behavior: reducedMotion.matches ? 'auto' : 'smooth',
          block: 'start'
        });
      }
    }));
    track.addEventListener('scroll', syncOnScroll, {passive:true});
    track.addEventListener('keydown', event => {
      if(event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        advance((requested ?? physical) + (event.key === 'ArrowRight' ? 1 : -1));
      }
    });
    track.addEventListener('dragstart', event => event.preventDefault());
    track.addEventListener('pointerdown', event => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      requested = null;
      dragging = {id:event.pointerId, x:event.clientX, scroll:track.scrollLeft, moved:false};
    });
    track.addEventListener('pointermove', event => {
      if (!dragging || event.pointerId !== dragging.id) return;
      const dx = event.clientX-dragging.x;
      if (!dragging.moved && Math.abs(dx)>6) {
        dragging.moved = true;
        track.setPointerCapture(event.pointerId);
        track.classList.add('is-dragging');
      }
      if (dragging.moved) { event.preventDefault(); track.scrollLeft = dragging.scroll-dx; }
    });
    const finishDrag = event => {
      if (!dragging || event.pointerId !== dragging.id) return;
      const moved = dragging.moved;
      dragging = null;
      if (moved) {
        suppressClick = true;
        if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId);
        track.classList.remove('is-dragging');
        advance(nearest());
        setTimeout(() => { suppressClick = false; }, 100);
      } else settle();
    };
    track.addEventListener('pointerup', finishDrag);
    track.addEventListener('pointercancel', finishDrag);
    track.addEventListener('pointerleave', () => { if (dragging && !dragging.moved) dragging = null; });
    track.addEventListener('click', event => {
      if (suppressClick) { event.preventDefault(); event.stopPropagation(); }
    }, true);
    const onResize = () => {
      cancelAnimationFrame(resizing);
      resizing = requestAnimationFrame(() => {
        clearTimeout(scrollTimer);
        requested = null;
        jump(cardX(count + active));
        sync(true);
      });
    };
    window.addEventListener('resize', onResize, {passive:true});
    // Begin at the first canonical card with previous and following cards ready.
    jump(cardX(count));
    sync(true);
  }
  const choices = Array.from(document.querySelectorAll('[data-tour-type]'));
  const selected = document.querySelector('.tb-finder input[name="tourType"]');
  choices.forEach(button => button.addEventListener('click', () => {
    choices.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    if(selected) selected.value = button.dataset.tourType;
  }));
})();
