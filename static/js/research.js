// Keep figure viewing independent of the template's external jQuery dependency.
document.addEventListener('DOMContentLoaded', function () {
  var dialog = document.getElementById('research-lightbox');
  var image = document.getElementById('research-lightbox-image');
  if (!dialog || !image || typeof dialog.showModal !== 'function') return;

  document.querySelectorAll('.research-figure-link').forEach(function (link) {
    link.addEventListener('click', function (event) {
      // Preserve open-in-new-tab and other native link behavior.
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.src = link.href;
      image.alt = link.querySelector('img').alt;
      dialog.showModal();
    });
  });

  dialog.querySelector('button').addEventListener('click', function () {
    dialog.close();
  });

  dialog.addEventListener('click', function (event) {
    if (event.target === dialog) dialog.close();
  });
});
