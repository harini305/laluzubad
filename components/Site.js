'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
import MenuDialog from './MenuDialog';
import { motion } from '@/lib/motion';
import { rays } from '@/lib/rays';
import { paper } from '@/lib/paper';
import { onTouch, ask } from '@/lib/touch';
import { WA, set, NAV, HERO, HOUSE, ALT, DISHES, CARDS, NIGHTS, GUESTS } from '@/lib/data';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const Img = ({ k, alt, ...p }) => <img {...set(k)} alt={alt ?? ALT[k] ?? ''} width="1000" height="1333" loading="lazy" decoding="async" {...p} />;

// Photos that crossfade in place; earlier ones stay mounted so switching back is instant.
function Stack({ k }) {
  const [list, setList] = useState([k]);
  useEffect(() => setList((l) => (l.includes(k) ? l : [...l, k])), [k]);
  return <span className="drift">{list.map((x) => <Img key={x} k={x} className={x === k || list.length === 1 ? 'on' : ''} alt={x === k ? undefined : ''} />)}</span>;
}

// Cut-paper edge that leads a section over the one before it.
const teeth = (n, f) => Array.from({ length: n }, (_, i) => f(i, 1200 / n)).join('');
const EDGES = {
  house: 'M0 100' + teeth(15, (i, w) => `L${(i + 0.5) * w} ${[10, 46, 24, 58, 0][i % 5]}L${(i + 1) * w} 100`) + 'Z',
  kitchen: 'M0 100V60' + teeth(12, (i, w) => `Q${(i + 0.5) * w} -40 ${(i + 1) * w} 60`) + 'V100Z',
  allday: 'M0 100V50' + teeth(24, (i, w) => `L${(i + 0.5) * w} 10L${(i + 1) * w} 50`) + 'V100Z' + teeth(12, (i, w) => `M${(i + 0.5) * w} 52l14 18l-14 18l-14 -18Z`),
  evenings: 'M0 100V34' + teeth(10, (i, w) => `H${i * w + w * 0.2}V4H${i * w + w * 0.8}V34H${(i + 1) * w}`) + 'V100Z' + teeth(10, (i, w) => `M${(i + 0.5) * w} 22l22 28l-22 34l-22 -34Z`),
  guests: 'M0 100Q600 -100 1200 100Z',
  visit: 'M0 100' + teeth(9, (i, w) => `Q${(i + 0.5) * w} ${[30, -60, 0][i % 3]} ${(i + 1) * w} 100`) + 'Z',
};
const Edge = ({ k }) => <svg className="edge" viewBox="0 0 1200 100" preserveAspectRatio="none" aria-hidden="true"><path fillRule="evenodd" d={EDGES[k]} /></svg>;

function Header() {
  const [solid, setSolid] = useState(false), [gone, setGone] = useState(false), [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => { setSolid(scrollY > innerHeight * 0.14); setGone(document.getElementById('visit').getBoundingClientRect().top < 60); };
    const k = (e) => e.key === 'Escape' && setOpen(false);
    f(); addEventListener('scroll', f, { passive: true }); addEventListener('keydown', k);
    return () => { removeEventListener('scroll', f); removeEventListener('keydown', k); };
  }, []);
  const close = () => setOpen(false);
  return (<>
    <header className={`top${solid || open ? ' solid' : ''}${gone && !open ? ' gone' : ''}`}>
      <a href="#hero" className="logo" aria-label="La Luz, back to the top" onClick={close}><img src="/img/logo-light.webp" alt="" width="420" height="298" /><img src="/img/logo-dark.webp" alt="" width="420" height="298" /></a>
      <nav className={open ? 'open' : ''} id="nav" aria-label="Main">{NAV.map(([n, id]) => <a key={id} href={`#${id}`} onClick={close}>{n}</a>)}</nav>
      <a className="btn book" href="#visit" onClick={() => { close(); ask('A table'); }}>Book a table</a>
      <button className="burger" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
    </header>
    <a className={`wa${gone || !solid ? ' gone' : ''}`} href={`https://wa.me/${WA}`} target="_blank" rel="noopener" aria-label="Chat with La Luz on WhatsApp">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" d="M3 21l1.4-4.700A9 9 0 1 1 7.800 19.700Z" /><path fill="currentColor" d="M9 7.200c.4 0 .6 0 .8.500l.7 1.600c.1.300 0 .5-.7 1.300.7 1.400 1.700 2.300 3.200 3 .8-1 1-1.200 1.300-1l1.700.8c.4.200.4.400.3.900-.3 1.200-1.500 1.800-2.700 1.500-3.300-.8-5.700-3.100-6.400-5.900-.3-1.200.6-2.700 1.800-2.700Z" /></svg>
    </a>
  </>);
}

