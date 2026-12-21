document.addEventListener('DOMContentLoaded', function () {
  var dialog = document.getElementById('lightbox');
  var big = document.getElementById('lightbox-img');
  if (!dialog || !big) {
    console.error('Lightbox: dialog markup not found in gallery.html');
    return;
  }

  var selector = '.gallery img, .media-img';

  function open(img) {
    var src = img.currentSrc || img.src;
    big.src = src.replace(/-480\.jpg$/, '-960.jpg');
    big.alt = img.alt || '';
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }

  // Capture phase, so nothing else on the page can swallow the click
  document.addEventListener('click', function (e) {
    var img = e.target.closest ? e.target.closest(selector) : null;
    if (!img) return;
    e.preventDefault();
    open(img);
  }, true);

  document.querySelectorAll(selector).forEach(function (img) {
    img.setAttribute('tabindex', '0');
    img.setAttribute('role', 'button');
    img.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open(img);
      }
    });
  });

  dialog.addEventListener('click', function (e) {
    if (e.target === dialog || e.target.closest('.lightbox-close')) dialog.close();
  });
});