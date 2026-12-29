/**
 * util.js — Outils partagés : création de DOM, texte balisé, nombres, dates.
 *
 * Choix : pas de framework. h() construit les éléments, et tout texte passé en
 * enfant devient un nœud texte. Seuls les contenus écrits dans js/data passent par
 * rich(), qui échappe le HTML puis comprend **gras**, *italique* et `code`.
 * Invariant : ne jamais donner à rich() un texte saisi par l'élève.
 */
(function (root) {
  'use strict';
  const DD = (root.DD01 = root.DD01 || {});

  function append(el, kids) {
    kids.flat(Infinity).forEach((k) => {
      if (k === null || k === undefined || k === false) return;
      el.appendChild(k instanceof Node ? k : document.createTextNode(String(k)));
    });
    return el;
  }

  function h(tag, attrs, ...kids) {
    const el = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (v === null || v === undefined || v === false) return;
      if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k === 'style') Object.entries(v).forEach(([p, x]) => el.style.setProperty(p, x));
      else el.setAttribute(k, v === true ? '' : v);
    });
    return append(el, kids);
  }

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function rich(s) {
    const codes = [];
    return esc(s)
      .replace(/`([^`]+)`/g, (_, c) => '\u0001' + (codes.push(c) - 1) + '\u0001')
      .replace(/« /g, '«\u00a0').replace(/ ([»:;?!%$])/g, '\u00a0$1')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*\s][^*]*)\*/g, '<em>$1</em>')
      .replace(/\n/g, '<br>')
      .replace(/\u0001(\d+)\u0001/g, (_, i) => '<code>' + codes[i] + '</code>');
  }
  /** Un texte en plusieurs paragraphes : chaque saut de ligne en ouvre un. */
  const paras = (s, cls) => s.split('\n').map((x) => p(x, cls));
  const p = (s, cls) => h('p', { class: cls, html: rich(s) });

  const pct = (x) => Math.round(Math.max(0, Math.min(1, x)) * 100);
  const num = (x, d) => (Math.round(x * 100) / 100).toLocaleString('fr-FR', { maximumFractionDigits: d === undefined ? 2 : d });
  const plural = (n, one, many) => n + '\u00a0' + (n > 1 ? many || one + 's' : one);
  /** Nombre de nuits avant l'examen : 1 la veille, 0 le jour même. */
  function daysUntil(date, now) {
    const day = (d) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
    return Math.round((day(date) - day(now || new Date())) / 86400000);
  }

  DD.util = { h, append, esc, rich, p, paras, pct, num, plural, daysUntil };
})(window);