function Hero({ onMenu }) {
  const cv = useRef(null), box = useRef(null), api = useRef(null), [i, setI] = useState(0);
  useEffect(() => {
    let r;
    const wait = setTimeout(() => { r = api.current = rays(cv.current, box.current, HERO, { onSlide: setI, reduced: calm() }); }, 250);
    const f = () => r?.stretch(Math.min(1, scrollY / innerHeight));
    addEventListener('scroll', f, { passive: true });
    return () => { clearTimeout(wait); removeEventListener('scroll', f); r?.stop(); };
  }, []);
  return (
    <section id="hero" className="hero"><div className="hero-in">
      <canvas ref={cv} aria-hidden="true" />
      <div className="hero-copy">
        <h1 data-fan>Come for tacos, stay for the stories</h1>
        <p data-words>Mexican food, live music and story nights in an open-air room in Penestanan, Ubud.</p>
        <div className="row"><a className="btn flame" href="#visit" onClick={() => ask('A table')}>Book a table</a><button className="btn line light" onClick={() => onMenu('Mains')}>See the menu</button></div>
      </div>
      <div className="hero-photo" ref={box} role="button" tabIndex="0" aria-label={`${HERO[i][3]}. Show the next photo.`} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); api.current?.go(); } }}>
        <img {...set(HERO[0][0])} alt="" width="1440" height="1920" fetchPriority="high" />
      </div>
    </div></section>
  );
}

function House() {
  const [i, setI] = useState(0), p = HOUSE[i][1];
  return (
    <section id="house" className="house"><Edge k="house" />
      <div className="copy">
        <h2 data-rise>A little light in the heart of Ubud</h2>
        <p data-lines>La Luz is a cozy, open-air restaurant in Penestanan, with rice field views and a warm, artistic room. Come alone with a laptop, as a couple, or with the whole family, pets included. By day there is free Wi-Fi, charging points and good coffee. After dark the sound system wakes up, and the space upstairs becomes a stage and a cinema. Think of it as your second living room.</p>
        <div className="chips" role="group" aria-label="See what is here">{HOUSE.map(([n], k) => <button key={n} aria-pressed={k === i} onClick={() => setI(k)} {...onTouch(() => setI(k))}>{n}</button>)}</div>
      </div>
      <div className="trio">
        <figure className="tall swap" data-wedge><Stack k={p[0]} /></figure>
        <figure className="swap" data-deep="-1"><Stack k={p[1]} /></figure>
        <figure className="swap" data-deep="1"><Stack k={p[2]} /></figure>
      </div>
    </section>
  );
}

const Half = ({ k, half }) => <span className={`half ${half}`}><img src={`/img/dish-${DISHES[k][0]}.webp`} alt="" width="1000" height="1000" loading="lazy" /></span>;

