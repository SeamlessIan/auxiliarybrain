/*
 * Renders the shared client list (data/clients.json) into every element
 * with a data-clients attribute. Used by auxiliary-brain.com and
 * ianmelchior.com/work, so the list is maintained in one place.
 * Each site styles .client-item, .client-logo, .client-name itself.
 */
(function () {
  var script = document.currentScript;
  var dataUrl = new URL('../data/clients.json', script.src).href;

  function render(container, clients) {
    container.textContent = '';
    clients.forEach(function (c) {
      var item = document.createElement('div');
      item.className = 'client-item';

      var img = document.createElement('img');
      img.className = 'client-logo' + (c.darkBackground ? ' client-logo--dark' : '');
      img.src = new URL(c.logo, dataUrl).href;
      img.alt = c.name + ' logo';
      img.loading = 'lazy';

      var name = document.createElement('div');
      name.className = 'client-name';
      name.textContent = c.name;

      item.appendChild(img);
      item.appendChild(name);
      container.appendChild(item);
    });
  }

  function init() {
    var containers = document.querySelectorAll('[data-clients]');
    if (!containers.length) return;
    fetch(dataUrl)
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(function (data) {
        containers.forEach(function (el) { render(el, data.clients); });
      })
      .catch(function () {
        containers.forEach(function (el) {
          el.textContent = 'The client list could not be loaded.';
        });
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
