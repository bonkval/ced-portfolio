import { animate, inView, springValue } from 'motion';

export function initInteractions(enabled) {
  const ease = [.16, 1, .3, 1];
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;

  document.querySelectorAll('[data-copy-email]').forEach(button => {
    const feedback = button.querySelector('[role="status"]');
    let timer;
    button.addEventListener('click', async () => {
      clearTimeout(timer);
      try {
        await navigator.clipboard.writeText(button.dataset.copyEmail);
        button.classList.add('is-copied');
        feedback.textContent = 'Copied!';
      } catch {
        // Keep the address available when clipboard access is blocked.
        button.classList.add('copy-unavailable');
        feedback.textContent = button.dataset.copyEmail;
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(feedback);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      timer = setTimeout(() => {
        button.classList.remove('is-copied', 'copy-unavailable');
        feedback.textContent = 'Copy email';
      }, 3500);
    });
  });

  // Two visual faces, one accessible link name. Navigation rolls toward its destination.
  document.querySelectorAll('.site-nav a').forEach(link => {
    const text = link.textContent;
    const wrapper = document.createElement('span');
    wrapper.className = 'nav-roll';
    const face = document.createElement('span');
    face.className = 'nav-face'; face.textContent = text;
    const echo = face.cloneNode(true);
    echo.className = 'nav-echo'; echo.setAttribute('aria-hidden', 'true');
    wrapper.append(face, echo);
    link.replaceChildren(wrapper);
  });

  // Compact documentation gains a deliberate reading sequence instead of a wall of text.
  document.querySelectorAll('.compact-facts article,.compact-preview,.resume-pages figure,.screenshot-card').forEach((element, index) => {
    inView(element, () => {
      if (!enabled()) return;
      const properties = element.matches('.compact-preview,.resume-pages figure')
        ? { opacity: [0, 1] }
        : { opacity: [0, 1], y: [30, 0], scale: [.98, 1] };
      animate(element, properties, {
        duration: .85, delay: index % 4 * .075, ease
      });
    }, { amount: .15 });
  });

  const certificates = [...document.querySelectorAll('.cert')];
  certificates.forEach((card, index) => {
    inView(card, () => {
      if (!enabled()) return;
      const badge = card.querySelector('.cert-image');
      if (badge) animate(badge, { opacity: [.3, 1], scale: [.88, 1], rotate: [-6, 0] },
        { duration: .48, delay: index % 2 * .06, ease });
    }, { amount: .35 });
  });
  const footer = document.querySelector('.footer');
  if (footer) inView(footer, () => {
    if (enabled()) animate(footer.children, { opacity: [0, 1], y: [12, 0] }, {
      duration: .65, delay: index => index * .08, ease
    });
  });

  // Preview depth runs only while a pointer is interacting; there is no idle loop.
  if (fine) document.querySelectorAll('.compact-preview,.resume-pages figure').forEach(surface => {
    let frame = 0;
    const x = springValue(0, { stiffness: 150, damping: 24 });
    const y = springValue(0, { stiffness: 150, damping: 24 });
    x.on('change', value => surface.style.setProperty('--preview-rx', `${value}deg`));
    y.on('change', value => surface.style.setProperty('--preview-ry', `${value}deg`));
    surface.addEventListener('pointermove', event => {
      if (!enabled() || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const bounds = surface.getBoundingClientRect();
        x.set(-((event.clientY - bounds.top) / bounds.height - .5) * 3);
        y.set(((event.clientX - bounds.left) / bounds.width - .5) * 4);
      });
    }, { passive: true });
    surface.addEventListener('pointerleave', () => { x.set(0); y.set(0); });
    document.addEventListener('portfolio:motion', () => { if (!enabled()) { x.jump(0); y.jump(0); } });
  });

  // Briefly acknowledge activation without covering link labels or delaying navigation.
  document.querySelectorAll('.button,.text-link,.skill-evidence a,.hero-email,.profile-links a,.back-link,.next-project,.footer a').forEach(link => {
    let feedback;
    link.addEventListener('pointerdown', () => {
      if (!enabled()) return;
      feedback?.cancel();
      feedback = link.animate([{ opacity: 1 }, { opacity: .55 }, { opacity: 1 }], {
        duration: 260, easing: 'ease-out'
      });
    });
  });
}