function Kitchen({ onMenu }) {
  const root = useRef(null), dish = useRef(null), at = useRef({ v: 0 }), st = useRef(null), N = DISHES.length;
  const [i, setI] = useState(0);
  const paint = useCallback((x) => {
    at.current.v = x;
    dish.current.querySelectorAll('.flap').forEach((f, k) => {
      const t = Math.max(0, Math.min(1, x - k));
      f.style.transform = `rotateX(${-180 * t}deg)`;
      f.style.zIndex = t < 0.5 ? 20 - k : 20 + k;
      f.style.setProperty('--s', Math.sin(t * Math.PI).toFixed(3));
    });
    setI(Math.round(x));
  }, []);
  useGSAP(() => {
    paint(0);
    gsap.matchMedia().add('(min-width:900px) and (min-height:560px) and (prefers-reduced-motion:no-preference)', () => {
      // each dish rests, then folds over to the next
      const ease = (p) => { const x = p * (N - 1), f = Math.floor(x), r = Math.max(0, Math.min(1, (x - f - 0.28) / 0.44)); return Math.min(N - 1, f + r * r * (3 - 2 * r)); };
      st.current = ScrollTrigger.create({ trigger: root.current, start: 'top 84px', end: 'bottom bottom', onUpdate: (s) => paint(ease(s.progress)) });
      return () => { st.current = null; };
    });
  }, { scope: root });
  const go = (n) => {
    const k = (n + N) % N, s = st.current;
    if (s) { const y = s.start + (s.end - s.start) * (k / (N - 1)); window.__lenis ? window.__lenis.scrollTo(y, { duration: 1.1 }) : scrollTo({ top: y, behavior: 'smooth' }); }
    else if (calm()) paint(k);
    else gsap.to(at.current, { v: k, duration: 0.9, ease: 'power2.inOut', overwrite: true, onUpdate: () => paint(at.current.v) });
  };
  const keys = (e) => {
    const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!d) return;
    e.preventDefault(); const k = (i + d + N) % N; go(k);
    root.current.querySelectorAll('.dishes button')[k].focus({ preventScroll: true });
  };
  return (
    <section id="kitchen" className="kitchen" ref={root}><Edge k="kitchen" /><div className="stage">
      <div className="k-left">
        <h2 data-crease>Mexican roots, made fresh in Bali</h2>
        <p>Bold Mexican flavours with a tropical, Balinese twist.</p>
        <div className="dishes" role="group" aria-label="Dishes" onKeyDown={keys}>{DISHES.map((d, k) => <button key={d[0]} aria-pressed={k === i} onClick={() => go(k)}>{d[1]}</button>)}</div>
      </div>
      <button className="dish" ref={dish} onClick={() => go(i + 1)} aria-label={`${DISHES[i][1]}. Fold to the next dish.`}>
        <Half k={0} half="bot" /><Half k={N - 1} half="up" />
        {DISHES.slice(1).map((d, k) => <span className="flap" key={d[0]} style={{ zIndex: 20 - k }}><Half k={k} half="up" /><Half k={k + 1} half="bot under" /></span>)}
      </button>
      <div className="k-right">
        <div className="same">{DISHES.map((d, k) => <div key={d[0]} className={k === i ? 'on' : ''}><h3>{d[1]}</h3><p>{d[2]}</p></div>)}</div>
        <button className="btn dark" onClick={() => onMenu('Mains')}>See the full menu</button>
      </div>
    </div></section>
  );
}

const MENU_TAB = { breakfast: ['Breakfast', 'See breakfast'], share: ['Mains', 'See all dishes'], drinks: ['Drinks', 'See all drinks'] };

