const productData = [
  { id: 'door1', name: 'Aurora', image: 'assets/foto16.png', description: 'Dyer moderne të dizajnuara me materiale alumini/metalike me dritare anësore (sidelight). Perfekt për hyrjen kryesore të shtëpisë suaj.', motivation: 'Për një shtëpi moderne dhe elegante, Aurora është zgjedhja perfekte.', features: ['Dizajn modern dhe elegant', 'Materiale alumini/metalike të cilësisë së lartë', 'Dritare anësore për ndriçim natyror', 'Siguri e lartë', 'Instalim profesional', 'Garancion 5 vjet'] },
  { id: 'door2', name: 'Elegance', image: 'assets/foto18.png', description: 'Dyer elegante me panel të plotë dhe dekor inox horizontal për një pamje sofistikuar.', motivation: 'Elegance kombinon elegancën dhe funksionalitetin në një dizajn të përsosur.', features: ['Panel i plotë për pamje elegante', 'Dekor inox horizontal', 'Rezistencë ndaj motit', 'Izolim termik i avancuar', 'Materiale të qëndrueshme', 'Garancion 10 vjet'] },
  { id: 'door3', name: 'Privata', image: 'assets/foto7.png', description: 'Dyer me vija që ofrojnë privatësi duke ruajtur ndriçimin natyror.', motivation: 'Lejo dritën të hyjë ndërsa ruan intimitetin e shtëpisë suaj.', features: ['Vija për privatësi', 'Ruajtja e ndriçimit natyror', 'Dizajn modern', 'Materiale të qëndrueshme', 'Funksionalitet i lartë', 'Garancion 5 vjet'] },
  { id: 'door4', name: 'Polaris', image: 'assets/foto9.png', description: 'Dyer me dizajn polar që kombinon elegancën dhe funksionalitetin.', motivation: 'Polaris sjell një frymë të freskët në dizajnin e shtëpisë suaj.', features: ['Dizajn polar unik', 'Kombinim i elegancës dhe funksionalitetit', 'Materiale të qëndrueshme', 'Izolim termik', 'Instalim i lehtë', 'Garancion 5 vjet'] },
  { id: 'door5', name: 'Verticalis', image: 'assets/foto10.png', description: 'Dyer me vija vertikale që shtojnë lartësi dhe elegancë në hapësirën tuaj.', motivation: 'Linjat vertikale krijojnë një efekt vizual të mahnitshëm.', features: ['Vija vertikale për efekt vizual', 'Shton lartësi dhe elegancë', 'Materiale të qëndrueshme', 'Dizajn modern', 'Funksionalitet i lartë', 'Garancion 5 vjet'] },
  { id: 'door6', name: 'Architectura', image: 'assets/foto15.png', description: 'Dyer moderne që sjellin një prekje arkitekturore unike në shtëpinë tuaj.', motivation: 'Një karakter i veçantë për shtëpinë tuaj.', features: ['Dizajn unik', 'Prekje arkitekturore elegante', 'Materiale të qëndrueshme', 'Instalim profesional', 'Funksionalitet i lartë', 'Garancion 5 vjet'] },
  { id: 'door7', name: 'Crystal', image: 'assets/foto21.png', description: 'Dyer me pamje kristal që shkëlqejnë në dritë dhe shtojnë shkëlqim në hapësirën tuaj.', motivation: 'Crystal sjell dritë dhe shkëlqim në çdo hapësirë.', features: ['Pamje kristal elegante', 'Shkëlqim në dritë', 'Materiale të qëndrueshme', 'Dizajn modern', 'Funksionalitet i lartë', 'Garancion 5 vjet'] },
  { id: 'door8', name: 'Minimalis', image: 'assets/foto14.png', description: 'Dyer me pamje të thjeshtë dhe elegante, perfekte për stil minimal.', motivation: 'Me thjeshtësinë e saj elegante, sjell qetësi dhe rend në shtëpi.', features: ['Dizajn minimal dhe elegant', 'Pamje e thjeshtë dhe moderne', 'Materiale të qëndrueshme', 'Instalim i lehtë', 'Funksionalitet i lartë', 'Garancion 5 vjet'] }
];

