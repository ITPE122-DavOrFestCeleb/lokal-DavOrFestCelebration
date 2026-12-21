/* app.js: menu, cards from JSON, search and filters, weather API, form validation. Needs data.js. */
const root = document.body.dataset.root || '';
const page = document.body.dataset.page;
const demo = new URLSearchParams(location.search).get('demo');   // ?demo=error, ?demo=empty or ?demo=weather-error to test the states
const $ = (sel, el = document) => el.querySelector(sel);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const setState = (el, type, msg) => { el.hidden = !msg; el.textContent = msg || ''; el.dataset.type = type || ''; };
document.documentElement.classList.add('js');

/* Mobile menu */
const toggle = $('.nav-toggle'), nav = $('#site-nav');
toggle.addEventListener('click', () => { toggle.setAttribute('aria-expanded', nav.classList.toggle('is-open')); });

/* Load the offerings from JSON. Throws if the request fails. */
async function loadOfferings() {
  const res = await fetch(root + (demo === 'error' ? 'data/missing.json' : 'data/offerings.json'));
  if (!res.ok) throw new Error('Request failed with status ' + res.status);
  const items = await res.json();
  return demo === 'empty' ? [] : items;
}
const badgeHtml = item => (isOpenNow(item.season) ? '<span class="badge badge-on">Happening now</span>' : '<span class="badge">Not on today</span>');
const cardHtml = (item, level, first = false) => `<article class="card">
  <img src="${root}${esc(item.imageSmall)}" srcset="${root}${esc(item.imageSmall)} 480w, ${root}${esc(item.image)} 960w" sizes="(min-width: 64rem) 22rem, (min-width: 40rem) 50vw, 100vw" width="960" height="600" loading="${first ? 'eager' : 'lazy'}"${first ? ' fetchpriority="high"' : ''} alt="${esc(item.alt || `Illustration card for the ${item.name} in ${item.municipality}`)}">
  <div class="card-body"><p class="meta"><span>${esc(item.municipality)}</span><span>${esc(item.category)}</span></p>
  <h${level}>${esc(item.name)}</h${level}>${badgeHtml(item)}
  <p class="summary">${esc(item.summary)}</p><p class="detail">${esc(priceOrDetail(item))}${item.verified ? '' : ' (unverified)'}</p>
  <p class="more" hidden>${esc(item.description)}</p>
  <button class="btn btn-outline" type="button" data-more aria-expanded="false">Read more</button></div></article>`;

/* Pop-up that shows the full festival details */
function getDialog() {
  let dlg = $('#festival-dialog');
  if (dlg) return dlg;
  dlg = document.createElement('dialog');
  dlg.id = 'festival-dialog';
  dlg.innerHTML = '<button class="dlg-close" type="button" aria-label="Close">&times;</button><img class="dlg-img" alt=""><div class="dlg-body"></div>';
  document.body.appendChild(dlg);
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.closest('.dlg-close')) dlg.close(); });
  return dlg;
}

/* One listener on the card container handles every "Read more" button */
function watchCards(container) {
  container.addEventListener('click', e => {
    const btn = e.target.closest('[data-more]'); if (!btn) return;
    const card = btn.closest('.card'), dlg = getDialog(), img = $('img', card);
    $('.dlg-img', dlg).src = img.currentSrc || img.src;
    $('.dlg-img', dlg).alt = img.alt;
    $('.dlg-body', dlg).innerHTML = `<p class="meta">${$('.meta', card).innerHTML}</p><h2>${$('h2, h3', card).innerHTML}</h2><p class="detail">${$('.detail', card).innerHTML}</p><p>${$('.more', card).innerHTML}</p>`;
    dlg.showModal();
  });
}

async function initHome() {
  const box = $('#featured'), st = $('#offerings-state');
  setState(st, 'loading', 'Loading festivals...');
  try {
    const items = (await loadOfferings()).filter(i => i.featured);
    if (!items.length) { box.removeAttribute('aria-busy'); return setState(st, 'empty', 'No featured festivals yet. Check back soon.'); }
    setState(st); box.removeAttribute('aria-busy'); box.innerHTML = items.map(i => cardHtml(i, 3)).join(''); watchCards(box);
  } catch { box.removeAttribute('aria-busy'); setState(st, 'error', 'The festivals could not be loaded. Check your connection and reload the page.'); }
  loadWeather();
}

