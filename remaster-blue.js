'use strict';

// Static Russian text in index.html is the no-script fallback.
const strings = {
  skip: ['Skip to content', 'Мазмұнға өту', 'Siirry sisältöön'],
  navLabel: ['Sections', 'Бөлімдер', 'Osat'],
  navLanguage: ['Language', 'Тіл', 'Kieli'],
  navTask: ['Work order', 'Тапсырма', 'Tehtävä'],
  navTest: ['Assessment', 'Сынақ', 'Arviointi'],
  navFaq: ['Questions', 'Сұрақтар', 'Kysymykset'],
  heroKicker: ['Practical welder assessment · Kazakhstan', 'Дәнекерлеушілерді практикалық бағалау · Қазақстан', 'Hitsaajien käytännön arviointi · Kazakstan'],
  heroTitle: ['Choose your welding task.', 'Дәнекерлеу тапсырмасын таңдаңыз.', 'Valitse hitsaustehtävä.'],
  heroIntro: [
    'Build a sample task by selecting a process and joint type. Review the drawing and its symbols, then get in touch about the assessment.',
    'Әдіс пен қосылыс түрін таңдап, тапсырма үлгісін құрастырыңыз. Сызба мен белгілерді қарап, сынаққа қатысуды талқылаңыз.',
    'Kokoa esimerkkitehtävä valitsemalla prosessi ja liitostyyppi. Tutustu piirustukseen ja merkintöihin, ota sitten yhteyttä arvioinnista.',
  ],
  heroAction: ['Build a work order', 'Тапсырманы құрастыру', 'Kokoa tehtävä'],
  heroSecondary: ['How the assessment works', 'Сынақ қалай өтеді', 'Miten arviointi etenee'],
  heroSketch: ['Training diagram of the joint', 'Қосылыстың оқу сызбасы', 'Liitoksen harjoituspiirros'],
  heroStrip: ['Welding designations', 'Дәнекерлеу белгілері', 'Hitsausmerkinnät'],
  stripMethod: ['Welding processes', 'Дәнекерлеу әдістері', 'Hitsausprosessit'],
  stripJoint: ['Weld types', 'Жік түрлері', 'Hitsityypit'],
  stripPosition: ['Vertical upward', 'Тігінен төменнен жоғары', 'Pystysuunnassa ylöspäin'],
  taskKicker: ['Assessment work order', 'Сынақ картасы', 'Arvioinnin tehtäväkortti'],
  taskTitle: ['Configure your task', 'Тапсырманы баптаңыз', 'Määritä tehtäväsi'],
  controlsLabel: ['Work order configuration', 'Тапсырма параметрлері', 'Tehtävän valinnat'],
  methodLegend: ['Welding process', 'Дәнекерлеу әдісі', 'Hitsausprosessi'],
  method135Short: ['Solid wire', 'Тұтас сым', 'Umpilanka'],
  method136Short: ['Flux-cored wire', 'Ұнтақты сым', 'Täytelanka'],
  jointLegend: ['Weld type', 'Жік түрі', 'Hitsityyppi'],
  jointBw: ['Butt weld', 'Түйіспелі жік', 'Päittäishitsi'],
  jointFw: ['Fillet weld', 'Бұрыштық жік', 'Pienahitsi'],
  taskAction: ['Discuss this option', 'Осы нұсқаны талқылау', 'Keskustele tästä vaihtoehdosta'],
  shareAction: ['Copy work order link', 'Тапсырма сілтемесін көшіру', 'Kopioi tehtävälinkki'],
  shareFallback: ['Link to copy', 'Көшірілетін сілтеме', 'Kopioitava linkki'],
  viewLabel: ['Work order view', 'Картаны көрсету түрі', 'Tehtäväkortin näkymä'],
  viewDiagram: ['Diagram', 'Сызба', 'Piirros'],
  viewLabels: ['Symbols', 'Белгілер', 'Merkinnät'],
  imageCaption: ['Training illustration of the welding position', 'Дәнекерлеу қалпының оқу сызбасы', 'Hitsausasennon harjoituskuva'],
  detailMethod: ['Process', 'Әдіс', 'Prosessi'],
  detailPosition: ['Position', 'Қалып', 'Asento'],
  detailWire: ['Wire', 'Сым', 'Lanka'],
  diagramError: ['The drawing could not be loaded. The work order still shows its designations.', 'Сызба жүктелмеді. Белгілер тапсырма картасында қолжетімді.', 'Piirrosta ei voitu ladata. Merkinnät löytyvät tehtäväkortista.'],
  assessmentKicker: ['From application to feedback', 'Өтінімнен нәтижені талдауға дейін', 'Yhteydenotosta palautteeseen'],
  assessmentTitle: ['How the assessment works', 'Сынақ қалай өтеді', 'Miten arviointi etenee'],
  step1Title: ['Discuss your profile', 'Тәжірибені талқылау', 'Keskustele kokemuksestasi'],
  step1Text: ['Share your experience and usual processes so we can agree on the assessment format.', 'Сынақ форматын келісу үшін тәжірибеңіз бен қолданатын әдістеріңізді жазыңыз.', 'Kerro kokemuksestasi ja käyttämistäsi prosesseista, jotta arvioinnin toteutuksesta voidaan sopia.'],
  step2Title: ['Receive a task', 'Тапсырманы алу', 'Vastaanota tehtävä'],
  step2Text: ['You will receive requirements for the joint, position and the work itself.', 'Қосылысқа, қалыпқа және жұмысты орындауға қойылатын талаптарды аласыз.', 'Saat liitosta, asentoa ja työn toteutusta koskevat vaatimukset.'],
  step3Title: ['Weld the sample', 'Үлгіні дәнекерлеу', 'Hitsaa koekappale'],
  step3Text: ['Weld a sample at the station according to the agreed task.', 'Келісілген тапсырма бойынша жұмыс орнында үлгі дәнекерлеңіз.', 'Hitsaa koekappale työpisteellä sovitun tehtävän mukaan.'],
  step4Title: ['Review the result', 'Нәтижені талдау', 'Käy tulos läpi'],
  step4Text: ['Discuss the assessor’s observations and next steps after the sample has been checked.', 'Үлгіні тексергеннен кейін маманның байқағанын және келесі қадамдарды талқылаңыз.', 'Keskustele arvioijan havainnoista ja jatkosta koekappaleen tarkastuksen jälkeen.'],
  workshopCaption: ['Welding a joint', 'Қосылысты дәнекерлеу', 'Liitoksen hitsaus'],
  checksTitle: ['Possible inspection methods', 'Қолданылуы мүмкін бақылау әдістері', 'Mahdolliset tarkastusmenetelmät'],
  checkVt: ['Visual testing', 'Визуалды бақылау', 'Silmämääräinen tarkastus'],
  checkUt: ['Ultrasonic testing', 'Ультрадыбыстық бақылау', 'Ultraäänitarkastus'],
  checkPt: ['Penetrant testing', 'Капиллярлық бақылау', 'Tunkeumanestetarkastus'],
  checksNote: ['Inspection methods and assessment conditions are confirmed for your specific task.', 'Бақылау әдістері мен сынақ шарттары тапсырмаңызға қарай нақтыланады.', 'Tarkastusmenetelmät ja arvioinnin ehdot vahvistetaan tehtäväkohtaisesti.'],
  faqTitle: ['Before the assessment', 'Сынақ алдында', 'Ennen arviointia'],
  question1: ['How do I choose between 135 and 136?', '135 пен 136 әдісін қалай таңдауға болады?', 'Miten valitsen prosessin 135 tai 136?'],
  answer1: ['135 uses solid wire and 136 uses flux-cored wire. Choose the process you have used or want to demonstrate.', '135 әдісінде тұтас сым, 136 әдісінде ұнтақты сым қолданылады. Қолданып жүрген немесе бағалаудан өткіңіз келетін әдісті таңдаңыз.', 'Prosessi 135 käyttää umpilankaa ja 136 täytelankaa. Valitse prosessi, jota olet käyttänyt tai jossa haluat osoittaa osaamisesi.'],
  question2: ['What does PF mean?', 'PF нені білдіреді?', 'Mitä PF tarkoittaa?'],
  answer2: ['It is a vertical position in which welding progresses upward.', 'Бұл дәнекерлеу төменнен жоғары орындалатын тік қалып.', 'PF on pystyasento, jossa hitsaus etenee alhaalta ylöspäin.'],
  question3: ['What should I prepare before applying?', 'Өтінім үшін не дайындау керек?', 'Mitä tarvitsen yhteydenottoa varten?'],
  answer3: ['Give your name, city and welding experience. You can attach a short CV.', 'Атыңызды, қалаңызды және дәнекерлеу тәжірибеңізді көрсетіңіз. Қысқаша түйіндеме тіркеуге болады.', 'Kerro nimesi, asuinpaikkasi ja hitsauskokemuksesi. Voit liittää lyhyen ansioluettelon.'],
  question4: ['What happens after I send a message?', 'Хабарлама жібергеннен кейін не болады?', 'Mitä tapahtuu viestin lähettämisen jälkeen?'],
  answer4: ['FINDAR will clarify your experience and assessment conditions. The date and work order are agreed separately.', 'FINDAR тәжірибеңіз бен сынақ шарттарын нақтылайды. Күні мен тапсырма параметрлері бөлек келісіледі.', 'FINDAR tarkentaa kokemustasi ja arvioinnin ehtoja. Päivästä ja tehtävästä sovitaan erikseen.'],
  contactKicker: ['Register your interest in the assessment', 'Практикалық бағалауға жазылу', 'Ilmoittaudu käytännön arviointiin'],
  contactTitle: ['Discuss your assessment', 'Сынақты талқылау', 'Keskustele arvioinnista'],
  contactIntro: ['Message FINDAR about your experience.', 'FINDAR-ға жазып, тәжірибеңізді сипаттаңыз.', 'Kerro FINDARille kokemuksestasi.'],
  contactDynamic: ['Your chosen task and participant code will appear in the message.', 'Таңдаған тапсырмаңыз бен қатысушы коды хабарламада көрсетіледі.', 'Valitsemasi tehtävä ja osallistujakoodi lisätään viestiin.'],
  contactAction: ['Message us on WhatsApp', 'WhatsApp арқылы жазу', 'Kirjoita WhatsAppissa'],
  contactSelection: ['Current selection', 'Ағымдағы таңдау', 'Nykyinen valinta'],
  contactCode: ['Participant code', 'Қатысушы коды', 'Osallistujakoodi'],
  copyCode: ['Copy code', 'Кодты көшіру', 'Kopioi koodi'],
  footerIntro: ['Practical welder assessment', 'Дәнекерлеушілерді практикалық бағалау', 'Hitsaajien käytännön arviointi'],
  backTop: ['Back to top ↑', 'Жоғары ↑', 'Ylös ↑'],
};

