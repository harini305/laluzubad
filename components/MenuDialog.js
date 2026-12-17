'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import MENU from '@/lib/menu.json';

const TABS = ['Mains', 'Breakfast', 'Drinks', 'Dessert'];

export default function MenuDialog({ open, tab: first, onClose }) {
  const ref = useRef(null);
  const [tab, setTab] = useState('Mains'), [q, setQ] = useState(''), [veg, setVeg] = useState(false);
  useEffect(() => {
    const d = ref.current;
    if (open) { setTab(first); setQ(''); if (!d.open) d.showModal(); window.__lenis?.stop(); }
    else { if (d.open) d.close(); window.__lenis?.start(); }
  }, [open, first]);
  const groups = useMemo(() => {
    const s = q.trim().toLowerCase(), g = new Map();
    for (const m of MENU) {
      if ((!s && m.t !== tab) || (veg && !m.v)) continue;
      if (s && !`${m.n} ${m.d || ''} ${m.g}`.toLowerCase().includes(s)) continue;
      const k = s && m.t !== m.g ? `${m.t}: ${m.g}` : m.g;
      g.has(k) ? g.get(k).push(m) : g.set(k, [m]);
    }
    return [...g];
  }, [tab, q, veg]);
  return (
    <dialog ref={ref} className="menu" data-lenis-prevent aria-label="Full menu" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <div className="menu-in">
        <header><h2>Full menu</h2><button className="btn line" onClick={onClose}>Close</button></header>
        <div className="menu-bar">
          <div className="chips" role="group" aria-label="Part of the menu">
            {TABS.map((t) => <button key={t} aria-pressed={!q && tab === t} onClick={() => { setTab(t); setQ(''); }}>{t}</button>)}
          </div>
          <label className="find"><span className="sr">Search the menu</span><input type="search" value={q} placeholder="Search, for example lime" onChange={(e) => setQ(e.target.value)} /></label>
          <label className="veg"><input type="checkbox" checked={veg} onChange={(e) => setVeg(e.target.checked)} />Marked vegetarian</label>
        </div>
        <div className="menu-list" tabIndex="0" role="region" aria-label="Dishes and drinks">
          {groups.map(([g, list]) => (
            <section key={g}><h3>{g}</h3><ul>{list.map((m, i) => (
              <li key={m.n + i}><div><b>{m.n}</b><span>{m.p}</span></div>{m.d && <p>{m.d}</p>}</li>
            ))}</ul></section>
          ))}
          {!groups.length && <p className="none">Nothing here matches. Try another word, or turn off the vegetarian filter.</p>}
        </div>
      </div>
    </dialog>
  );
}
