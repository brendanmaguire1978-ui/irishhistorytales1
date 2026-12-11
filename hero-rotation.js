(() => {
  const box = document.querySelector('[data-hero-rotator]');
  if (!box) return;
  const slides = [...box.querySelectorAll('[data-slide]')];
  const choices = [...box.querySelectorAll('[data-show-slide]')];
  const controls = box.querySelector('[data-slider-controls]');
  const toggle = box.querySelector('[data-toggle-rotation]');
  const status = box.querySelector('[data-slider-status]');
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0, playing = !preference.matches, hovered = false, timer;
  function show(next, announce = false) {
    index = (next + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.inert = i !== index;
      slide.classList.toggle('is-current', i === index);
      slide.setAttribute('aria-hidden', String(i !== index));
    });
    choices.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
    if (announce) status.textContent = 'Showing ' + choices[index].textContent + '.';
  }
  function schedule() {
    window.clearTimeout(timer);
    toggle.textContent = playing ? 'Pause' : 'Play';
    toggle.setAttribute('aria-label', playing ? 'Pause automatic banner rotation' : 'Start automatic banner rotation');
    if (playing && !hovered && !document.hidden) timer = window.setTimeout(() => {
      show(index + 1);
      schedule();
    }, 9000);
  }
  function manual(i) { playing = false; show(i, true); schedule(); }
  box.querySelector('[data-prev-slide]').onclick = () => manual(index - 1);
  box.querySelector('[data-next-slide]').onclick = () => manual(index + 1);
  choices.forEach((button, i) => button.onclick = () => manual(i));
  toggle.onclick = () => { playing = !playing; schedule(); };
  box.addEventListener('keydown', e => {
    if (!controls.contains(e.target) || !['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    manual(index + (e.key === 'ArrowLeft' ? -1 : 1));
  });
  box.addEventListener('focusin', e => {
    if (e.target === toggle) return;
    playing = false;
    schedule();
  });
  box.addEventListener('mouseenter', () => { hovered = true; schedule(); });
  box.addEventListener('mouseleave', () => { hovered = false; schedule(); });
  document.addEventListener('visibilitychange', schedule);
  preference.addEventListener('change', () => { if (preference.matches) { playing = false; schedule(); } });
  box.classList.add('slider-ready');
  show(0);
  slides.forEach(slide => slide.hidden = false);
  controls.hidden = false;
  schedule();
})();
