import { inView, springValue } from 'motion';

export function initCinematic(enabled) {
  const fine = matchMedia('(pointer:fine)').matches;
  // Keep words together as the heading resolves, including long project names.
  document.querySelectorAll('.section-header h2,.resume-heading h1,.compact-case-heading h1').forEach(heading => {
    const words = heading.textContent.trim().split(/\s+/);
    const fragment = document.createDocumentFragment();
    words.forEach((word, index) => {
      if (index) fragment.append(' ');
      const span = document.createElement('span');
      span.className = 'kinetic-word';
      span.textContent = word;
      span.style.setProperty('--word-delay', index * 55 + 'ms');
      fragment.append(span);
    });
    heading.replaceChildren(fragment);
    inView(heading, () => { heading.classList.add('words-visible'); }, { amount: .35 });
  });

  document.querySelectorAll('.skill-group').forEach(group => {
    group.querySelectorAll('li').forEach((chip, index) =>
      chip.style.setProperty('--chip-delay', index * 38 + 'ms'));
    inView(group, () => { group.classList.add('skills-visible'); }, { amount: .2 });
  });

  if (fine) {
    document.querySelectorAll('.project-card').forEach(card => {
      let frame = 0;
      const tiltX = springValue(0, { stiffness:160, damping:24 });
      const tiltY = springValue(0, { stiffness:160, damping:24 });
      tiltX.on('change', value => card.style.setProperty('--tilt-x', `${value}deg`));
      tiltY.on('change', value => card.style.setProperty('--tilt-y', `${value}deg`));
      const tilt = (x,y) => { tiltX.set(x); tiltY.set(y); };
      card.addEventListener('pointermove', event => {
        if (!enabled() || frame) return;
        frame = requestAnimationFrame(() => {
          frame = 0;
          const rect = card.getBoundingClientRect();
          card.style.setProperty('--card-x', `${(event.clientX - rect.left) / rect.width * 100}%`);
          card.style.setProperty('--card-y', `${(event.clientY - rect.top) / rect.height * 100}%`);
          card.style.setProperty('--image-x', `${((event.clientX - rect.left) / rect.width - .5) * 9}px`);
          card.style.setProperty('--image-y', `${((event.clientY - rect.top) / rect.height - .5) * 6}px`);
          tilt(-((event.clientY - rect.top) / rect.height - .5) * 5, ((event.clientX - rect.left) / rect.width - .5) * 7);
        });
      }, { passive: true });
      card.addEventListener('pointerleave', () => {
        tilt(0, 0);
        card.style.setProperty('--image-x', '0px'); card.style.setProperty('--image-y', '0px');
      });
      card.addEventListener('pointerdown', () => card.classList.add('card-pressed'));
      const release = () => card.classList.remove('card-pressed');
      card.addEventListener('pointerup', release);
      card.addEventListener('pointerleave', release);
      card.addEventListener('pointercancel', release);
      document.addEventListener('portfolio:motion', () => {
        if (!enabled()) { tiltX.jump(0); tiltY.jump(0); }
      });
    });
    document.querySelectorAll('.explore-button,.hero-actions .text-link,.theme-toggle').forEach(button => {
      button.addEventListener('pointermove', event => {
        if (!enabled()) return;
        const rect = button.getBoundingClientRect();
        button.style.translate = `${(event.clientX - rect.left - rect.width / 2) * .16}px ${(event.clientY - rect.top - rect.height / 2) * .2}px`;
      }, { passive: true });
      button.addEventListener('pointerleave', () => { button.style.translate = '0px 0px'; });
    });
  }

  // Draw only in response to input, never continuously while the page is idle.
  if (!fine) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'ascii-wake'; canvas.setAttribute('aria-hidden','true');
  document.body.prepend(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const diameter = 320;
  canvas.width = canvas.height = diameter;
  canvas.style.width = canvas.style.height = diameter + 'px';
  let px = 0, py = 0, frame = 0, fadeTimer;
  function clear() {
    cancelAnimationFrame(frame);
    frame = 0;
    clearTimeout(fadeTimer);
    canvas.style.opacity = '0';
  }
  function draw() {
    frame = 0;
    const left = Math.floor(px - diameter / 2);
    const top = Math.floor(py - diameter / 2);
    canvas.style.transform = `translate3d(${left}px,${top}px,0)`;
    ctx.clearRect(0, 0, diameter, diameter);
    ctx.font = '11px Consolas,monospace';
    const ink = document.documentElement.dataset.theme === 'dark' ? '255,255,255' : '0,0,0';
    for (let x = Math.ceil(left / 30) * 30; x < left + diameter; x += 30) {
      if (x > innerWidth * .14 && x < innerWidth * .86) continue;
      for (let y = Math.ceil(top / 32) * 32; y < top + diameter; y += 32) {
        const alpha = (1 - Math.hypot(x - px, y - py) / (diameter / 2)) * .35;
        if (alpha <= .02) continue;
        ctx.fillStyle = `rgba(${ink},${alpha})`;
        ctx.fillText('.:+01'[Math.abs(x + y) % 5], x - left, y - top);
      }
    }
    canvas.style.opacity = '1';
    clearTimeout(fadeTimer);
    fadeTimer = setTimeout(clear, 300);
  }
  addEventListener('pointermove', event => {
    if (!enabled() || document.hidden || event.pointerType === 'touch') return;
    px = event.clientX;
    py = event.clientY;
    if (px > innerWidth * .14 + diameter / 2 && px < innerWidth * .86 - diameter / 2) {
      if (frame || canvas.style.opacity === '1') clear();
      return;
    }
    if (!frame) frame = requestAnimationFrame(draw);
  }, { passive: true });
  document.addEventListener('mouseleave', clear);
  document.addEventListener('visibilitychange', () => { if (document.hidden) clear(); });
  document.addEventListener('portfolio:motion', () => { if (!enabled()) clear(); });
}
