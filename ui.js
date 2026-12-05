/* FabGPT-Coder - minimal UI chrome (3-skin switcher + IT/EN toggle + locked composer). */
(function () {
  'use strict';

  var SKINS = ['paper', 'obsidian', 'eink'];
  var SKIN_META = {
    paper: {
      label: 'Paper',
      theme: '#f8f7f4',
      scheme: 'light',
      svg: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
    },
    obsidian: {
      label: 'Obsidian',
      theme: '#0b0c0e',
      scheme: 'dark',
      svg: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
    },
    eink: {
      label: 'E-Ink',
      theme: '#f4f3ee',
      scheme: 'light',
      svg: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>'
    }
  };

  // `remember` is true only for a choice the visitor made: a first visit writes nothing.
  function applySkin(skin, remember) {
    var s = SKINS.indexOf(skin) !== -1 ? skin : 'paper';
    document.documentElement.dataset.skin = s;
    if (remember) { try { localStorage.setItem('fab-skin', s); } catch (e) {} }
    var meta = SKIN_META[s];
    var mScheme = document.querySelector('meta[name="color-scheme"]');
    var mTheme = document.querySelector('meta[name="theme-color"]');
    if (mScheme) mScheme.content = meta.scheme;
    if (mTheme) mTheme.content = meta.theme;
    var ic = document.getElementById('skin-icon');
    var btn = document.getElementById('theme-toggle');
    // slopless-disable-next-line VBC-070 -- meta.svg is one of the constant icons in SKIN_META
    if (ic) ic.innerHTML = meta.svg;
    if (btn) btn.title = 'Tema: ' + meta.label + ' (clicca per cambiare)';
  }

  var curSkin = document.documentElement.dataset.skin || 'paper';
  applySkin(curSkin);

  var themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var cur = document.documentElement.dataset.skin || 'paper';
      var next = SKINS[(SKINS.indexOf(cur) + 1) % SKINS.length];
      applySkin(next, true);
    });
  }

  var COPY = {
    it: {
      toggle: 'EN',
      toggleTitle: 'Switch to English (EN)',
      h1: 'Il motore per il codice <em>in preparazione.</em>',
      sub: 'Analisi statica, audit deterministico, Bash security e tooling air-gapped. In arrivo.',
      ph: 'In costruzione · questo spazio non e ancora attivo',
      hint: 'Stato: anteprima statica · per domande e tool offline usa chat.fabriziosalmi.com',
      navCode: 'Coder',
      navFaq: 'Vai a FAQ',
      pill1: '100% air-gapped',
      pill2: 'Zero allucinazioni',
      pill3: 'In preparazione',
      pill4: 'Apri FabGPT-FAQ ↗'
    },
    en: {
      toggle: 'IT',
      toggleTitle: 'Passa a Italiano (IT)',
      h1: 'The deterministic code engine <em>in the works.</em>',
      sub: 'Static analysis, deterministic security audit, Bash safety, and air-gapped tooling. Coming soon.',
      ph: 'Under construction · this workspace is not active yet',
      hint: 'Status: static preview · for live Q&A and offline tools use chat.fabriziosalmi.com',
      navCode: 'Coder',
      navFaq: 'Go to FAQ',
      pill1: '100% air-gapped',
      pill2: 'Zero hallucinations',
      pill3: 'Work in progress',
      pill4: 'Open FabGPT-FAQ ↗'
    }
  };

  function applyLang(lang, remember) {
    var l = lang === 'en' ? 'en' : 'it';
    document.documentElement.lang = l;
    if (remember) { try { localStorage.setItem('fab-lang', l); } catch (e) {} }
    var c = COPY[l];
    var btn = document.getElementById('lang-toggle');
    if (btn) { btn.textContent = c.toggle; btn.title = c.toggleTitle; }
    var h1 = document.getElementById('hero-h1');
    // slopless-disable-next-line VBC-070 -- c.h1 is a constant string from COPY with an <em> in it
    if (h1) h1.innerHTML = c.h1;
    var sub = document.getElementById('hero-sub');
    if (sub) sub.textContent = c.sub;
    var inp = document.getElementById('input');
    if (inp) inp.placeholder = c.ph;
    var hint = document.getElementById('composer-hint');
    if (hint) hint.textContent = c.hint;
    var nCode = document.getElementById('nav-code');
    if (nCode) nCode.textContent = c.navCode;
    var nFaq = document.getElementById('nav-faq');
    if (nFaq) nFaq.textContent = c.navFaq;
    var p1 = document.getElementById('pill-1');
    if (p1) p1.textContent = c.pill1;
    var p2 = document.getElementById('pill-2');
    if (p2) p2.textContent = c.pill2;
    var p3 = document.getElementById('pill-3');
    if (p3) p3.textContent = c.pill3;
    var p4 = document.getElementById('pill-4');
    if (p4) p4.textContent = c.pill4;
  }

  var savedLang = 'it';
  try { savedLang = localStorage.getItem('fab-lang') || 'it'; } catch (e) {}
  applyLang(savedLang);

  var langBtn = document.getElementById('lang-toggle');
  if (langBtn) {
    langBtn.addEventListener('click', function () {
      applyLang(document.documentElement.lang === 'en' ? 'it' : 'en', true);
    });
  }

  var form = document.getElementById('composer-form');
  if (form) {
    form.addEventListener('submit', function (e) { e.preventDefault(); });
  }
})();
