const languages = ['ru', 'kk', 'en', 'fi'];
const languageSelect = document.querySelector('#language');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const largeViewport = matchMedia('(min-width: 701px)');
const toolbar = document.querySelector('.archive-toolbar');
const filterButtons = [...toolbar.querySelectorAll('[data-filter]')];
const cards = [...document.querySelectorAll('.material-card')];
const resultCount = toolbar.querySelector('.result-count');
const viewer = document.querySelector('.viewer');
const viewerPhoto = viewer.querySelector('.viewer-photo');
const viewerImage = viewer.querySelector('#viewer-image');
const viewerTitle = viewer.querySelector('#viewer-title');
const modeButtons = [...viewer.querySelectorAll('.mode-filter button')];
const processSection = document.querySelector('.assessment');
const steps = [...processSection.querySelectorAll('[data-step]')];
const preview = processSection.querySelector('.process-preview');
const frames = [...preview.querySelectorAll('[data-frame]')];
const processName = preview.querySelector('[data-process-name]');
const processIndex = preview.querySelector('[data-process-index]');
const hero = document.querySelector('.hero');
const application = document.querySelector('#apply');
const mobileContact = document.querySelector('.mobile-contact');
const participant = document.querySelector('.participant');
const copyStatus = participant.querySelector('.copy-status');

const observations = {
  angle: { key: 'noteAngle', point: [62, 55] },
  section: { key: 'noteSection', point: [51, 69] },
  bead: { key: 'noteBead', point: [60, 50] },
  bw: { key: 'noteBW', point: [48, 53] },
  fw: { key: 'noteFW', point: [52, 54] },
  edge: { key: 'noteEdge', point: [41, 47] },
};
const modeNotes = { original: 'originalNote', annotation: 'markNote', mono: 'monoNote' };

function readPreference(storage, key) {
  try { return window[storage].getItem(key); }
  catch { return null; }
}

function writePreference(storage, key, value) {
  try { window[storage].setItem(key, value); }
  catch { /* The current page remains usable without storage. */ }
}

function createCode() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const letters = Array.from({ length: 3 }, () => alphabet[Math.floor(Math.random() * alphabet.length)]);
  const number = String(Math.floor(Math.random() * 900) + 100);
  return letters.join('') + '-' + number;
}

let code = readPreference('sessionStorage', 'findarArchiveCode');
if (!code || !/^[A-Z]{3}-\d{3}$/.test(code)) {
  code = createCode();
  writePreference('sessionStorage', 'findarArchiveCode', code);
}

let language = 'ru';
let activeFilter = 'all';
let activeCard = null;
let activeMode = 'original';
let activeStep = 0;
let layoutFrame = 0;
let activeAnimations = [];

function copy(key) {
  return archiveCopy[key][languages.indexOf(language)];
}

function updateCount() {
  const visible = cards.filter(card => !card.hidden).length;
  resultCount.textContent = copy('count').replace('{total}', cards.length).replace('{visible}', visible);
}

function renderMode(mode) {
  activeMode = mode;
  viewerPhoto.dataset.mode = mode;
  modeButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.mode === mode)));
  viewer.querySelector('#viewer-note').textContent = copy(modeNotes[mode]);
}

function renderViewer() {
  if (!activeCard) return;
  const observation = observations[activeCard.dataset.id];
  const title = activeCard.querySelector('h3').textContent;
  viewer.querySelector('#viewer-kind').textContent = activeCard.querySelector('.material-caption .mono').textContent;
  viewerTitle.textContent = title;
  viewerImage.alt = title;
  viewer.querySelector('#viewer-observation').textContent = copy(observation.key);
  renderMode(activeMode);
}

function selectStep(index) {
  activeStep = index;
  steps.forEach((step, i) => step.classList.toggle('is-current', i === index));
  frames.forEach((frame, i) => frame.classList.toggle('is-current', i === index));
  processName.textContent = steps[index].querySelector('h3').textContent;
  processIndex.textContent = String(index + 1).padStart(2, '0') + ' / 03';
}

function setLanguage(value) {
  language = languages.includes(value) ? value : 'ru';
  document.documentElement.lang = language;
  languageSelect.value = language;
  document.title = copy('pageTitle');
  document.querySelector('meta[name="description"]').content = copy('meta');
  document.querySelectorAll('[data-copy]').forEach(element => { element.textContent = copy(element.dataset.copy); });
  document.querySelectorAll('[data-label]').forEach(element => element.setAttribute('aria-label', copy(element.dataset.label)));
  document.querySelectorAll('[data-alt]').forEach(element => { element.alt = copy(element.dataset.alt); });
  const message = encodeURIComponent(copy('message') + code);
  document.querySelectorAll('.wa-link').forEach(link => { link.href = 'https://wa.me/77017170111?text=' + message; });
  copyStatus.textContent = '';
  updateCount();
  renderViewer();
  selectStep(activeStep);
}