const projectData = [
  ['assets/imazhe10.jpg', 'Projekt 01', 'Fasadë urbane'], ['assets/imazhe12.jpg', 'Projekt 02', 'Hyrje rezidenciale'], ['assets/imazhe6.jpg', 'Projekt 03', 'Instalim në terren'], ['assets/imazhe7.jpg', 'Projekt 04', 'Rothrist, Zvicër'], ['assets/imazhe5.jpg', 'Projekt 05', 'Dritë natyrore'], ['assets/imazhe1.jpg', 'Projekt 06', 'Sistem panoramik'], ['assets/imazhe2.jpg', 'Projekt 07', 'Detaj ndërtimi'], ['assets/imazhe3.jpg', 'Projekt 08', 'Rezidencë private'], ['assets/imazhe4.jpg', 'Projekt 09', 'Hapësirë familjare'], ['assets/imazhe8.jpg', 'Projekt 10', 'Loft urban'], ['assets/imazhe9.jpg', 'Projekt 11', 'Kompleks komercial'], ['assets/imazhe11.jpg', 'Projekt 12', 'Shtëpi malore']
];

const translations = {
  sq: { nav: ['Rreth nesh', 'Shërbimet', 'Koleksionet', 'Projektet', 'Kontakti'], heroLead: 'Dyer, dritare dhe fasada të menduara si pjesë e arkitekturës — të prodhuara me saktësi, të instaluara për të zgjatur.', heroButton: 'Shiko koleksionet', aboutEyebrow: 'Një tjetër mënyrë për të hyrë në dritë', formButton: 'Dërgo kërkesën', lang: 'SQ' },
  en: { nav: ['About', 'Services', 'Collections', 'Projects', 'Contact'], heroLead: 'Doors, windows and façades considered as architecture — made with precision, installed to last.', heroButton: 'Explore collections', aboutEyebrow: 'A different way into the light', formButton: 'Send enquiry', lang: 'EN' },
  fr: { nav: ['À propos', 'Services', 'Collections', 'Projets', 'Contact'], heroLead: 'Des portes, fenêtres et façades pensées comme de l’architecture — fabriquées avec précision, installées pour durer.', heroButton: 'Voir les collections', aboutEyebrow: 'Une autre façon d’entrer dans la lumière', formButton: 'Envoyer la demande', lang: 'FR' },
  de: { nav: ['Über uns', 'Leistungen', 'Kollektionen', 'Projekte', 'Kontakt'], heroLead: 'Türen, Fenster und Fassaden als Architektur gedacht — präzise gefertigt, für Dauer installiert.', heroButton: 'Kollektionen ansehen', aboutEyebrow: 'Ein anderer Weg ins Licht', formButton: 'Anfrage senden', lang: 'DE' }
};

let currentLanguage = 'sq';
let productIndex = 0;
let dragStartX = null;
let isDragging = false;
let lastFocusedElement = null;
const assistantHistory = [];

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

function initIntro() {
  const finish = () => document.documentElement.classList.add('is-ready');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) finish();
  else window.setTimeout(finish, 650);
}

function initHeader() {
  const header = $('#siteHeader');
  const menuToggle = $('#menuToggle');
  const mobileMenu = $('#mobileMenu');
  const updateHeader = () => { header.classList.toggle('is-scrolled', window.scrollY > 30); $('#scrollTop').classList.toggle('is-visible', window.scrollY > 520); };
  updateHeader(); window.addEventListener('scroll', updateHeader, { passive: true });
  const closeMenu = () => { menuToggle.classList.remove('is-open'); menuToggle.setAttribute('aria-expanded', 'false'); mobileMenu.classList.remove('is-open'); mobileMenu.setAttribute('aria-hidden', 'true'); document.body.classList.remove('is-menu-open'); };
  menuToggle.addEventListener('click', () => { const open = !mobileMenu.classList.contains('is-open'); menuToggle.classList.toggle('is-open', open); menuToggle.setAttribute('aria-expanded', String(open)); mobileMenu.classList.toggle('is-open', open); mobileMenu.setAttribute('aria-hidden', String(!open)); document.body.classList.toggle('is-menu-open', open); });
  $$('.mobile-menu a').forEach(link => link.addEventListener('click', closeMenu));
  $('#scrollTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  const sections = $$('main section[id]');
  const navObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { $$('.primary-nav a').forEach(a => a.classList.toggle('is-active', a.dataset.nav === entry.target.id)); } }), { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
  sections.forEach(section => navObserver.observe(section));
}

function initReveal() {
  const elements = $$('.reveal');
  if (!('IntersectionObserver' in window)) { elements.forEach(el => el.classList.add('is-visible')); return; }
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), { threshold: .12, rootMargin: '0px 0px -30px' });
  elements.forEach(el => observer.observe(el));
}

