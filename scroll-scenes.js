import { spring } from './vendor/motion-spring-14.14.0.js';

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const compact = matchMedia('(max-width: 700px)');
const travel = () => compact.matches ? 16 : 34;
const track = new Set();
const springCurves = new Map();

function curve(stiffness, damping, duration) {
  const name = [stiffness, damping, duration].join('/');
  if (!springCurves.has(name)) {
    const generator = spring({ keyframes: [0, 1], stiffness, damping, mass: 1 });
    const samples = Array.from({ length: 31 }, (_, index) =>
      generator.next(index * duration / 30).value.toFixed(4));
    samples[samples.length - 1] = '1';
    const easing = `linear(${samples.join(', ')})`;
    springCurves.set(name, CSS.supports('animation-timing-function', easing) ? easing : 'ease-out');
  }
  return springCurves.get(name);
}

function play(element, keyframes, duration, delay = 0, easing = 'cubic-bezier(.24,.68,.21,1)') {
  if (!element || reduced.matches || !element.getClientRects().length) return;
  const animation = element.animate(keyframes, { duration, delay, easing, fill: 'backwards' });
  animation.id = 'findar-scroll-scene';
  track.add(animation);
  animation.finished.then(() => track.delete(animation), () => track.delete(animation));
}

function settle(element, axis, from, delay = 0, heavy = false) {
  const duration = heavy ? 840 : 660;
  play(element, [{ [axis]: from }, { [axis]: axis === 'translate' ? '0px 0px' : '1' }],
    duration, delay, heavy ? curve(158, 18, duration) : curve(245, 21, duration));
}

function open(element, from, delay = 0, duration = 620) {
  play(element, [{ clipPath: from }, { clipPath: 'inset(0 0 0 0)' }], duration, delay);
}

function fade(element, delay, duration = 420) {
  play(element, [{ opacity: .22 }, { opacity: 1 }], duration, delay);
}

function ornament(element, className) {
  const node = document.createElement('span');
  node.className = className;
  node.setAttribute('aria-hidden', 'true');
  element.append(node);
  return node;
}

function runScan(frame) {
  const specimen = frame.querySelector('figure:not([hidden])');
  const photo = specimen?.querySelector('img');
  if (!photo?.getClientRects().length) return;
  play(photo, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0)' }], 740, 20, 'linear');
  const beam = ornament(specimen, 'findar-scan-beam');
  play(beam, [
    { left: '0%', opacity: 0, offset: 0 },
    { left: '14%', opacity: .85, offset: .14 },
    { left: '86%', opacity: .85, offset: .86 },
    { left: '100%', opacity: 0, offset: 1 },
  ], 740, 20, 'linear');
  settle(frame.querySelector('.draft-frame-line'), 'scale', '.96', 480);
}

function revealPlate(block) {
  const frame = block.querySelector('.drawing-illustration, .task-figure');
  const grid = frame.querySelector('.draft-frame-line');
  open(grid, 'inset(48% 0 48% 0)', 0, 440);
  open(frame.querySelector('img:not([hidden])'), 'inset(0 50% 0 50%)', 90, 620);
  const rule = ornament(frame, 'findar-drafting-rule');
  play(rule, [{ scale: '0 1' }, { scale: '1 1' }], 520, 155);
  fade(rule, 150);
  const stamp = block.querySelector('.draft-sheet, [data-task-code]');
  settle(stamp, 'translate', `0 ${travel()}px`, 320, true);
  fade(stamp, 285);
  block.querySelectorAll('.spec-list li, .sheet-details > div').forEach((label, index) => {
    settle(label, 'translate', `${travel() * .55}px 0`, 190 + index * 74);
    fade(label, 190 + index * 74, 300);
  });
}

