// Draws a live-site screenshot inside a browser frame (tab bar + address bar).
// Used for the 3D screens (as a texture) and for the flat previews on small screens.

export const SHOT_W = 1440;
export const SHOT_H = 900;
export const SHOT_BAR = 64;
export const SHOT_ASPECT = SHOT_W / (SHOT_H + SHOT_BAR);

type ShotOptions = { url: string; accent: string; crop?: [number, number, number, number] };

function roundRect(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

export function composeShot(img: HTMLImageElement, opts: ShotOptions, canvas = document.createElement("canvas")) {
  canvas.width = SHOT_W;
  canvas.height = SHOT_H + SHOT_BAR;
  const g = canvas.getContext("2d");
  if (!g) return canvas;

  // Browser bar
  g.fillStyle = "#0b0f15";
  g.fillRect(0, 0, SHOT_W, SHOT_BAR);
  ["#ff5f57", "#febc2e", "#28c840"].forEach((c, i) => {
    g.fillStyle = c;
    g.beginPath();
    g.arc(34 + i * 26, SHOT_BAR / 2, 7.5, 0, Math.PI * 2);
    g.fill();
  });
  g.fillStyle = "#151b24";
  roundRect(g, 130, 13, 640, 38, 19);
  g.fill();

  const u = new URL(opts.url);
  const host = u.host + (u.pathname === "/" ? "" : u.pathname);
  g.textBaseline = "middle";
  g.textAlign = "left";
  g.font = "500 20px 'Segoe UI', system-ui, -apple-system, sans-serif";
  g.fillStyle = "#6b7683";
  g.fillText("https://", 154, SHOT_BAR / 2 + 1);
  const pre = g.measureText("https://").width;
  g.fillStyle = "#e9eef3";
  g.fillText(host, 154 + pre, SHOT_BAR / 2 + 1);

  g.textAlign = "right";
  g.font = "600 17px Consolas, 'Cascadia Mono', ui-monospace, monospace";
  g.fillStyle = opts.accent;
  g.fillText("CLICK TO OPEN  ↗", SHOT_W - 30, SHOT_BAR / 2 + 1);

  // Page
  if (opts.crop) {
    const [sx, sy, sw, sh] = opts.crop;
    const grad = g.createLinearGradient(0, SHOT_BAR, SHOT_W, SHOT_BAR + SHOT_H);
    grad.addColorStop(0, "#0d131b");
    grad.addColorStop(1, "#06080c");
    g.fillStyle = grad;
    g.fillRect(0, SHOT_BAR, SHOT_W, SHOT_H);
    const scale = (SHOT_H - 70) / sh;
    const dw = sw * scale;
    const dh = sh * scale;
    g.drawImage(img, sx, sy, sw, sh, (SHOT_W - dw) / 2, SHOT_BAR + (SHOT_H - dh) / 2, dw, dh);
  } else {
    g.drawImage(img, 0, 0, img.naturalWidth, img.naturalHeight, 0, SHOT_BAR, SHOT_W, SHOT_H);
  }
  return canvas;
}

export function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}
