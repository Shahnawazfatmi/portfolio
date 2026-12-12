// Shared state between the page (scroll, pointer) and the 3D scene.
// Kept outside React so the render loop can read it every frame without re-renders.

/** World units between two layers along the camera path. */
export const GAP = 10;
/** How far in front of a layer the camera sits when that layer is centred. */
export const CAM_OFFSET = 5.5;

export const journey = {
  depth: 0,
  pointerX: 0,
  pointerY: 0,
};

/**
 * Turns the scroll position into a fractional layer depth. Every element with
 * `data-depth` is an anchor; between two anchors the depth eases, so the camera
 * settles at each layer and glides between them.
 */
export function readDepth(): number {
  const els = document.querySelectorAll<HTMLElement>("[data-depth]");
  if (!els.length) return 0;
  const vh = window.innerHeight;
  const sy = window.scrollY;
  const mid = sy + vh * 0.5;

  const anchors = Array.from(els, (el) => {
    const r = el.getBoundingClientRect();
    return { y: r.top + sy + Math.min(r.height, vh) * 0.5, d: Number(el.dataset.depth) || 0 };
  }).sort((a, b) => a.y - b.y);

  if (mid <= anchors[0].y) return anchors[0].d;
  for (let i = 0; i < anchors.length - 1; i++) {
    const a = anchors[i];
    const b = anchors[i + 1];
    if (mid <= b.y) {
      let t = (mid - a.y) / Math.max(1, b.y - a.y);
      t = t * t * (3 - 2 * t);
      return a.d + (b.d - a.d) * t;
    }
  }
  return anchors[anchors.length - 1].d;
}