const scenes = {
  scan: runScan,
  loupe(block) {
    const glass = block.querySelector('.draft-loupe-sample');
    const leader = ornament(block, 'findar-loupe-leader');
    play(leader, [{ scale: '0 1' }, { scale: '1 1' }], 420);
    settle(glass, 'scale', '.78', 120, true);
    fade(glass, 100);
    fade(block.querySelector('.draft-loupe-notes'), 240);
  },
  chapter(block) {
    settle(block.querySelector('h3'), 'translate', `${travel()}px 0`, 50, true);
    open(block.querySelector('.chapter-inline'), 'inset(0 100% 0 0)', 95);
  },
  drafting: revealPlate,
  stage(block) {
    const marker = block.querySelector('.stage-index');
    settle(marker, 'translate', `0 ${-travel()}px`, 0);
    fade(marker, 0, 320);
  },
  stagePhoto(block) {
    open(block.querySelector('img'), 'inset(0 0 100% 0)', 45);
    fade(block.querySelector('figcaption'), 280);
  },
  archive(block, index) {
    const delay = compact.matches ? 0 : index % 3 * 86;
    const image = block.querySelector('figure img');
    open(image, 'inset(100% 0 0 0)', delay, 580);
    settle(image, 'scale', compact.matches ? '1.028' : '1.06', delay, true);
    settle(block.querySelector('.card-mark'), 'scale', '.45', delay + 270, true);
    fade(block.querySelector('.material-caption'), delay + 130, 440);
  },
  image(block, index) {
    open(block.matches('img, svg') ? block : block.querySelector('img, svg'),
      'inset(0 100% 0 0)', compact.matches ? 0 : index % 4 * 66);
  },
  position(block, index) {
    const delay = compact.matches ? 0 : index % 4 * 66;
    block.querySelectorAll('path').forEach((path, pathIndex) => {
      const length = path.getTotalLength();
      play(path, [
        { strokeDasharray: `${length}`, strokeDashoffset: `${length}` },
        { strokeDasharray: `${length}`, strokeDashoffset: '0' },
      ], 450, delay + pathIndex * 125);
    });
    settle(block.querySelector('b'), 'translate', `0 ${travel() * .6}px`, delay + 235);
  },
  step(block, index) {
    const marker = block.querySelector('span:first-child');
    const delay = compact.matches ? 0 : index % 4 * 62;
    settle(marker, 'scale', '.65', delay);
    fade(marker, delay, 320);
  },
};

function observeScenes() {
  const observed = [...document.querySelectorAll('[data-scroll-scene]')];
  const groups = new Map();
  const order = new Map();
  for (const element of observed) {
    const key = element.dataset.scrollScene;
    order.set(element, groups.get(key) || 0);
    groups.set(key, order.get(element) + 1);
  }

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      const scene = entry.target.dataset.scrollScene;
      scenes[scene]?.(entry.target, order.get(entry.target));
    }
  }, { rootMargin: '0px 0px -9% 0px', threshold: 0.10 });

  observed.forEach(element => observer.observe(element));
}

function installChapterTransition(container, activeClass) {
  if (!container) return;
  let current = container.querySelector(activeClass);
  const observer = new MutationObserver(() => {
    const next = container.querySelector(activeClass);
    if (!next || current === next) return;
    current = next;
    if (reduced.matches || !next.getClientRects().length) return;
    open(next, 'inset(0 100% 0 0)', 0, 690);
    if (activeClass === '.is-active') {
      const caption = container.closest('figure').querySelector('figcaption');
      settle(caption, 'translate', `0 ${travel() * .65}px`, 130, true);
      fade(caption, 130);
    }
  });
  observer.observe(container, { attributes: true, attributeFilter: ['class'], subtree: true });
}

if ('IntersectionObserver' in window && Element.prototype.animate) {
  if (!reduced.matches) observeScenes();
  installChapterTransition(document.querySelector('.frames'), '.current');
  installChapterTransition(document.querySelector('.work-frame-media'), '.is-active');
  reduced.addEventListener('change', () => {
    if (reduced.matches) {
      track.forEach(animation => animation.cancel());
      document.querySelectorAll('.findar-scan-beam, .findar-drafting-rule, .findar-loupe-leader')
        .forEach(element => element.remove());
    }
  });
}