function initCounters() {
  const counters = $$('[data-counter]');
  const run = el => { const target = Number(el.dataset.counter); let start = 0; const duration = 900; const started = performance.now(); const step = now => { const progress = Math.min((now - started) / duration, 1); el.textContent = Math.floor(progress * target); if (progress < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); };
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { run(entry.target); observer.unobserve(entry.target); } }), { threshold: .6 }); counters.forEach(counter => observer.observe(counter));
}

function renderProjects() {
  const grid = $('#projectGrid');
  grid.innerHTML = projectData.map((project, index) => `<article class="project-item${index > 4 ? ' is-hidden' : ''}"><img loading="lazy" decoding="async" src="${project[0]}" alt="${project[1]} — ${project[2]}"><div class="project-item__caption"><span>${project[1]}</span><span>${project[2]}</span></div></article>`).join('');
  $('#showMoreGallery').addEventListener('click', event => { const hidden = $$('.project-item.is-hidden'); const show = hidden.length > 0; hidden.forEach(item => item.classList.toggle('is-hidden', !show)); event.currentTarget.textContent = show ? 'Mbyll projektet' : 'Shfaq të gjitha projektet'; event.currentTarget.setAttribute('aria-expanded', String(show)); });
}

function renderProductRail() {
  $('#productRail').innerHTML = productData.map((product, index) => `<button type="button" data-product-index="${index}" class="${index === productIndex ? 'is-active' : ''}"><span>${String(index + 1).padStart(2, '0')}</span><span>${product.name}</span></button>`).join('');
  $$('#productRail button').forEach(button => button.addEventListener('click', () => renderProduct(Number(button.dataset.productIndex))));
}

function renderProduct(index, direction = 1) {
  productIndex = (index + productData.length) % productData.length;
  const product = productData[productIndex];
  const card = $('#productCard');
  card.classList.remove('is-dragging');
  card.style.opacity = '0'; card.style.transform = `translateX(${direction * 18}px)`;
  window.clearTimeout(renderProduct.timer);
  renderProduct.timer = window.setTimeout(() => {
    card.innerHTML = `<div class="product-card__media"><img src="${product.image}" alt="${product.name}" decoding="async"></div><div class="product-card__info"><div><span class="product-card__kicker">MS / Collection ${String(productIndex + 1).padStart(2, '0')}</span><h3>${product.name}</h3><p class="product-card__desc">${product.description}</p></div><div class="product-card__bottom"><span class="product-card__material">Alumin / metal / xham</span><button class="product-open" type="button" aria-label="Shiko detajet për ${product.name}">Shiko detajet</button></div></div>`;
    card.style.opacity = '1'; card.style.transform = 'translateX(0)';
  }, 90);
  $('#productCount').textContent = `${String(productIndex + 1).padStart(2, '0')} / ${String(productData.length).padStart(2, '0')}`;
  $$('#productRail button').forEach(button => button.classList.toggle('is-active', Number(button.dataset.productIndex) === productIndex));
}