const dynamic = {
  title: ['FINDAR — Карта испытания', 'FINDAR — Assessment work order', 'FINDAR — Сынақ картасы', 'FINDAR — Arvioinnin tehtäväkortti'],
  process135: ['MAG, сплошная проволока', 'MAG, solid wire', 'MAG, тұтас сым', 'MAG, umpilanka'],
  process136: ['MAG, порошковая проволока', 'MAG, flux-cored wire', 'MAG, ұнтақты сым', 'MAG, täytelanka'],
  millimetres: ['мм', 'mm', 'мм', 'mm'],
  diagramAlt: ['Учебная схема', 'Training diagram', 'Оқу сызбасы', 'Harjoituspiirros'],
  shareDone: ['Ссылка скопирована', 'Work order link copied', 'Сілтеме көшірілді', 'Tehtävälinkki kopioitu'],
  shareManual: ['Скопируйте ссылку из поля.', 'Copy the link from the field.', 'Сілтемені өрістен көшіріңіз.', 'Kopioi linkki kentästä.'],
  codeDone: ['Код скопирован', 'Code copied', 'Код көшірілді', 'Koodi kopioitu'],
  codeManual: ['Выделите и скопируйте код.', 'Select and copy the code.', 'Кодты белгілеп, көшіріңіз.', 'Valitse ja kopioi koodi.'],
  message: [
    'Здравствуйте! Хочу обсудить практическое испытание FINDAR.',
    'Hello! I would like to discuss the FINDAR practical assessment.',
    'Сәлеметсіз бе! FINDAR практикалық сынағын талқылағым келеді.',
    'Hei! Haluaisin keskustella FINDARin käytännön arvioinnista.',
  ],
};

