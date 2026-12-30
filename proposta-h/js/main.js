/*
 * Comportamenti della proposta H, comuni a IT/EN/ES/CS.
 * Dati: shared/data.js e shared/listino.js. Testi: js/lang/<lingua>.js (window.PODERE_T).
 * Va caricato per ultimo, dopo gli script di shared/.
 */
(function () {
  const D = window.PODERE;
  const T = window.PODERE_T;
  const $ = id => document.getElementById(id);
  const form = $('ask-form');

  const formatDate = v => new Date(v + 'T12:00').toLocaleDateString(T.locale, { day: 'numeric', month: 'long', year: 'numeric' });

  /* Slideshow nell'arco: pallini, avanzamento automatico, swipe col dito e trascinamento col mouse. */
  function initSlider() {
    const hero = $('slider');
    const slides = [...hero.querySelectorAll('.slide')];
    const dots = hero.querySelector('.dots');
    let current = 0, timer = null;

    const stop = () => clearInterval(timer);
    function go(n) {
      current = (n + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle('on', k === current));
      [...dots.children].forEach((d, k) => d.setAttribute('aria-current', k === current));
    }
    function restart() {
      stop();
      if (!matchMedia('(prefers-reduced-motion:reduce)').matches) timer = setInterval(() => go(current + 1), 5500);
    }

    slides.forEach((_, k) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', T.foto + ' ' + (k + 1));
      b.onclick = () => { go(k); restart(); };
      dots.appendChild(b);
    });

    let startX = null, startY = 0;
    hero.addEventListener('pointerdown', e => {
      if (e.target.closest('.dots')) return;
      startX = e.clientX;
      startY = e.clientY;
    });
    hero.addEventListener('pointerup', e => {
      if (startX === null) return;
      const dx = e.clientX - startX, dy = e.clientY - startY;
      startX = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        go(current + (dx < 0 ? 1 : -1));
        restart();
      }
    });
    hero.addEventListener('pointercancel', () => { startX = null; });
    hero.addEventListener('mouseenter', stop);
    hero.addEventListener('mouseleave', restart);
    hero.addEventListener('focusin', stop);

    go(0);
    restart();
  }

  /*
   * Richiesta disponibilità -> WhatsApp.
   * Date solo nella stagione di apertura (data.js: apertura): arrivo fino al penultimo giorno, partenza dal secondo.
   */
  function initRequestForm() {
    const arrivo = form.a, partenza = form.p;
    const stagione = D.apertura, aperto = window.podereAperto;
    const minNotti = window.podereMinNotti || (() => 2);
    const anno = v => v.slice(0, 4), giorno = v => v.slice(5);
    const addDays = (v, n) => {
      const x = new Date(v + 'T12:00');
      x.setDate(x.getDate() + n);
      return x.toISOString().slice(0, 10);
    };

    const now = new Date();
    const oggi = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const primo = window.poderePrimoAperto(oggi);
    const ultimo = (+anno(primo) + 1) + '-' + stagione.al;
    arrivo.min = primo;
    arrivo.max = addDays(ultimo, -2);
    partenza.min = addDays(primo, minNotti(primo));
    partenza.max = ultimo;

    function erroreArrivo(a) {
      if (!a) return '';
      const primaPartenza = addDays(a, minNotti(a));
      const fuori = !aperto(a) || anno(primaPartenza) !== anno(a) || giorno(primaPartenza) > stagione.al;
      return fuori ? T.chiusoMsg : '';
    }
    function errorePartenza(a, p) {
      if (!p) return '';
      if (!aperto(p) || giorno(p) === stagione.dal || (a && anno(p) !== anno(a))) return T.chiusoMsg;
      if (!a) return '';
      const notti = Math.round((new Date(p + 'T12:00') - new Date(a + 'T12:00')) / 864e5);
      return notti < minNotti(a) ? T.minNottiMsg(minNotti(a)) : '';
    }
    function validate() {
      arrivo.setCustomValidity(erroreArrivo(arrivo.value));
      partenza.setCustomValidity(errorePartenza(arrivo.value, partenza.value));
    }

    arrivo.addEventListener('change', () => {
      const a = arrivo.value;
      if (a) {
        partenza.min = addDays(a, minNotti(a));
        partenza.max = anno(a) + '-' + stagione.al;
        if (partenza.value && partenza.value < partenza.min) partenza.value = '';
      }
      validate();
      if (arrivo.validationMessage) arrivo.reportValidity();
    });
    partenza.addEventListener('change', () => {
      validate();
      if (partenza.validationMessage) partenza.reportValidity();
    });
    form.addEventListener('submit', e => {
      e.preventDefault();
      const ospiti = T.ospitiTxt(form.ad.value, +form.bi.value);
      window.open(window.waUrl(T.msgForm(formatDate(arrivo.value), formatDate(partenza.value), ospiti)), '_blank', 'noopener');
    });
  }

  /* WhatsApp della camera: se le date sono già scelte nel modulo, le mette nel messaggio. */
  function initRoomLinks() {
    document.querySelectorAll('.room-wa').forEach(link => link.addEventListener('click', () => {
      if (!form.a.value || !form.p.value) return;
      const camera = D.camere.find(c => link.closest('.room').id === 'room-' + c.id);
      if (camera) link.href = window.waUrl(T.msgCameraDate(camera.nome, formatDate(form.a.value), formatDate(form.p.value)));
    }));
  }

  /* Prezzo minimo e letto aggiunto nei testi. */
  const minPrice = Math.min(...D.camere.flatMap(c => [c.prezzi.base, ...c.prezzi.stagioni.map(x => x.prezzo)]));
  function fillPrices() {
    document.querySelectorAll('[data-minprice]').forEach(e => { e.textContent = minPrice; });
    document.querySelectorAll('[data-extrabed]').forEach(e => { e.textContent = D.lettoAggiunto; });
  }

  /* Barra fissa su mobile: prezzo minimo e WhatsApp; sparisce sui contatti. */
  function initMobileBar() {
    const bar = document.createElement('nav');
    const icon = document.querySelector('.wa-btn svg')?.outerHTML || '';
    bar.className = 'mbar';
    bar.setAttribute('aria-label', 'WhatsApp');
    bar.innerHTML = `<p>${T.barraPrezzo(minPrice)}</p><a class="wa" aria-label="${T.barraWaLabel}" href="${window.waUrl()}" target="_blank" rel="noopener">${icon}${T.barraWa}</a>`;
    document.body.appendChild(bar);
    const contatti = $('contatti');
    if (contatti && 'IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => bar.classList.toggle('off', e.isIntersecting), { threshold: .2 }).observe(contatti);
    }
  }

  /* Galleria: prime 7 foto, poi tutte. */
  function initGallery() {
    const btn = $('gal-btn');
    btn.onclick = () => {
      const open = btn.getAttribute('aria-expanded') !== 'true';
      document.querySelectorAll('#gal [data-more]').forEach(img => { img.hidden = !open; });
      btn.setAttribute('aria-expanded', open);
      btn.textContent = open ? T.galLess : T.galMore;
      if (!open) $('galleria').scrollIntoView();
    };
  }

  /* Recensioni da data.js: prime 6, poi tutte. */
  function initReviews() {
    const quotes = $('quotes'), btn = $('q-btn');
    const airbnb = D.voti.find(v => v.piattaforma === 'Airbnb');
    $('quotes-link').href = airbnb.url.replace(/\/?$/, '/reviews');
    quotes.innerHTML = (D.ospiti.citazioni || []).map(c =>
      `<figure><div class="stars" role="img" aria-label="${c.voto}/5">${'★'.repeat(c.voto)}</div><blockquote>${c.testo}</blockquote><figcaption><b>${c.nome}</b><span>Airbnb · ${c.quando}${c.tradotta ? ' · ' + T.tradotta : ''}</span></figcaption></figure>`).join('');
    btn.onclick = () => {
      const open = !quotes.classList.contains('all');
      quotes.classList.toggle('all', open);
      btn.setAttribute('aria-expanded', open);
      btn.textContent = open ? btn.dataset.less : btn.dataset.more;
      if (!open) $('ospiti').scrollIntoView();
    };
  }

  initSlider();
  initRequestForm();
  initRoomLinks();
  initMobileBar();
  initGallery();
  fillPrices();
  initReviews();
  $('cin').textContent = 'CIN ' + D.cin;
})();