function AllDay({ onMenu }) {
  const [f, setF] = useState(-1);
  return (
    <section id="allday" className="allday"><Edge k="allday" />
      <div className="head"><h2 data-sliver>Open from breakfast till late</h2><p>Come at seven for eggs, stay for an arak cocktail.</p></div>
      <div className="cards">{CARDS.map(([k, name, line, list, note, topic], x) => (
        <article key={k} className={`card${f === x ? ' flip' : ''}`} data-slat
          onPointerEnter={(e) => e.pointerType === 'mouse' && setF(x)} onPointerLeave={(e) => e.pointerType === 'mouse' && setF(-1)}>
          <div className="turn">
            <button className="face front" aria-expanded={f === x} inert={f === x} onClick={() => setF(x)}><Img k={k} alt="" /><span><b>{name}</b>{line}</span></button>
            <div className="face back" inert={f !== x}>
              <h3>{name}</h3><ul>{list.map((l) => <li key={l}>{l}</li>)}</ul><p>{note}</p>
              {MENU_TAB[k] ? <button className="btn" onClick={() => onMenu(MENU_TAB[k][0])}>{MENU_TAB[k][1]}</button> : <a className="btn" href="#visit" onClick={() => ask(topic)}>Book for lunch</a>}
              <button className="turnback" onClick={() => setF(-1)}>Turn back</button>
            </div>
          </div>
        </article>
      ))}</div>
    </section>
  );
}

function Evenings() {
  const cv = useRef(null), api = useRef(null), root = useRef(null);
  const [i, setI] = useState(0), [s, setS] = useState('open'), [up, setUp] = useState(false), [made, setMade] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      api.current = paper(cv.current, { onState: setS, reduced: calm() });
      api.current.sheet(0, NIGHTS[0][1]);
    }, { rootMargin: '300px' });
    io.observe(root.current);
    return () => { io.disconnect(); api.current?.stop(); };
  }, []);
  // On desktop the section holds while the scroll turns through the four evenings.
  // A sheet the visitor is cutting, or has cut, is never swapped by scrolling.
  const now = useRef({}), hold = useRef(null);
  now.current = { i, busy: made || up };
  const show = useCallback((k) => { if (k === now.current.i) return; setI(k); setUp(false); setMade(false); api.current?.sheet(k, NIGHTS[k][1]); }, []);
  useGSAP(() => {
    gsap.matchMedia().add('(min-width:900px) and (min-height:560px) and (prefers-reduced-motion:no-preference)', () => {
      let t;
      hold.current = ScrollTrigger.create({ trigger: root.current, start: 'top 84px', end: 'bottom bottom', onUpdate: (s) => {
        const k = Math.min(3, Math.floor(s.progress * 4)); clearTimeout(t);
        t = setTimeout(() => { if (!now.current.busy) show(k); }, 110);
      } });
      return () => { clearTimeout(t); hold.current = null; };
    });
  }, { scope: root });
  const pick = (k) => {
    show(k); const s = hold.current; if (!s) return;
    const y = s.start + (s.end - s.start) * ((k + 0.5) / 4);
    window.__lenis ? window.__lenis.scrollTo(y, { duration: 0.9 }) : scrollTo({ top: y, behavior: 'smooth' });
  };
  const fold = () => { setUp(false); setMade(true); api.current?.fold(); };
  const lift = () => { api.current?.lift(!up); setUp(!up); };
  const book = () => { ask(NIGHTS[i][5]); const u = made && api.current?.picture(); if (u) dispatchEvent(new CustomEvent('laluz:paper', { detail: u })); };
  const folded = s === 'folded';
  return (
    <section id="evenings" className="evenings" ref={root}><Edge k="evenings" /><div className="eve">
      <div className="sheet" data-hang>
        <div className="swap"><Stack k={NIGHTS[i][2]} /></div>
        <canvas ref={cv} className={folded ? 'cutting' : ''} role="img" aria-label={folded ? 'Folded paper. Draw a shape to cut it out, or use the shape buttons.' : `${NIGHTS[i][0]}: a sheet of cut paper over a photo of the room`} />
      </div>
      <div className="copy">
        <h2 data-scraps>Cut the paper, see the night</h2>
        <div className="chips" role="group" aria-label="Kind of evening">{NIGHTS.map((x, k) => <button key={x[0]} aria-pressed={k === i} onClick={() => pick(k)}><i style={{ background: x[1] }} />{x[0]}</button>)}</div>
        <div className="same">{NIGHTS.map((x, k) => <div key={x[0]} className={k === i ? 'on' : ''}><h3>{x[3]}</h3><p>{x[4]}</p></div>)}</div>
        <div className="tools">{folded ? <>
          <p>Draw on the folded sheet to snip it, or tap a shape.</p>
          <div className="row">{['Heart', 'Ray', 'Diamond'].map((k) => <button key={k} className="btn line" onClick={() => api.current?.stamp(k)}>{k}</button>)}<button className="btn" onClick={() => api.current?.open()}>Open it</button></div>
        </> : <>
          <p>Fold a fresh sheet, snip it and open your own.</p>
          <div className="row"><button className="btn" disabled={s === 'moving'} onClick={fold}>{made ? 'Start again' : 'Cut your own'}</button><button className="btn line" onClick={lift}>{up ? 'Lower the paper' : 'Lift the paper'}</button><a className="btn line" href="#visit" onClick={book}>Ask about this week</a></div>
        </>}</div>
      </div>
    </div></section>
  );
}

