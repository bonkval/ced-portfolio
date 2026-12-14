const links = [...document.querySelectorAll('[data-gallery-grid] .screenshot-open')];
if (links.length) {
  const photos = links.map(link => ({ source: link.href, caption: link.querySelector('img').alt }));
  const openViewer = createViewer(photos);
  if (openViewer) links.forEach((link, index) => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openViewer(index);
    });
  });
}

function createViewer(photos) {
  const dialog = document.createElement('dialog');
  if (!dialog.showModal) return null;
  dialog.className = 'image-viewer';
  dialog.setAttribute('aria-label', 'Project image viewer');
  dialog.innerHTML = `<div class="viewer-bar">
    <span class="viewer-count"></span>
    <button type="button" data-size aria-pressed="false">Actual size</button>
    <button type="button" data-close autofocus>Close</button>
  </div>
  <div class="viewer-stage" tabindex="0" role="region" aria-label="Image detail"><img alt=""></div>
  <div class="viewer-footer"><button type="button" data-prev aria-label="Previous image">&#8592;</button>
    <span role="status"></span><button type="button" data-next aria-label="Next image">&#8594;</button></div>`;
  document.body.append(dialog);
  const stage = dialog.querySelector('.viewer-stage');
  const image = stage.querySelector('img');
  const size = dialog.querySelector('[data-size]');
  const previous = dialog.querySelector('[data-prev]');
  const next = dialog.querySelector('[data-next]');
  let index = 0;
  function fit() {
    stage.classList.remove('actual-size');
    size.setAttribute('aria-pressed', 'false');
    stage.scrollTo(0, 0);
  }
  function show(position) {
    index = position;
    fit();
    const { source, caption } = photos[index];
    image.src = source;
    image.alt = caption;
    dialog.querySelector('.viewer-count').textContent = `${index + 1} / ${photos.length}`;
    dialog.querySelector('[role="status"]').textContent = caption;
    previous.disabled = index === 0;
    next.disabled = index === photos.length - 1;
  }
  previous.hidden = next.hidden = photos.length < 2;
  previous.addEventListener('click', () => show(index - 1));
  next.addEventListener('click', () => show(index + 1));
  size.addEventListener('click', () => {
    const actual = stage.classList.toggle('actual-size');
    size.setAttribute('aria-pressed', String(actual));
    if (actual) stage.focus();
  });
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('keydown', event => {
    if (stage.classList.contains('actual-size') && document.activeElement === stage) return;
    if (event.key === 'ArrowLeft' && index > 0) { event.preventDefault(); show(index - 1); }
    if (event.key === 'ArrowRight' && index < photos.length - 1) { event.preventDefault(); show(index + 1); }
  });
  dialog.addEventListener('close', () => {
    image.removeAttribute('src');
    fit();
  });
  return index => {
    show(index);
    dialog.showModal();
  };
}
