(() => {
  const data = {"destinations":[["Cultural Heritage","Sigiriya · Kandy · ancient cities","destinations.html","Explore cultural destinations"],["Exotic Beaches","South coast · island horizons","destinations.html","Explore coastal destinations"],["Hill Country","Tea country · scenic rail","destinations.html","Explore hill-country destinations"],["Wildlife Sanctuaries","Safari · forest · wetlands","destinations.html","Explore wildlife destinations"],["Meditations","Mindfulness · stillness · nature","special-interests.html","Explore wellness journeys"]],"vehicles":[["Prius","Private car · 1–3 travelers","A comfortable private ride for solo travelers, couples and small parties."],["Wagon R","Compact ride · city & short transfers","A compact option for city visits and shorter private transfers."],["Hiace Van","Private van · families & small groups","A spacious private option for families and small traveling groups."],["Coaster Bus","Mini bus · medium-size groups","Travel together with a vehicle suited to a medium-sized group."],["Luxury Bus","Premium coach · larger groups & MICE","A premium coach option for larger groups and organized travel."]]};
  // Destination previews: mouse hover, keyboard focus and touch/click selection.
  const destination = document.querySelector('[data-destination-explorer]');
  if (destination) {
    const buttons = [...destination.querySelectorAll('[data-destination-choice]')];
    const frames = [...destination.querySelectorAll('[data-destination-frame]')];
    const title = destination.querySelector('[data-destination-title]');
    const subtitle = destination.querySelector('[data-destination-subtitle]');
    const link = destination.querySelector('[data-destination-link]');
    function select(index) {
      if (!Number.isInteger(index) || !data.destinations[index]) return;
      const [name, description, href, cta] = data.destinations[index];
      buttons.forEach((button, i) => {
        button.classList.toggle('is-active', i === index);
        button.setAttribute('aria-pressed', String(i === index));
      });
      frames.forEach((frame, i) => {
        frame.classList.toggle('is-active', i === index);
        frame.setAttribute('aria-hidden', String(i !== index));
      });
      title.textContent = name;
      subtitle.textContent = description;
      link.href = href;
      link.textContent = cta;
    }
    buttons.forEach((button, i) => {
      button.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse' || event.pointerType === 'pen') select(i);
      });
      button.addEventListener('focus', () => select(i));
      button.addEventListener('click', () => select(i));
      button.addEventListener('keydown', event => {
        if (!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(event.key)) return;
        event.preventDefault();
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1 :
          (i + (['ArrowRight','ArrowDown'].includes(event.key) ? 1 : -1) + buttons.length) % buttons.length;
        buttons[next].focus();
        select(next);
      });
    });
    // If the stock meditation image cannot be served, retain the existing
    // spiritual-heritage photo from the site as the related visual.
    const meditation = destination.querySelector('[data-meditation-photo]');
    if (meditation) {
      let usedFallback = false;
      const fallback = () => {
        if (usedFallback) return;
        usedFallback = true;
        meditation.src = 'https://images.unsplash.com/photo-1665849050430-5e8c16bacf7e?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=82&w=1400';
        meditation.alt = 'Buddhist heritage setting at the Temple of the Tooth, Kandy';
      };
      meditation.addEventListener('error', fallback);
      if (meditation.complete && meditation.naturalWidth === 0) fallback();
    }
    select(0);
  }

  // Fleet selection: no scroll events, pinned layout or automatic carousel.
  const rides = document.querySelector('[data-ride-explorer]');
  if (rides) {
    const buttons = [...rides.querySelectorAll('[data-ride-choice]')];
    const frames = [...rides.querySelectorAll('[data-ride-frame]')];
    const title = rides.querySelector('[data-ride-title]');
    const label = rides.querySelector('[data-ride-label]');
    const description = rides.querySelector('[data-ride-description]');
    function select(index) {
      if (!Number.isInteger(index) || !data.vehicles[index]) return;
      const [name, subtitle, copy] = data.vehicles[index];
      buttons.forEach((button,i) => {
        button.classList.toggle('is-active',i === index);
        button.setAttribute('aria-pressed',String(i === index));
      });
      frames.forEach((frame,i) => {
        frame.classList.toggle('is-active',i === index);
        frame.setAttribute('aria-hidden',String(i !== index));
      });
      title.textContent = name;
      label.textContent = subtitle;
      description.textContent = copy;
    }
    buttons.forEach((button,i) => {
      button.addEventListener('click',()=>select(i));
      button.addEventListener('keydown',event => {
        if (!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(event.key)) return;
        event.preventDefault();
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length-1 :
          (i + (['ArrowRight','ArrowDown'].includes(event.key) ? 1 : -1) + buttons.length) % buttons.length;
        buttons[next].focus();
        select(next);
      });
    });
    select(0);
  }
})();