function Guests() {
  const [i, setI] = useState(0), root = useRef(null);
  const pick = (k) => {
    if (k === i) return;
    if (calm()) { setI(k); return; }
    const q = gsap.utils.selector(root.current);
    gsap.killTweensOf([...q('.dip'), ...q('.beam')]);
    gsap.to(q('.beam'), { opacity: 0.15, duration: 0.16, onComplete: () => gsap.to(q('.beam'), { opacity: 1, duration: 0.5 }) });
    gsap.to(q('.dip'), { opacity: 1, duration: 0.16, onComplete: () => { setI(k); gsap.to(q('.dip'), { opacity: 0, duration: 0.55, delay: 0.06 }); } });
  };
  return (
    <section id="guests" className="guests" ref={root}><Edge k="guests" />
      <div className="beam-wrap" aria-hidden="true"><div className="beam" /></div>
      <div className="copy">
        <h2 data-light>Where guests become storytellers</h2>
        <div className="same quotes">{GUESTS.map((g, k) => <blockquote key={g[0]} className={k === i ? 'on' : ''}><p>{g[1]}</p>{g[2] && <p className="tr">{g[2]}</p>}<cite>{g[0]}</cite></blockquote>)}</div>
        <div className="chips dark" role="group" aria-label="Choose a guest">{GUESTS.map((g, k) => <button key={g[0]} aria-pressed={k === i} onClick={() => pick(k)} {...onTouch(() => pick(k))}>{g[0].split(' ')[0]}</button>)}</div>
        <p className="count">1278 Google reviews</p>
      </div>
      <figure className="screen swap" data-screen><Stack k={GUESTS[i][3]} /><span className="dip" /></figure>
    </section>
  );
}

