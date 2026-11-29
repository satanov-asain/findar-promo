(() => {
  const root = document.documentElement;
  const languageButtons = [...document.querySelectorAll('[data-lang]')];
  const copyNodes = [...document.querySelectorAll('[data-i18n]')];
  const labelNodes = [...document.querySelectorAll('[data-label]')];
  const altNodes = [...document.querySelectorAll('[data-alt]')];
  const whatsappLinks = [...document.querySelectorAll('.wa-link')];
  const prefersReducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width: 821px)');
  const cover = document.querySelector('.cover');
  const routeNav = document.querySelector('.route-nav');
  const stageLinks = [...document.querySelectorAll('[data-stage-link]')];
  const stages = [...document.querySelectorAll('[data-stage]')];
  const scenes = [...document.querySelectorAll('[data-scene]')];
  const frameCaption = document.querySelector('#frame-caption');
  const frameNumber = document.querySelector('#frame-number');
  const filterButtons = [...document.querySelectorAll('[data-filter]')];
  const samples = [...document.querySelectorAll('[data-kind]')];
  const filterCount = document.querySelector('#filter-count');
  const dialog = document.querySelector('#sample-dialog');
  const dialogKind = document.querySelector('#sample-kind');
  const dialogTitle = document.querySelector('#sample-title');
  const dialogImage = document.querySelector('#sample-image');
  const dialogDescription = document.querySelector('#sample-description');
  const codeElement = document.querySelector('#visitor-code');
  const copyStatus = document.querySelector('#copy-status');
  let selectedLanguage = 'ru';
  let selectedStage = -1;
  let activeFilter = 'all';
  let selectedSample;
  let copyResult;
  let queued = false;

  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const prefix = Array.from({ length: 3 }, () => letters[Math.floor(Math.random() * letters.length)]).join('');
  const participantCode = prefix + '-' + String(Math.floor(Math.random() * 1000)).padStart(3, '0');
  const messageBase = whatsappLinks[0].href;
  codeElement.textContent = participantCode;
  copyResult = null;

  function currentText(key) {
    return fieldCopy[key][fieldLanguages.indexOf(selectedLanguage)];
  }

  function showCount() {
    const shown = samples.filter(sample => !sample.hidden).length;
    filterCount.textContent = currentText('count')
      .replace('{shown}', String(shown))
      .replace('{total}', String(samples.length));
  }

  function renderDialog() {
    const caption = selectedSample.querySelector('.sample-caption');
    dialogKind.textContent = caption.querySelector('.sample-type').textContent;
    dialogTitle.textContent = caption.querySelector('h3').textContent;
    dialogDescription.textContent = caption.querySelector('p').textContent;
  }

  function renderSceneCaption() {
    const activeStage = stages[Math.max(selectedStage, 0)];
    frameCaption.textContent = currentText(activeStage.dataset.caption);
    frameNumber.textContent = String(Math.max(selectedStage, 0) + 1).padStart(2, '0') + ' / 04';
  }

  function setLanguage(language, remember) {
    if (!fieldLanguages.includes(language)) return;
    selectedLanguage = language;
    root.lang = language;
    document.title = currentText('pageTitle');
    copyNodes.forEach(node => { node.textContent = currentText(node.dataset.i18n); });
    labelNodes.forEach(node => { node.setAttribute('aria-label', currentText(node.dataset.label)); });
    altNodes.forEach(node => { node.alt = currentText(node.dataset.alt); });
    languageButtons.forEach(button => { button.setAttribute('aria-pressed', String(button.dataset.lang === language)); });
    const message = new URL(messageBase);
    message.searchParams.set('text', currentText('waMessage') + participantCode);
    whatsappLinks.forEach(link => { link.href = message.href; });
    if (remember) {
      try { localStorage.setItem('findarLang', language); } catch {}
    }
    if (copyResult) copyStatus.textContent = currentText(copyResult);
    if (dialog.open && selectedSample) renderDialog();
    renderSceneCaption();
    showCount();
    scheduleFrame();
  }

  function setStage(index) {
    if (selectedStage === index) return;
    selectedStage = index;
    stageLinks.forEach((link, stageIndex) => {
      if (stageIndex === index) link.setAttribute('aria-current', 'step');
      else link.removeAttribute('aria-current');
    });
    scenes.forEach((scene, sceneIndex) => {
      scene.classList.toggle('is-active', sceneIndex === index);
    });
    renderSceneCaption();
  }

  function updateScrollFrame() {
    queued = false;
    const target = innerHeight * .47;
    const first = stages[0].getBoundingClientRect();
    const last = stages.at(-1).getBoundingClientRect();
    let currentStage = 0;
    for (let index = 1; index < stages.length; index += 1) {
      if (stages[index].getBoundingClientRect().top > target) break;
      currentStage = index;
    }
    setStage(currentStage);
    if (prefersReducedMotion.matches) {
      routeNav.style.removeProperty('--route-progress');
      cover.style.removeProperty('--hero-y');
      return;
    }
    const progress = Math.max(0, Math.min(1, (target - first.top) / (last.bottom - first.top)));
    routeNav.style.setProperty('--route-progress', String(progress));
    if (desktop.matches) {
      const coverPosition = cover.getBoundingClientRect().top;
      const offset = Math.min(13, Math.max(0, -coverPosition * .028));
      cover.style.setProperty('--hero-y', offset + 'px');
    } else {
      cover.style.removeProperty('--hero-y');
    }
  }

  function scheduleFrame() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(updateScrollFrame);
  }

  function validFilter(value) {
    return filterButtons.some(button => button.dataset.filter === value) ? value : 'all';
  }

  function setFilter(value, updateUrl = false) {
    activeFilter = validFilter(value);
    let visibleIndex = 0;
    samples.forEach(sample => {
      const wasHidden = sample.hidden;
      const shown = activeFilter === 'all' || activeFilter === sample.dataset.kind;
      sample.hidden = !shown;
      sample.getAnimations?.().forEach(animation => animation.cancel());
      if (shown && wasHidden && !prefersReducedMotion.matches && sample.animate) {
        sample.animate(
          [{ opacity: .55, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }],
          { duration: 220, delay: Math.min(visibleIndex * 25, 100), easing: 'ease-out', fill: 'backwards' }
        );
      }
      if (shown) visibleIndex += 1;
    });
    filterButtons.forEach(button => { button.setAttribute('aria-pressed', String(button.dataset.filter === activeFilter)); });
    showCount();
    if (updateUrl) {
      const url = new URL(location.href);
      if (activeFilter === 'all') url.searchParams.delete('material');
      else url.searchParams.set('material', activeFilter);
      history.replaceState(null, '', url);
    }
    scheduleFrame();
  }

  languageButtons.forEach(button => {
    button.addEventListener('click', () => setLanguage(button.dataset.lang, true));
  });
  filterButtons.forEach(button => {
    button.addEventListener('click', () => setFilter(button.dataset.filter, true));
  });
  document.querySelectorAll('[data-route-filter]').forEach(link => {
    link.addEventListener('click', () => setFilter(link.dataset.routeFilter, true));
  });
  if (typeof dialog.showModal === 'function') {
    samples.forEach(sample => {
      const link = sample.querySelector('a');
      link.addEventListener('click', event => {
        if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        selectedSample = sample;
        renderDialog();
        dialogImage.src = link.href;
        dialog.showModal();
        dialog.querySelector('button').focus();
      });
    });
    dialog.addEventListener('close', () => {
      const trigger = selectedSample?.querySelector('a');
      if (trigger && !selectedSample.hidden) trigger.focus();
      dialogImage.removeAttribute('src');
      selectedSample = undefined;
    });
  }

  document.querySelector('#copy-code').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(participantCode);
      copyResult = 'copied';
    } catch {
      const selection = getSelection();
      if (!selection) return;
      const range = document.createRange();
      range.selectNodeContents(codeElement);
      selection.removeAllRanges();
      selection.addRange(range);
      copyResult = 'copyManual';
    }
    copyStatus.textContent = currentText(copyResult);
  });

  addEventListener('scroll', scheduleFrame, { passive: true });
  addEventListener('resize', scheduleFrame, { passive: true });
  addEventListener('popstate', () => setFilter(new URLSearchParams(location.search).get('material')));
  prefersReducedMotion.addEventListener?.('change', scheduleFrame);
  desktop.addEventListener?.('change', scheduleFrame);
  let firstLanguage = 'ru';
  try { firstLanguage = localStorage.getItem('findarLang') || 'ru'; } catch {}
  setLanguage(fieldLanguages.includes(firstLanguage) ? firstLanguage : 'ru', false);
  setFilter(new URLSearchParams(location.search).get('material'));
  root.classList.add('js');
  scheduleFrame();
})();