async function initOfferings() {
  const box = $('#offerings'), st = $('#offerings-state'), count = $('#count'), q = $('#search'), sort = $('#sort'), filters = $('#filters');
  let items = [], category = 'All';
  const draw = () => {
    const list = sortBy(search(getByCategory(items, category), q.value), sort.value);
    count.textContent = `${list.length} of ${items.length} festivals`;
    box.removeAttribute('aria-busy'); box.innerHTML = list.map((i, n) => cardHtml(i, 2, n === 0)).join('');
    setState(st, list.length ? '' : 'empty', list.length ? '' : 'No festivals match. Clear the search or choose All.');
  };
  setState(st, 'loading', 'Loading festivals...');
  try {
    items = await loadOfferings();
    if (!items.length) { box.removeAttribute('aria-busy'); count.textContent = ''; return setState(st, 'empty', 'No festivals are listed yet. Check back soon.'); }
    const counts = countByCategory(items);
    filters.innerHTML = ['All', ...Object.keys(counts)].map(c => `<button class="btn btn-outline" type="button" data-category="${esc(c)}" aria-pressed="${c === 'All'}">${esc(c)}${c === 'All' ? '' : ' (' + counts[c] + ')'}</button>`).join('');
    filters.addEventListener('click', e => {
      const b = e.target.closest('[data-category]'); if (!b) return;
      category = b.dataset.category; filters.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); draw();
    });
    [q, sort].forEach(el => el.addEventListener('input', draw)); watchCards(box); draw();
  } catch { box.removeAttribute('aria-busy'); setState(st, 'error', 'The festivals could not be loaded. Check your connection and reload the page.'); }
}

/* Public API: Open-Meteo current weather for Mati City (no key needed) */
const WEATHER = { 0: 'Clear sky', 1: 'Mostly clear', 2: 'Partly cloudy', 3: 'Overcast', 45: 'Fog', 48: 'Fog', 51: 'Light drizzle', 53: 'Drizzle', 55: 'Heavy drizzle', 61: 'Light rain', 63: 'Rain', 65: 'Heavy rain', 80: 'Rain showers', 81: 'Rain showers', 82: 'Heavy rain showers', 95: 'Thunderstorm', 96: 'Thunderstorm with hail', 99: 'Thunderstorm with hail' };
async function loadWeather() {
  const box = $('#weather'), st = $('#weather-state');
  setState(st, 'loading', 'Loading the Mati City weather...');
  try {
    const base = demo === 'weather-error' ? 'https://api.open-meteo.com/v1/missing' : 'https://api.open-meteo.com/v1/forecast';
    const res = await fetch(`${base}?latitude=6.955&longitude=126.217&current=temperature_2m,weather_code&timezone=Asia%2FManila`);
    if (!res.ok) throw new Error('Request failed with status ' + res.status);
    const cur = (await res.json()).current;
    if (!cur) return setState(st, 'empty', 'No weather data came back. Try again later.');
    setState(st); box.innerHTML = `<p class="temp">${Math.round(cur.temperature_2m)}&deg;C</p><p>${esc(WEATHER[cur.weather_code] ?? 'Conditions unavailable')} in Mati City right now</p>`;
  } catch { setState(st, 'error', 'The weather could not be loaded. Check your connection and reload the page.'); }
}

/* Contact form */
function initContact() {
  const form = $('#contact-form'), status = $('#form-status'), badge = $('#desk-status');
  const open = isOpenNow(OFFICE_HOURS);
  badge.textContent = open ? 'Open now' : 'Closed'; badge.classList.toggle('badge-on', open);
  const today = new Date().toLocaleDateString('en-CA');
  const rules = {
    name: v => v.trim().length >= 2 || 'Enter your name, at least 2 letters.',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Enter an email address like name@example.com.',
    phone: v => !v || /^(\+63|0)9\d{9}$/.test(v.replace(/[\s-]/g, '')) || 'Use a Philippine mobile number like 0917 123 4567.',
    visit: v => !v || v >= today || 'Choose today or a later date.',
    subject: v => !!v || 'Choose a subject.',
    message: v => v.trim().length >= 10 || 'Write at least 10 characters.'
  };
  form.addEventListener('submit', e => {
    e.preventDefault();
    try {
      let first = null, bad = 0;
      for (const [name, check] of Object.entries(rules)) {
        const field = form.elements[name], result = check(field.value), msg = result === true ? '' : result;
        $('#err-' + name).textContent = msg; field.setAttribute('aria-invalid', Boolean(msg));
        if (msg) { bad++; first ??= field; }
      }
      if (bad) { setState(status, 'error', `Fix ${bad} field${bad === 1 ? '' : 's'} marked below, then send again.`); first.focus(); return; }
      setState(status, 'ok', `Thank you, ${form.elements.name.value.trim()}. Your message passed the checks. This site has no server, so nothing was sent.`);
      form.reset();
    } catch { setState(status, 'error', 'Something went wrong while checking the form. Reload the page and try again.'); }
  });
}

if (page === 'index') initHome();
if (page === 'offerings') initOfferings();
if (page === 'contact') initContact();
if (page === 'events') {
  document.querySelectorAll('tbody td:last-child').forEach(td => {
    const ok = td.textContent === 'Confirmed';
    td.innerHTML = `<span class="pill${ok ? ' pill-ok' : ''}">${esc(td.textContent)}</span>`;
  });
}