function Visit() {
  const [f, setF] = useState({ name: '', date: '', time: '19:00', guests: '2', reason: 'A table', note: '' }), [pic, setPic] = useState(''), [err, setErr] = useState('');
  useEffect(() => {
    const a = (e) => setF((x) => ({ ...x, reason: e.detail })), b = (e) => setPic(e.detail);
    addEventListener('laluz:topic', a); addEventListener('laluz:paper', b);
    return () => { removeEventListener('laluz:topic', a); removeEventListener('laluz:paper', b); };
  }, []);
  const up = (k) => ({ value: f[k], onChange: (e) => setF({ ...f, [k]: e.target.value }), name: k, id: `f-${k}` });
  const bad = (k) => ({ 'aria-invalid': err === k, 'aria-describedby': 'f-err', required: true });
  const send = (e) => {
    e.preventDefault();
    const miss = !f.name.trim() ? 'name' : !f.date ? 'date' : ''; setErr(miss);
    if (miss) { document.getElementById(`f-${miss}`).focus(); return; }
    const d = new Date(`${f.date}T00:00`).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    const t = `Hi La Luz Ubud, I'm ${f.name.trim()}. I'd like to ask about: ${f.reason}. ${d}${f.time ? ` at ${f.time}` : ''}, ${f.guests || 1} ${f.guests === '1' ? 'guest' : 'guests'}.${f.note ? ` ${f.note}` : ''}`;
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(t)}`, '_blank', 'noopener');
  };
  const topics = [...new Set(['A table', ...CARDS.map((c) => c[5]), ...NIGHTS.map((n) => n[5]), 'Catering', f.reason].filter(Boolean))];
  return (
    <section id="visit" className="visit"><Edge k="visit" />
      <figure><Img k="hand" /></figure>
      <div className="copy">
        <h2 data-up>Save a seat at the table</h2><p>Tell us the day and how many of you are coming.</p>
        <dl>
          <div><dt>Open</dt><dd>Daily, 7 am till late</dd></div>
          <div><dt>Find us</dt><dd><a href="https://maps.app.goo.gl/pkSy7EyY9zt3g9Av9" target="_blank" rel="noopener">Jl. Penestanan, Sayan, Kecamatan Ubud, Kabupaten Gianyar, Bali 80571</a></dd></div>
          <div><dt>Talk to us</dt><dd><a href="tel:+6281338963668">+62 813 3896 3668</a><br /><a href="mailto:marketing@laluzubud.com">marketing@laluzubud.com</a></dd></div>
        </dl>
      </div>
      <form onSubmit={send} noValidate>
        {pic && <img className="mine" src={pic} alt="The paper you cut" width="88" height="88" />}
        <label className="wide" htmlFor="f-name">Name<input {...up('name')} {...bad('name')} autoComplete="name" /></label>
        <label htmlFor="f-date">Date<input type="date" {...up('date')} {...bad('date')} /></label>
        <label htmlFor="f-time">Time<input type="time" {...up('time')} /></label>
        <label htmlFor="f-guests">Guests<input type="number" min="1" inputMode="numeric" {...up('guests')} /></label>
        <label htmlFor="f-reason">About<select {...up('reason')}>{topics.map((o) => <option key={o}>{o}</option>)}</select></label>
        <label className="wide" htmlFor="f-note">Anything else<textarea rows="2" {...up('note')} /></label>
        <p className="err wide" id="f-err" role="alert">{err === 'name' ? 'Please add your name.' : err ? 'Please choose a date.' : ''}</p>
        <button className="btn wide">Open WhatsApp</button>
        <p className="fine wide">Your message opens in WhatsApp. The table is yours once we reply.</p>
      </form>
    </section>
  );
}

export default function Site() {
  const [menu, setMenu] = useState(null), root = useRef(null);
  useGSAP(() => motion(root.current), { scope: root });
  const close = useCallback(() => setMenu(null), []);
  return (
    <div ref={root}>
      <a className="skip" href="#house">Skip to content</a>
      <Header />
      <main><Hero onMenu={setMenu} /><House /><Kitchen onMenu={setMenu} /><AllDay onMenu={setMenu} /><Evenings /><Guests /><Visit /></main>
      <footer>
        <a href="#hero" className="logo" aria-label="La Luz, back to the top"><img src="/img/logo-dark.webp" alt="" width="420" height="298" loading="lazy" /></a>
        <nav aria-label="Footer">{NAV.slice(0, 4).map(([n, id]) => <a key={id} href={`#${id}`}>{n}</a>)}<button onClick={() => setMenu('Mains')}>Full menu</button></nav>
        <div><a href="https://www.instagram.com/laluzubud" target="_blank" rel="noopener">Instagram</a><a href="https://www.facebook.com/LaLuzBali" target="_blank" rel="noopener">Facebook</a></div>
        <small>© 2026 La Luz Bali</small>
      </footer>
      <MenuDialog open={!!menu} tab={menu || 'Mains'} onClose={close} />
    </div>
  );
}
