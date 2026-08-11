const section = document.querySelector('.cinema-scroll');
const root = document.documentElement;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const track = document.querySelector('.sights-track');
const sightsControls = document.querySelector('.sights-controls');
const sightPrev = document.querySelector('.sight-prev');
const sightNext = document.querySelector('.sight-next');
const githubLinkButton = document.querySelector('[data-github-link]');
const projectStatusName = document.querySelector('.project-status-name');
const projectStatusCount = document.querySelector('.project-status-count');
const sceneLinks = [...document.querySelectorAll('[data-scroll-target]')];
const originalCards = [...document.querySelectorAll('.sight-card')];

let targetMouseX = 0, targetMouseY = 0, mouseX = 0, mouseY = 0;
let targetScroll = 0, smoothScroll = 0, initialized = false, rafPending = false;
let sightCards = [], originalSightCount = originalCards.length, activeSight = originalSightCount;
let sliderAutoTimer = null, sliderPausedUntil = 0;
const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const smoothstep = (e0, e1, v) => { const x = clamp((v - e0) / (e1 - e0)); return x * x * (3 - 2 * x); };
const lerp = (a, b, t) => a + (b - a) * t;
const segmentInOut = (s, a, b, c, d) => { const enter = smoothstep(a, b, s), exit = smoothstep(c, d, s); return { enter, exit, active: enter * (1 - exit) }; };
const getScrollDistance = () => clamp(-section.getBoundingClientRect().top, 0, section.offsetHeight - window.innerHeight);