const languages = ['ru', 'en', 'kk', 'fi'];
const sheets = new Map([
  ['135-bw', 'welding-position-bw-pf.png'],
  ['135-fw', 'welding-position-fw-pf.png'],
  ['136-bw', 'welding-position-bw-pf-bs.png'],
  ['136-fw', 'welding-position-fw-pf-ml.png'],
]);
const wires = {135: 'G3Si1 Ø1.2', 136: 'T 50 6 1.5Ni Ø1.2'};
const form = document.querySelector('#task-controls');
const figure = document.querySelector('#diagram');
const imageFrame = figure.querySelector('.task-image');
const imageStatus = document.querySelector('#diagram-status');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const originalStrings = new Map();
let language = readPreference('findarLang', 'localStorage');
if (!languages.includes(language)) language = 'ru';
let state = stateFromUrl();
let renderedSheet = '135-bw';
let imageRevision = 0;
let pendingImage = null;
const code = readPreference('findarBlueCode', 'sessionStorage') || ('FND-' + Math.floor(100000 + Math.random() * 900000));
savePreference('findarBlueCode', code, 'sessionStorage');

document.querySelectorAll('[data-copy], [data-aria]').forEach(element => {
  const key = element.dataset.copy || element.dataset.aria;
  originalStrings.set(key, element.dataset.copy ? element.textContent : element.getAttribute('aria-label'));
});

