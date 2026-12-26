(() => {
  const dialog = document.querySelector('.image-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const image = dialog.querySelector('.dialog-image img');
  const imageFrame = dialog.querySelector('.dialog-image');
  const caption = dialog.querySelector('.dialog-caption');
  const originalLink = dialog.querySelector('.dialog-original');
  const closeButton = dialog.querySelector('.dialog-close');
  let trigger;

  document.querySelectorAll('[data-lightbox]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trigger = link;
      const thumbnail = link.querySelector('img');
      image.src = link.href;
      image.alt = thumbnail.alt;
      caption.textContent = thumbnail.alt;
      originalLink.href = link.href;
      const isCadStage = link.hasAttribute('data-cad-crop');
      imageFrame.classList.toggle('cad-crop', isCadStage);
      ['--cad-scale', '--cad-left', '--cad-top'].forEach(property => {
        if (isCadStage) imageFrame.style.setProperty(property, link.style.getPropertyValue(property));
        else imageFrame.style.removeProperty(property);
      });
      originalLink.textContent = isCadStage ? 'Open full screenshot sequence' : 'Open original image';
      document.body.classList.add('dialog-open');
      dialog.showModal();
      closeButton.focus();
    });
  });

  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    const bounds = dialog.getBoundingClientRect();
    const outside = event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom;
    if (event.target === dialog && outside) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('dialog-open');
    trigger?.focus();
  });
})();

