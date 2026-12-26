import { LOCALE, en, h, haptic, store, t, tp, tpv } from '../main.js';
import { W } from '../registry.js';

// ---------------------------------------------------------------- Fal-e Hafez
// A ghazal of Hafez picked at random on a tap, the way the Persian custom of fal-e Hafez opens the Divan at random
// after a wish. The 495 ghazals ship with the app (widgets/hafez-data.js), so it works offline; they load only when
// the widget is on a page. The poem always reads right to left, whatever the panel language.

let ghazals = null;
const loadGhazals = () => ghazals || (ghazals = import('./hafez-data.js').then((m) => m.GHAZALS));

W.hafez = {
  needs: [],
  create(box, { page, w }) {
    const key = `hafez:${page.id}/${w.id}`;
    const num = h('span', 'w-sub');
    const poem = h('div', 'hz-poem');
    poem.dir = 'rtl';
    poem.lang = 'fa';
    const hint = h('div', 'hz-hint');
    box.append(h('div', 'w-title', en('Fal-e Hafez'), num), poem, hint);

    const show = (list, i) => {
      if (!Number.isInteger(i) || i < 0 || i >= list.length) {
        num.textContent = '';
        poem.replaceChildren();
        hint.textContent = tp('Make a wish, then tap');
        box.classList.add('hz-empty');
        return;
      }
      box.classList.remove('hz-empty');
      num.textContent = tpv('Ghazal {n}', { n: (i + 1).toLocaleString(LOCALE) });
      poem.replaceChildren(...list[i].map(([a, b]) => h('div', 'hz-beit', h('div', 'hz-m', a), h('div', 'hz-m hz-m2', b))));
      poem.scrollTop = 0;
      hint.textContent = tp('Tap for another fal');
    };

    let index = store.get(key, null);
    loadGhazals().then((list) => show(list, index), () => { hint.textContent = t('w.unavailable'); });
    box.addEventListener('click', () => {
      haptic();
      loadGhazals().then((list) => {
        let next = Math.floor(Math.random() * list.length);
        if (next === index && list.length > 1) next = (next + 1) % list.length;
        index = next;
        store.set(key, index);
        show(list, index);
      });
    });
    hint.textContent = tp('Loading…');
    return { update() {} };
  },
};
