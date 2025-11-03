(function () {
  function onReady(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  onReady(function () {
    const wrap = document.querySelector('.fab-wrap');
    const fab  = wrap ? wrap.querySelector('.fab') : null;
    const menu = wrap ? wrap.querySelector('#mobileMenu') : null;
    const back = document.querySelector('.menu-backdrop');

    if (!wrap || !fab || !menu || !back) {
      console.warn('[menu.js] Falta .fab-wrap/.fab/#mobileMenu/.menu-backdrop');
      return;
    }

    const mqMobile = window.matchMedia('(max-width: 560px)');

    function setOpen(open) {
      fab.setAttribute('aria-expanded', open ? 'true' : 'false');
      menu.hidden = !open;
      back.hidden = !open;
    }

    function closeOnViewportChange() {
      if (!mqMobile.matches) setOpen(false);
    }


    fab.addEventListener('click', () => {
      const open = fab.getAttribute('aria-expanded') !== 'true';
      setOpen(open);
      if (open) menu.querySelector('a')?.focus();
    });


    back.addEventListener('click', () => setOpen(false));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setOpen(false);
    });


    menu.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (a) setOpen(false);
    });


    function markActive() {
      const target = location.hash || '#inicio';
      document.querySelectorAll('.menu-list a, .nav a').forEach((a) => {
        a.classList.toggle('is-active', a.getAttribute('href') === target);
      });
    }
    window.addEventListener('hashchange', markActive);
    markActive();


    if (mqMobile.addEventListener) mqMobile.addEventListener('change', closeOnViewportChange);
    else mqMobile.addListener(closeOnViewportChange); // Safari viejo
    closeOnViewportChange();
  });
})();