function initDeck() {
  renderProductRail(); renderProduct(productIndex);
  $('#prevProduct').addEventListener('click', () => renderProduct(productIndex - 1, -1));
  $('#nextProduct').addEventListener('click', () => renderProduct(productIndex + 1, 1));
  const deck = $('#productDeck');
  deck.addEventListener('click', event => { const trigger = event.target.closest('.product-open'); if (!trigger) return; event.stopPropagation(); openProductModal(productData[productIndex]); });
  deck.addEventListener('keydown', event => { if (event.key === 'ArrowRight' || event.key === 'ArrowDown') { event.preventDefault(); renderProduct(productIndex + 1, 1); } if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') { event.preventDefault(); renderProduct(productIndex - 1, -1); } });
  deck.addEventListener('pointerdown', event => { if (event.target.closest('button, a, input, textarea')) return; dragStartX = event.clientX; isDragging = true; $('#productCard').classList.add('is-dragging'); deck.setPointerCapture(event.pointerId); });
  deck.addEventListener('pointermove', event => { if (!isDragging || dragStartX === null) return; const delta = event.clientX - dragStartX; $('#productCard').style.transform = `translateX(${delta}px) rotate(${delta / 28}deg)`; });
  const finishDrag = event => { if (!isDragging) return; const delta = event.clientX - dragStartX; isDragging = false; dragStartX = null; if (event.pointerId !== undefined && deck.hasPointerCapture(event.pointerId)) deck.releasePointerCapture(event.pointerId); $('#productCard').classList.remove('is-dragging'); if (Math.abs(delta) > 45) renderProduct(productIndex + (delta < 0 ? 1 : -1), delta < 0 ? 1 : -1); else $('#productCard').style.transform = 'translateX(0) rotate(0)'; };
  deck.addEventListener('pointerup', finishDrag); deck.addEventListener('pointercancel', finishDrag);
}

function openProductModal(product) {
  const modal = $('#productModal');
  lastFocusedElement = document.activeElement;
  $('#modalContent').innerHTML = `<div class="modal-product"><div class="modal-product__image"><img src="${product.image}" alt="${product.name}"></div><div class="modal-product__info"><span class="eyebrow">MS / ${product.id}</span><h2 id="modalTitle">${product.name}</h2><p>${product.description}</p><p><em>${product.motivation}</em></p><ul>${product.features.map(feature => `<li>${feature}</li>`).join('')}</ul><form class="modal-product__form" action="https://formspree.io/f/xpwlnaqw" method="POST"><input type="hidden" name="Lloji i derës" value="${product.name}"><label for="modalName">Emri *</label><input id="modalName" name="Emri" type="text" autocomplete="name" required><label for="modalEmail">Email *</label><input id="modalEmail" name="Email" type="email" autocomplete="email" required><label for="modalPhone">Telefoni *</label><input id="modalPhone" name="Numri i telefonit" type="tel" autocomplete="tel" required><label for="modalAddress">Adresa</label><textarea id="modalAddress" name="Adresa" rows="2"></textarea><label for="modalNotes">Shënime</label><textarea id="modalNotes" name="Shënimet" rows="3"></textarea><button type="submit">Kërko ofertë për ${product.name}</button><p class="form-status modal-form-status" role="status"></p></form></div></div>`;
  modal.classList.add('is-open'); modal.setAttribute('aria-hidden', 'false'); document.body.classList.add('is-menu-open'); window.requestAnimationFrame(() => $('#modalName').focus());
  const form = $('.modal-product__form'); form.addEventListener('submit', handleFormSubmit);
}

function closeProductModal() { const modal = $('#productModal'); const wasOpen = modal.classList.contains('is-open'); modal.classList.remove('is-open'); modal.setAttribute('aria-hidden', 'true'); document.body.classList.remove('is-menu-open'); if (wasOpen && lastFocusedElement && typeof lastFocusedElement.focus === 'function') lastFocusedElement.focus(); lastFocusedElement = null; }
function initModal() { $$('[data-close-modal]').forEach(element => element.addEventListener('click', closeProductModal)); document.addEventListener('keydown', event => { if (event.key === 'Escape') { if ($('#productModal').classList.contains('is-open')) closeProductModal(); closeAssistant(); } }); }

async function handleFormSubmit(event) {
  event.preventDefault(); const form = event.currentTarget; const status = form.id === 'contactForm' ? $('#formStatus') : $('.modal-form-status', form); const button = $('button[type="submit"]', form); if (button) button.disabled = true;
  try { const response = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } }); if (!response.ok) throw new Error('Request failed'); if (status) status.textContent = 'Faleminderit — do t’ju kontaktojmë së shpejti.'; form.reset(); } catch { if (status) status.textContent = 'Nuk u dërgua. Ju lutem na telefononi direkt.'; } finally { if (button) button.disabled = false; }
}

function initForms() { const form = $('#contactForm'); form.addEventListener('submit', handleFormSubmit); }

function initVideo() { const video = $('#craftVideo'); const source = $('source', video); const loadVideo = () => { if (source.dataset.src && !source.src) { source.src = source.dataset.src; video.load(); } }; const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { loadVideo(); observer.disconnect(); } }), { rootMargin: '300px' }); observer.observe(video); }

function initHeroVideo() { const video = $('#heroVideo'); if (!video) return; video.muted = true; video.playsInline = true; const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches; const play = () => { if (!reduced) video.play().catch(() => {}); }; video.addEventListener('canplay', () => { video.classList.add('is-ready'); play(); }, { once: true }); video.addEventListener('loadeddata', () => video.classList.add('is-ready'), { once: true }); if (video.readyState >= 3) { video.classList.add('is-ready'); play(); } document.addEventListener('visibilitychange', () => { if (!document.hidden) play(); }); window.addEventListener('pointerdown', play, { once: true, passive: true }); }

