/**
 * app.js — Démarrage : routeur, navigation, thème.
 *
 * Adresse : #module ou #module--parametre. Un module est une fonction
 * DD01.modes[nom](vue, parametre) qui remplit la vue vide qu'on lui donne.
 */
(function (root) {
  'use strict';
  const DD = (root.DD01 = root.DD01 || {});
  const { h, append } = DD.util;

  function route() {
    const [name, ...rest] = (root.location.hash || '#accueil').slice(1).split('--');
    const mode = Object.prototype.hasOwnProperty.call(DD.modes, name) ? name : 'accueil';
    const view = document.getElementById('vue');
    view.replaceChildren();
    view.onkeydown = null;
    try {
      DD.modes[mode](view, rest.join('--') || null);
    } catch (e) {
      view.replaceChildren();
      append(view, [DD.ui.head('Cette page a rencontré une erreur', String((e && e.message) || e)), h('a', { class: 'btn', href: '#accueil' }, 'Revenir à l\'accueil')]);
    }
    const title = view.querySelector('h1');
    document.title = (title && mode !== 'accueil' ? title.textContent + ' · ' : '') + 'DD01, sur deux axes';
    document.querySelectorAll('.nav a').forEach((a) => {
      if (a.getAttribute('href') === '#' + mode) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    root.scrollTo(0, 0);
  }

  function theme() {
    const button = document.getElementById('theme');
    const dark = () => (DD.store.state.theme ? DD.store.state.theme === 'nuit' : root.matchMedia('(prefers-color-scheme: dark)').matches);
    const paint = () => {
      document.documentElement.dataset.theme = dark() ? 'nuit' : 'jour';
      button.textContent = dark() ? 'Mode jour' : 'Mode nuit';
    };
    button.addEventListener('click', () => { const t = dark() ? 'jour' : 'nuit'; DD.store.update((s) => { s.theme = t; }); paint(); });
    paint();
  }

  DD.app = { route };
  theme();
  root.addEventListener('hashchange', () => { route(); document.getElementById('vue').focus({ preventScroll: true }); });
  route();
})(window);
