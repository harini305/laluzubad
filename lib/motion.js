import gsap from 'gsap';
import Lenis from 'lenis';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

// Page-wide motion: soft scroll, in-page links, text reveals and the scroll scenes.
export function motion(root) {
  const $ = gsap.utils.selector(root), off = [];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  let lenis;
  if (!still && fine) {
    lenis = window.__lenis = new Lenis({ lerp: 0.11 });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (s) => lenis.raf(s * 1000);
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    off.push(() => { gsap.ticker.remove(tick); lenis.destroy(); window.__lenis = null; });
  }

  // Links land on their section. scroll-margin-top is the only offset.
  const click = (e) => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const el = document.querySelector(a.getAttribute('href')); if (!el) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(el.id === 'hero' ? 0 : el, { duration: 1.2, force: true });
    else el.scrollIntoView({ behavior: still ? 'auto' : 'smooth' });
    history.replaceState(null, '', a.getAttribute('href'));
    if (!el.hasAttribute('tabindex')) el.tabIndex = -1;
    el.focus({ preventScroll: true });
  };
  document.addEventListener('click', click);
  off.push(() => document.removeEventListener('click', click));
  if (still) return () => off.forEach((f) => f());

  // Text reveals: play on arrival, go back to plain text, and replay when the visitor comes back.
  const once = (el, make, start = 'top 84%') => {
    const sec = el.closest('section'); let tl, s;
    const arm = () => {
      if (tl) { tl.pause(0.0001); return; }
      tl = gsap.timeline({ paused: true }); s = make(tl); tl.progress(0.0001);
      tl.eventCallback('onComplete', () => { s?.revert?.(); tl = null; });
    };
    const play = () => tl?.play();
    arm();
    ScrollTrigger.create({ trigger: el, start, end: 'max', onEnter: play });
    ScrollTrigger.create({ trigger: sec, start: 'top bottom', end: 'bottom top', onLeave: arm, onLeaveBack: arm });
    ScrollTrigger.create({ trigger: sec, start: 'top bottom', end: 'bottom 20%', onEnterBack: play });
  };
  let dead = false; off.push(() => { dead = true; });
  const ctx = gsap.context(() => {}, root);
  off.push(() => ctx.revert());
  const each = (sel, make, start) => $(sel).forEach((el) => once(el, (tl) => make(tl, el), start));
  document.fonts.ready.then(() => {
    if (dead) return;
    ctx.add(() => {
      // hero: letters start fanned out like the logo's rays and straighten
      each('[data-fan]', (tl, el) => {
        const s = new SplitText(el, { type: 'lines,words,chars' });
        s.lines.forEach((l) => {
          const c = s.chars.filter((x) => l.contains(x)), m = (c.length - 1) / 2;
          tl.from(c, { rotation: (i) => (i - m) * 5, x: (i) => (m - i) * 8, y: (i) => Math.abs(i - m) ** 1.6 * 1.8 + 22, opacity: 0, duration: 1.1, ease: 'power3.out', stagger: { each: 0.012, from: 'center' } }, 0);
        });
        return s;
      }, 'top bottom');
      each('[data-words]', (tl, el) => { const s = new SplitText(el, { type: 'words' }); tl.from(s.words, { opacity: 0, x: -14, duration: 0.6, ease: 'power2.out', stagger: 0.035 }, 0.45); return s; }, 'top bottom');
      each('[data-rise]', (tl, el) => { const s = new SplitText(el, { type: 'lines,words', mask: 'lines' }); tl.from(s.words, { yPercent: 115, rotation: 4, duration: 0.95, ease: 'power3.out', stagger: 0.06 }); return s; });
      each('[data-lines]', (tl, el) => { const s = new SplitText(el, { type: 'lines' }); tl.from(s.lines, { opacity: 0, y: 22, duration: 0.7, ease: 'power2.out', stagger: 0.08 }, 0.15); return s; });
      each('[data-crease]', (tl, el) => { const s = new SplitText(el, { type: 'words,chars' }); gsap.set(s.words, { perspective: 500 }); tl.from(s.chars, { rotationX: -95, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.022 }); return s; });
      each('[data-sliver]', (tl, el) => { const s = new SplitText(el, { type: 'words' }); tl.from(s.words, { scaleX: 0.04, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.09 }); return s; });
      each('[data-scraps]', (tl, el) => { const s = new SplitText(el, { type: 'words,chars' }); tl.from(s.chars, { y: (i) => -60 - ((i * 37) % 50), rotation: (i) => ((i * 53) % 90) - 45, opacity: 0, duration: 0.9, ease: 'back.out(1.3)', stagger: 0.02 }); return s; });
      each('[data-light]', (tl, el) => { const s = new SplitText(el, { type: 'words' }); tl.from(s.words, { opacity: 0.12, color: '#FFCF5C', duration: 0.8, ease: 'power1.out', stagger: 0.16 }); return s; });
      each('[data-up]', (tl, el) => { tl.from(el, { y: 24, opacity: 0, duration: 0.7, ease: 'power3.out' }); });
      ScrollTrigger.refresh();
    });
  });

  // Scroll scenes, a different one per section.
  const st = (trigger, start, end, scrub = 0.5) => ({ trigger, start, end, scrub });
  gsap.to('.hero-in', { yPercent: 22, ease: 'none', scrollTrigger: st('.hero', 'top top', 'bottom top', true) });
  gsap.fromTo('[data-wedge]', { clipPath: 'polygon(40% 0%, 60% 0%, 78% 100%, 22% 100%)' }, { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', ease: 'none', scrollTrigger: st('.house', 'top 85%', 'top 18%') });
  $('[data-deep]').forEach((f) => {
    const d = Math.sign(+f.dataset.deep);
    gsap.fromTo(f.querySelector('.drift'), { yPercent: -6 * d }, { yPercent: 6 * d, ease: 'none', scrollTrigger: st('.house', 'top bottom', 'bottom top', true) });
    gsap.fromTo(f, { x: 110 }, { x: 0, ease: 'none', scrollTrigger: st('.house', d < 0 ? 'top 85%' : 'top 72%', d < 0 ? 'top 25%' : 'top 12%') });
  });
  gsap.fromTo('.dish', { rotation: -70, scale: 0.72 }, { rotation: 0, scale: 1, ease: 'none', scrollTrigger: st('.kitchen', 'top 90%', 'top 12%') });
  $('[data-slat]').forEach((c, i) => {
    const mid = i === 1 || i === 2;
    gsap.fromTo(c, { clipPath: 'inset(0% 46% 0% 46%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: st('.cards', `top ${mid ? 92 : 82}%`, `top ${mid ? 42 : 30}%`, 0.4) });
  });
  gsap.fromTo('[data-hang]', { rotation: 7, y: 60 }, { rotation: 0, y: 0, transformOrigin: '50% 0%', ease: 'none', scrollTrigger: st('.evenings', 'top 85%', 'top 20%', 0.6) });
  gsap.fromTo('.beam-wrap', { scaleY: 0.02 }, { scaleY: 1, ease: 'none', scrollTrigger: st('.guests', 'top 72%', 'top 12%') });
  gsap.fromTo('[data-screen]', { clipPath: 'inset(49% 0% 49% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: st('.screen', 'top 90%', 'top 42%') });
  gsap.from('.visit figure img', { scale: 1.18, ease: 'none', scrollTrigger: st('.visit', 'top bottom', 'top top', true) });
  gsap.from('.visit form', { y: 70, rotation: 2, ease: 'none', scrollTrigger: st('.visit', 'top 90%', 'top 25%') });

  // Section to section: a paper edge leads the next one in and flattens as it lands.
  const head = () => document.querySelector('.top').offsetHeight;
  $('.edge').forEach((e) => {
    const sec = e.closest('section');
    gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top bottom', end: () => `top ${sec.id === 'visit' ? 0 : head()}px`, scrub: true, invalidateOnRefresh: true } })
      .fromTo(e, { scaleY: 0 }, { scaleY: 1, duration: 0.22, ease: 'power1.out' }).to(e, { scaleY: 0, duration: 0.78, ease: 'power1.in' });
  });
  // The way out: what is leaving sinks under the next section, each in its own manner.
  const far = innerWidth < 900 ? 0.5 : 1, vh = (n) => () => (innerHeight * n * far) / 100;
  const out = (el, sec, from, to) => gsap.fromTo(el, from, { ...to, ease: 'none', immediateRender: false, scrollTrigger: { trigger: sec, start: 'bottom bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true } });
  out('.hero-copy h1', '.hero', { y: 0, rotation: 0 }, { y: vh(-16), rotation: -5, transformOrigin: '0% 100%' });
  out('.hero-copy > p', '.hero', { y: 0 }, { y: vh(4) });
  out('.hero-copy .row', '.hero', { y: 0 }, { y: vh(20) });
  out('.house .copy', '.house', { y: 0 }, { y: vh(34) });
  out('.trio', '.house', { y: 0 }, { y: vh(20) });
  out('[data-wedge]', '.house', { clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)' }, { clipPath: 'polygon(30% 0%, 70% 0%, 52% 100%, 48% 100%)' });
  out('.dish', '.kitchen', { x: 0, rotation: 0 }, { x: () => innerWidth * 0.42, rotation: 150 });
  out('.k-right', '.kitchen', { x: 0 }, { x: () => innerWidth * 0.5 });
  out('.k-left', '.kitchen', { y: 0 }, { y: vh(30) });
  $('.card').forEach((c, i) => out(c, '.allday', { y: 0 }, { y: vh([8, 34, 18, 46][i]) }));
  out('.sheet', '.evenings', { rotation: 0, y: 0 }, { rotation: -9, y: vh(26) });
  out('.evenings .copy', '.evenings', { y: 0 }, { y: vh(40) });
  out('.beam-wrap', '.guests', { scaleY: 1 }, { scaleY: 0.02 });
  out('.guests .copy', '.guests', { y: 0 }, { y: vh(36) });
  out('.screen', '.guests', { y: 0, scale: 1 }, { y: vh(22), scale: 0.86 });
  // The way in for the pieces that had none.
  gsap.fromTo('.dishes button', { x: -140 }, { x: 0, stagger: 0.15, ease: 'power1.out', scrollTrigger: st('.kitchen', 'top 75%', 'top 12%') });
  gsap.fromTo('.k-right', { x: 220 }, { x: 0, ease: 'power1.out', scrollTrigger: st('.kitchen', 'top 85%', 'top 12%') });
  gsap.fromTo('.evenings .chips button', { y: (i) => 50 + i * 34, rotation: (i) => (i % 2 ? 9 : -9) }, { y: 0, rotation: 0, ease: 'power1.out', scrollTrigger: st('.evenings', 'top 80%', 'top 14%') });
  gsap.fromTo('.visit dl > div', { x: (i) => 70 + i * 50 }, { x: 0, ease: 'power1.out', scrollTrigger: st('.visit', 'top 80%', 'top 8%') });
  return () => off.forEach((f) => f());
}