function getRequestedFilter() {
  const requested = new URL(location.href).searchParams.get('material');
  return filterButtons.some(button => button.dataset.filter === requested) ? requested : 'all';
}

function applyFilter(kind, updateUrl = true) {
  activeAnimations.forEach(animation => animation.cancel());
  activeAnimations = [];
  const animate = !reduceMotion.matches && typeof Element.prototype.animate === 'function';
  const previousPositions = animate ? new Map(cards.filter(card => !card.hidden).map(card => [card, card.getBoundingClientRect()])) : null;

  activeFilter = kind;
  for (const card of cards) card.hidden = kind !== 'all' && card.dataset.kind !== kind;
  for (const button of filterButtons) button.setAttribute('aria-pressed', String(button.dataset.filter === activeFilter));
  updateCount();

  if (previousPositions && updateUrl) {
    for (const card of cards.filter(element => !element.hidden)) {
      const before = previousPositions.get(card);
      const after = card.getBoundingClientRect();
      const start = before ? { transform: `translate(${before.left - after.left}px, ${before.top - after.top}px)` } : { opacity: .45, transform: 'translateY(8px)' };
      activeAnimations.push(card.animate([start, { opacity: 1, transform: 'translate(0)' }], { duration: 230, easing: 'cubic-bezier(.22,.7,.2,1)' }));
    }
  }
  if (updateUrl) {
    const url = new URL(location.href);
    if (kind === 'all') url.searchParams.delete('material');
    else url.searchParams.set('material', kind);
    history.replaceState(history.state, '', url);
  }
}

function showMaterial(card, source) {
  activeCard = card;
  activeMode = 'original';
  const original = card.querySelector('img');
  viewerImage.width = original.width;
  viewerImage.height = original.height;
  viewerImage.src = source;
  const [x, y] = observations[card.dataset.id].point;
  viewerPhoto.style.setProperty('--point-x', x + '%');
  viewerPhoto.style.setProperty('--point-y', y + '%');
  renderViewer();
  viewer.showModal();
  viewerTitle.focus({ preventScroll: true });
}

for (const button of filterButtons) {
  button.addEventListener('click', () => {
    if (activeFilter !== button.dataset.filter) applyFilter(button.dataset.filter);
  });
}
addEventListener('popstate', () => applyFilter(getRequestedFilter(), false));

if (typeof viewer.showModal === 'function') {
  for (const card of cards) {
    const link = card.querySelector('a');
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      showMaterial(card, link.href);
    });
  }
  viewer.addEventListener('close', () => {
    activeCard?.querySelector('a').focus({ preventScroll: true });
    activeCard = null;
  });
}

for (const button of modeButtons) button.addEventListener('click', () => renderMode(button.dataset.mode));

function synchroniseScenes() {
  layoutFrame = 0;
  const showPreview = largeViewport.matches && !reduceMotion.matches;
  processSection.classList.toggle('is-enhanced', showPreview);
  preview.hidden = !showPreview;
  if (showPreview) {
    let current = 0;
    const threshold = innerHeight * .62;
    for (const [index, step] of steps.entries()) {
      if (step.getBoundingClientRect().top <= threshold) current = index;
    }
    if (current !== activeStep) selectStep(current);
  }
  const isMobile = !largeViewport.matches;
  const reading = hero.getBoundingClientRect().bottom < 0 && application.getBoundingClientRect().top > innerHeight * .85;
  mobileContact.hidden = !isMobile || !reading;
}

function requestSceneSync() {
  if (!layoutFrame) layoutFrame = requestAnimationFrame(synchroniseScenes);
}

addEventListener('scroll', requestSceneSync, { passive: true });
addEventListener('resize', requestSceneSync);
reduceMotion.addEventListener('change', requestSceneSync);
largeViewport.addEventListener('change', requestSceneSync);
requestSceneSync();

participant.querySelector('#participant-code').textContent = code;
participant.querySelector('.copy-button').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(code);
    copyStatus.textContent = copy('copied');
  } catch {
    copyStatus.textContent = copy('copyError');
  }
});

languageSelect.addEventListener('change', () => {
  setLanguage(languageSelect.value);
  writePreference('localStorage', 'findarLang', language);
});

setLanguage(readPreference('localStorage', 'findarLang'));
applyFilter(getRequestedFilter(), false);
toolbar.hidden = false;
participant.hidden = false;
languageSelect.closest('label').hidden = false;