function updateLanguage() {
  const next = translations[currentLanguage]; $$('.primary-nav a').forEach((link, index) => { link.textContent = next.nav[index]; }); const mobileLabels = [next.nav[0], next.nav[1], currentLanguage === 'sq' ? 'Dritaret' : 'Windows', currentLanguage === 'sq' ? 'Dyer' : 'Doors', currentLanguage === 'sq' ? 'Sisteme rrëshqitëse' : 'Sliding systems', next.nav[2], currentLanguage === 'sq' ? 'Zhvillimet' : 'Developments', next.nav[3], currentLanguage === 'sq' ? 'Partnerët' : 'Partners', next.nav[4]]; $$('.mobile-menu a').forEach((link, index) => { if (mobileLabels[index]) link.textContent = mobileLabels[index]; }); $('.hero-lede').textContent = next.heroLead; $('.hero-actions .button span').textContent = next.heroButton; $('.manifesto-copy .eyebrow').textContent = next.aboutEyebrow; $('.contact-form-wrap .button span').textContent = next.formButton; $('#languageToggle').textContent = next.lang; document.documentElement.lang = currentLanguage; try { localStorage.setItem('ms-language', currentLanguage); } catch {}
}
function initLanguage() { try { const saved = localStorage.getItem('ms-language'); if (saved && translations[saved]) currentLanguage = saved; } catch {} updateLanguage(); $('#languageToggle').addEventListener('click', () => { const keys = Object.keys(translations); currentLanguage = keys[(keys.indexOf(currentLanguage) + 1) % keys.length]; updateLanguage(); }); }

function closeAssistant() { $('#assistant').classList.remove('is-open'); }
async function askAssistant(message) { const text = message.trim(); if (!text) return; const response = $('#assistantResponse'); response.textContent = 'Po përgatis përgjigjen…'; assistantHistory.push({ role: 'user', content: text }); try { const result = await fetch('/.netlify/functions/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: assistantHistory, language: currentLanguage }) }); const data = await result.json(); if (!result.ok || !data.reply) throw new Error(data.error || 'Assistant unavailable'); response.textContent = data.reply; assistantHistory.push({ role: 'assistant', content: data.reply }); } catch { const fallback = { Koleksionet: 'Kemi 8 modele dere: Aurora, Elegance, Privata, Polaris, Verticalis, Architectura, Crystal dhe Minimalis. Shikoni katalogun për detaje.', Instalimi: 'Ofrojmë instalim profesional nga teknikët tanë. Na kontaktoni në +377 44 877 682 për të koordinuar një vizitë.', Kontakt: 'Telefon: +377 44 877 682\nEmail: halitisebastian1@gmail.com\nAdresa: Skifteraj, 61000, Kosovë' }; response.textContent = fallback[text] || 'Për një përgjigje të personalizuar, na kontaktoni në +377 44 877 682 ose përdorni formularin e konsultimit.'; } }
function initAssistant() { $('#assistantToggle').addEventListener('click', () => $('#assistant').classList.toggle('is-open')); $('#assistantClose').addEventListener('click', closeAssistant); $$('[data-prompt]').forEach(button => button.addEventListener('click', () => askAssistant(button.dataset.prompt))); $('#assistantForm').addEventListener('submit', event => { event.preventDefault(); const input = $('#assistantInput'); askAssistant(input.value); input.value = ''; }); $('#assistantClear').addEventListener('click', () => { assistantHistory.length = 0; $('#assistantResponse').textContent = 'Si mund t’ju ndihmojmë?'; }); }


function initMagnetic() { if (!window.matchMedia('(pointer: fine)').matches) return; $$('.magnetic').forEach(button => { button.addEventListener('pointermove', event => { const rect = button.getBoundingClientRect(); const x = (event.clientX - rect.left - rect.width / 2) * .12; const y = (event.clientY - rect.top - rect.height / 2) * .12; button.style.transform = `translate(${x}px, ${y}px)`; }); button.addEventListener('pointerleave', () => { button.style.transform = ''; }); }); }

document.addEventListener('DOMContentLoaded', () => { initIntro(); initHeader(); initReveal(); initCounters(); renderProjects(); initDeck(); initModal(); initForms(); initVideo(); initHeroVideo(); initLanguage(); initAssistant(); initMagnetic(); $('#currentYear').textContent = new Date().getFullYear(); });
