// @ts-check
(() => {
  const flower = document.querySelector('[data-botanical-cursor]');
  if (!(flower instanceof HTMLElement)) return;

  const preference = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)');
  /** @type {AbortController | undefined} */
  let listeners;
  let frame = 0;
  let x = 0;
  let y = 0;

  const hide = () => {
    window.cancelAnimationFrame(frame);
    frame = 0;
    flower.hidden = true;
  };

  const draw = () => {
    frame = 0;
    const left = Math.max(0, Math.min(x + 16, window.innerWidth - 20));
    const top = Math.max(0, Math.min(y + 18, window.innerHeight - 20));
    flower.style.transform = `translate3d(${left}px, ${top}px, 0)`;
    flower.hidden = false;
  };

  const move = (/** @type {PointerEvent} */ event) => {
    if (event.pointerType !== 'mouse' || !event.isPrimary || event.buttons !== 0 ||
      (event.target instanceof Element && event.target.closest('input, textarea, select, [contenteditable]'))) {
      hide();
      return;
    }
    x = event.clientX;
    y = event.clientY;
    if (!frame) frame = window.requestAnimationFrame(draw);
  };

  const configure = () => {
    listeners?.abort();
    hide();
    if (!preference.matches) return;

    listeners = new AbortController();
    const options = { passive: true, signal: listeners.signal };
    document.addEventListener('pointermove', move, options);
    document.addEventListener('pointerout', (event) => {
      if (event.relatedTarget === null) hide();
    }, options);
    document.addEventListener('pointerdown', hide, options);
    document.addEventListener('pointercancel', hide, options);
    document.addEventListener('keydown', hide, options);
    document.addEventListener('visibilitychange', hide, options);
    window.addEventListener('blur', hide, options);
    window.addEventListener('scroll', hide, options);
  };

  preference.addEventListener('change', configure);
  configure();
})();
