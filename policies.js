(function () {
  'use strict';

  const modal = document.getElementById('policyModal');
  if (!modal) return;

  const title = document.getElementById('policyModalTitle');
  const panels = Array.from(modal.querySelectorAll('[data-policy-content]'));
  const closeButtons = modal.querySelectorAll('[data-policy-close]');
  let opener = null;

  function openPolicy(name, trigger) {
    const panel = panels.find(item => item.dataset.policyContent === name);
    if (!panel) return;
    panels.forEach(item => { item.hidden = item !== panel; });
    title.textContent = panel.dataset.title;
    opener = trigger;
    modal.hidden = false;
    document.body.classList.add('policy-open');
    requestAnimationFrame(() => {
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      modal.querySelector('[data-policy-close]').focus();
    });
  }

  function closePolicy() {
    if (modal.hidden) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('policy-open');
    window.setTimeout(() => {
      modal.hidden = true;
      if (opener) opener.focus();
    }, 240);
  }

  document.addEventListener('click', event => {
    const link = event.target.closest('[data-policy-open]');
    if (link) {
      event.preventDefault();
      openPolicy(link.dataset.policyOpen, link);
      return;
    }
    if (event.target.matches('[data-policy-close]')) closePolicy();
  });

  closeButtons.forEach(button => button.addEventListener('click', closePolicy));
  document.addEventListener('keydown', event => {
    if (modal.hidden) return;
    if (event.key === 'Escape') {
      closePolicy();
      return;
    }
    if (event.key === 'Tab') {
      const focusable = Array.from(modal.querySelectorAll('button:not([disabled]), a[href]'))
        .filter(element => !element.closest('[hidden]'));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
})();