function readPreference(key, storage) {
  try { return window[storage].getItem(key); } catch { return null; }
}

function savePreference(key, value, storage) {
  try { window[storage].setItem(key, value); } catch { /* Preferences remain usable in this tab. */ }
}

function stateFromUrl() {
  const query = new URL(location.href).searchParams;
  const joint = query.get('joint')?.toLowerCase() === 'fw' ? 'fw' : 'bw';
  return {method: query.get('method') === '136' ? '136' : '135', joint};
}

function taskUrl(includeAnchor = false) {
  const url = new URL(location.href);
  url.searchParams.set('method', state.method);
  url.searchParams.set('joint', state.joint);
  if (includeAnchor) url.hash = 'task';
  return url;
}

function text(key) {
  const index = languages.indexOf(language);
  if (dynamic[key]) return dynamic[key][index];
  return index === 0 ? originalStrings.get(key) : strings[key]?.[index - 1] || originalStrings.get(key);
}

function updateCopy() {
  document.documentElement.lang = language;
  document.title = text('title');
  document.querySelectorAll('[data-copy]').forEach(element => { element.textContent = text(element.dataset.copy); });
  document.querySelectorAll('[data-aria]').forEach(element => element.setAttribute('aria-label', text(element.dataset.aria)));
  document.querySelectorAll('[data-language]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === language)));
  document.querySelectorAll('.copy-status').forEach(status => { status.textContent = ''; });
}

function codeLabel() {
  return state.method + ' · ' + state.joint.toUpperCase() + ' · PF';
}

function updateBrief() {
  const values = {
    'task-code': codeLabel(),
    'method-code': state.method,
    'method-description': text('process' + state.method),
    'joint-code': state.joint.toUpperCase(),
    'joint-description': text(state.joint === 'bw' ? 'jointBw' : 'jointFw'),
    wire: wires[state.method] + ' ' + text('millimetres'),
  };
  Object.entries(values).forEach(([key, value]) => {
    document.querySelectorAll('[data-' + key + ']').forEach(element => { element.textContent = value; });
  });
  document.querySelector('[data-joint-preview]').dataset.jointPreview = state.joint;
  form.elements.method.value = state.method;
  form.elements.joint.value = state.joint;
  document.querySelector('#whatsapp').href = 'https://wa.me/77017170111?text=' + encodeURIComponent(
    text('message') + '\n' + text('contactSelection') + ': ' + codeLabel() + '\n' + text('contactCode') + ': ' + code
  );
  const current = document.querySelector('#task-picture');
  if (renderedSheet === state.method + '-' + state.joint) {
    current.alt = text('diagramAlt') + ' ' + codeLabel();
  }
}

async function updateIllustration() {
  const key = state.method + '-' + state.joint;
  const revision = ++imageRevision;
  const current = document.querySelector('#task-picture');
  pendingImage?.remove();
  pendingImage = null;
  imageStatus.hidden = true;
  if (key === renderedSheet) {
    current.hidden = false;
    imageFrame.removeAttribute('aria-busy');
    return;
  }
  imageFrame.setAttribute('aria-busy', 'true');
  const image = new Image();
  image.width = 1302;
  image.height = 868;
  image.decoding = 'async';
  image.src = 'assets/' + sheets.get(key);
  try {
    await image.decode();
  } catch {
    if (revision !== imageRevision) return;
    current.hidden = true;
    imageStatus.hidden = false;
    imageFrame.removeAttribute('aria-busy');
    return;
  }
  if (revision !== imageRevision) return;

  image.alt = '';
  image.className = 'incoming';
  imageFrame.append(image);
  pendingImage = image;
  if (!reducedMotion.matches && image.animate && !current.hidden) {
    const transition = image.animate([{opacity: 0}, {opacity: 1}], {duration: 220, easing: 'ease-out'});
    await transition.finished.catch(() => {});
  }
  if (revision !== imageRevision) return;
  current.replaceWith(image);
  image.id = 'task-picture';
  image.className = '';
  image.alt = text('diagramAlt') + ' ' + codeLabel();
  pendingImage = null;
  renderedSheet = key;
  imageFrame.removeAttribute('aria-busy');
}

function highlightDetails(previous) {
  if (reducedMotion.matches) return;
  const changed = previous.method !== state.method ? '[data-method-description], [data-wire]' : '[data-task-code]';
  document.querySelectorAll('.task-sheet ' + changed.replaceAll(', ', ', .task-sheet ')).forEach(element => {
    element.getAnimations?.().forEach(animation => animation.cancel());
    element.animate?.([{opacity: .55}, {opacity: 1}], {duration: 210, easing: 'ease-out'});
  });
}

form.addEventListener('change', () => {
  const previous = state;
  state = {method: form.elements.method.value, joint: form.elements.joint.value};
  history.replaceState(null, '', taskUrl());
  document.querySelector('#share-fallback').hidden = true;
  document.querySelector('#share-status').textContent = '';
  updateBrief();
  updateIllustration();
  highlightDetails(previous);
});

addEventListener('popstate', () => {
  state = stateFromUrl();
  document.querySelector('#share-fallback').hidden = true;
  document.querySelector('#share-status').textContent = '';
  updateBrief();
  updateIllustration();
});

document.querySelectorAll('[data-view]').forEach(button => button.addEventListener('click', () => {
  figure.dataset.mode = button.dataset.view;
  document.querySelector('#diagram-notes').hidden = button.dataset.view !== 'labels';
  document.querySelectorAll('[data-view]').forEach(option => option.setAttribute('aria-pressed', String(option === button)));
}));

document.querySelectorAll('[data-language]').forEach(button => button.addEventListener('click', () => {
  language = button.dataset.language;
  savePreference('findarLang', language, 'localStorage');
  updateCopy();
  updateBrief();
}));

async function copyLink() {
  const status = document.querySelector('#share-status');
  const input = document.querySelector('#share-fallback');
  const value = taskUrl(true).href;
  input.hidden = true;
  try {
    await navigator.clipboard.writeText(value);
    status.textContent = text('shareDone');
  } catch {
    input.value = value;
    input.hidden = false;
    status.textContent = text('shareManual');
  }
}

async function copyParticipantCode() {
  const status = document.querySelector('#code-status');
  try {
    await navigator.clipboard.writeText(code);
    status.textContent = text('codeDone');
  } catch {
    status.textContent = text('codeManual');
  }
}

document.querySelector('#copy-link').addEventListener('click', copyLink);
document.querySelector('#copy-code').addEventListener('click', copyParticipantCode);
document.querySelector('#participant-code').textContent = code;
document.querySelector('#participant').hidden = false;
document.querySelector('#contact-dynamic').hidden = false;

if ('IntersectionObserver' in window) {
  const marks = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.target.classList.toggle('is-current', entry.isIntersecting));
  }, {threshold: .32});
  document.querySelectorAll('.steps li, .handoff').forEach(element => marks.observe(element));
}

updateCopy();
updateBrief();
updateIllustration();
