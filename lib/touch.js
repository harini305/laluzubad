let at = null, timer;
export const onTouch = (fn, wait = 140) => ({
  onPointerMove(e) { if (e.pointerType !== 'mouse' || e.buttons || !(e.movementX || e.movementY) || at === e.currentTarget) return; at = e.currentTarget; clearTimeout(timer); timer = setTimeout(fn, wait); },
  onPointerLeave() { at = null; clearTimeout(timer); },
  onPointerDown() { clearTimeout(timer); },
});
export const ask = (topic) => window.dispatchEvent(new CustomEvent('laluz:topic', { detail: topic }));