function update() {
  rafPending = false;
  targetScroll = getScrollDistance();
  if (!initialized || reduceMotion.matches) { smoothScroll = targetScroll; initialized = true; } else { smoothScroll = lerp(smoothScroll, targetScroll, .14); }
  if (Math.abs(smoothScroll - targetScroll) < .08) smoothScroll = targetScroll;
  mouseX = lerp(mouseX, targetMouseX, .12); mouseY = lerp(mouseY, targetMouseY, .12);
  const frame2 = segmentInOut(smoothScroll, 560, 900, 1300, 1620), frame3 = segmentInOut(smoothScroll, 1760, 2140, 2540, 2700);
  const progress = clamp(smoothScroll / 2700), portfolioProgress = clamp(smoothScroll / (section.offsetHeight - window.innerHeight)), introExit = smoothstep(90, 650, smoothScroll), sightsEnterRaw = smoothstep(2760, 3560, smoothScroll), sightsEnter = Math.pow(sightsEnterRaw, 1.55), sightsControlsEnter = smoothstep(3360, 3660, smoothScroll), blurActive = clamp(frame2.active + frame3.active), frame2Opacity = frame2.active * (1 - frame3.enter), splitDrift = Math.pow(frame2.enter, 1.5), panel2Opacity = frame2.active * (1 - frame2.exit), panel3Opacity = frame3.active * (1 - frame3.exit), backScale = .76 + progress * .2 + frame2.enter * .18 + frame3.enter * .16, sharedHeroY = progress * -74, sharedHeroScale = progress * .23;
  const sightsScreenTop = Math.min(220, Math.max(112, window.innerHeight * .19)) - 50, sightsParentTop = window.innerHeight - (window.innerHeight - sightsScreenTop) / backScale;
  const set = (key, value) => root.style.setProperty(key, value);
  set('--portfolio-progress', portfolioProgress);
  let currentScene = 0;
  sceneLinks.forEach((link, index) => { if (smoothScroll >= Number(link.dataset.scrollTarget)) currentScene = index; });
  sceneLinks.forEach((link, index) => link.classList.toggle('is-current', index === currentScene));
  set('--mx', (reduceMotion.matches ? 0 : mouseX).toFixed(4)); set('--my', (reduceMotion.matches ? 0 : mouseY).toFixed(4));
  set('--back-opacity', 1 - frame2.active * .06); set('--back-x', `${mouseX * -12}px`); set('--back-y', `${mouseY * -4}px`); set('--back-scale', backScale); set('--four-y', `${10 + progress * 10}vh`); set('--four-scale', .78 + progress * .16); set('--bazaar-y', `${20 - progress * 8}vh`); set('--blur-px', `${blurActive * 14}px`); set('--back-brightness', 1 - blurActive * .255); set('--bazaar-blur-px', `${frame2.active * 14}px`); set('--bazaar-brightness', 1 - frame2.active * .255 - frame3.active * .06); set('--bazaar-saturation', 1 + frame3.active * .18);
  set('--shade-opacity', '1'); set('--shade-z', frame2.active > .02 ? '2' : '0'); set('--shade-top-alpha', blurActive * .465); set('--shade-mid-alpha', blurActive * .42); set('--shade-bottom-alpha', blurActive * .51);
  set('--title-y', `${introExit * -210}px`); set('--title-scale', 1 - introExit * .08); set('--title-opacity', 1 - introExit); set('--bridge-x', `calc(-50% + ${mouseX * 18}px)`); set('--bridge-y', `${mouseY * 8 + sharedHeroY - frame2.exit * 760}px`); set('--bridge-bottom', `${5 - frame2.enter * 13}vh`); set('--bridge-width', `${67.2 + frame2.enter * 37.8}vw`); set('--bridge-scale', 1.02 + sharedHeroScale + frame2.exit * .46);
  set('--split-left-x', `calc(-50% + ${-splitDrift * 46}vw + ${mouseX * 22}px)`); set('--split-left-y', `${mouseY * 10 + sharedHeroY - splitDrift * 180}px`); set('--split-left-scale', 1 + sharedHeroScale + frame2.enter * .74); set('--split-right-x', `calc(-50% + ${splitDrift * 46}vw + ${mouseX * 22}px)`); set('--split-right-y', `${mouseY * 10 + sharedHeroY - splitDrift * 180}px`); set('--split-right-scale', 1 + sharedHeroScale + frame2.enter * .74);
  set('--frame2-opacity', frame2Opacity); set('--frame2-x', `calc(-50% + ${mouseX * 10}px)`); set('--frame2-y', `calc(-50% + ${mouseY * 8 - frame2.exit * 150}px)`); set('--frame2-scale', 1.06 + frame2.enter * .08 + frame2.exit * .08); set('--intro-copy-y', `${introExit * 90}px`); set('--intro-copy-opacity', 1 - introExit); set('--panel2-opacity', panel2Opacity); set('--panel2-y', `calc(-50% + ${-frame2.exit * 86 + (1 - frame2.enter) * 58}px)`); set('--panel3-opacity', panel3Opacity); set('--panel3-y', `calc(-50% + ${-frame3.exit * 86 + (1 - frame3.enter) * 58}px)`);
  set('--sights-opacity', sightsEnter); set('--sights-controls-opacity', sightsControlsEnter); sightsControls.classList.toggle('is-ready', sightsControlsEnter > .98); set('--sights-visibility', sightsEnter > .01 ? 'visible' : 'hidden'); set('--sights-y', '0px'); set('--sights-enter-x', `${(1 - sightsEnter) * 420}vw`); set('--sights-scale', 1 / backScale); set('--sights-top', `${sightsParentTop}px`); set('--sights-screen-top', `${sightsScreenTop}px`); setSliderAutoplay(sightsEnter > .92);
  if (Math.abs(smoothScroll - targetScroll) > .08 || Math.abs(mouseX - targetMouseX) > .001 || Math.abs(mouseY - targetMouseY) > .001) requestTick();
}
function requestTick() { if (!rafPending) { rafPending = true; requestAnimationFrame(update); } }
function updateSightSlider() { if (!sightCards.length) return; const cardWidth = sightCards[0].offsetWidth, gap = parseFloat(getComputedStyle(track).columnGap || '0'); root.style.setProperty('--sights-shift', `${-(cardWidth + gap) * activeSight}px`); sightCards.forEach(card => card.classList.toggle('is-active', Number(card.dataset.sightIndex) === activeSight)); const activeCard = sightCards.find(card => Number(card.dataset.sightIndex) === activeSight); if (activeCard) { projectStatusName.textContent = activeCard.querySelector('h3').textContent; projectStatusCount.textContent = `${String((activeSight % originalSightCount) + 1).padStart(2, '0')} / ${String(originalSightCount).padStart(2, '0')}`; } }
function pauseSliderAutoplay(duration = 1600) { sliderPausedUntil = Date.now() + duration; }
function setSliderAutoplay(shouldPlay) { if (reduceMotion.matches || !shouldPlay) { if (sliderAutoTimer) { clearInterval(sliderAutoTimer); sliderAutoTimer = null; } return; } if (!sliderAutoTimer) sliderAutoTimer = setInterval(() => { if (Date.now() >= sliderPausedUntil) moveSightSlider(1, true); }, 2600); }
function moveSightSlider(dir, automatic = false) { if (!automatic) pauseSliderAutoplay(); activeSight += dir; updateSightSlider(); }
function openProject(card) { if (card.dataset.projectUrl) window.open(card.dataset.projectUrl, '_blank', 'noopener,noreferrer'); }
function jumpSightSlider(index) { track.classList.add('is-jumping'); activeSight = index; updateSightSlider(); requestAnimationFrame(() => requestAnimationFrame(() => track.classList.remove('is-jumping'))); }
function normalizeSightSlider() { if (activeSight >= originalSightCount * 2) jumpSightSlider(activeSight - originalSightCount); else if (activeSight < originalSightCount) jumpSightSlider(activeSight + originalSightCount); }
function setupSightSlider() { track.replaceChildren(); for (let setIndex = 0; setIndex < 3; setIndex++) originalCards.forEach((card, cardIndex) => { const clone = card.cloneNode(true); clone.dataset.sightIndex = setIndex * originalSightCount + cardIndex; track.append(clone); }); sightCards = [...track.querySelectorAll('.sight-card')]; activeSight = originalSightCount; sightCards.forEach(card => { card.addEventListener('click', () => openProject(card)); card.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openProject(card); } }); }); track.addEventListener('transitionend', event => { if (event.target === track && event.propertyName === 'transform') normalizeSightSlider(); }); updateSightSlider(); }
window.addEventListener('scroll', requestTick, { passive:true }); window.addEventListener('resize', () => { updateSightSlider(); requestTick(); }); window.addEventListener('pointermove', event => { targetMouseX = event.clientX / innerWidth - .5; targetMouseY = event.clientY / innerHeight - .5; requestTick(); }, { passive:true }); sightPrev.addEventListener('click', () => moveSightSlider(-1)); sightNext.addEventListener('click', () => moveSightSlider(1)); track.addEventListener('focusin', () => pauseSliderAutoplay(6000));
sceneLinks.forEach(link => link.addEventListener('click', event => { event.preventDefault(); const target = Number(link.dataset.scrollTarget); window.scrollTo({ top: section.offsetTop + Math.min(target, section.offsetHeight - window.innerHeight), behavior: reduceMotion.matches ? 'auto' : 'smooth' }); }));
githubLinkButton.addEventListener('click', () => window.open('https://github.com/shashanthnetha', '_blank', 'noopener,noreferrer'));
setupSightSlider(); requestTick();
