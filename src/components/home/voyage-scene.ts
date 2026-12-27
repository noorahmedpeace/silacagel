import { createContainer } from "./container-3d";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/** Progress of p through the window a..b, held at 0 and 1 outside it. */
const span = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const smooth = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3.2);

// Where the container sits in ship.webp, so the camera flies into that exact box.
const SHIP = { width: 1672, height: 941, boxX: 0.645, boxY: 0.484 };
// ship-phone.webp is the slice x 835-2065 of the 2300px original, the part a
// phone shows at object-position 78%. Same scene units as SHIP.
const SHIP_PHONE = { width: 894, height: 941, boxX: 0.527, boxY: 0.484 };
const INSIDE = { width: 2300, height: 1294 };
const DROP_COUNT = 150;

/** Runs the hero scene until the returned function is called. */
export function startVoyage(stage: HTMLElement, canvasClass: string): () => void {
  const part = <T extends HTMLElement>(name: string) => stage.querySelector<T>(`[data-v="${name}"]`)!;
  const pin = part("pin");
  const ship = part("ship");
  const soft = part("soft");
  const inside = part<HTMLImageElement>("inside");
  const shade = part("shade");
  const sachet = part("sachet");
  const rainCanvas = part<HTMLCanvasElement>("rain");
  const rain2d = rainCanvas.getContext("2d")!;

  const says = [...stage.querySelectorAll<HTMLElement>("[data-in]")].map((element) => ({
    element,
    from: Number(element.dataset.in),
    to: Number(element.dataset.out),
    words: [...element.querySelectorAll<HTMLElement>("h1 > span > span, h2 > span > span")],
    wet: element.querySelector<HTMLElement>("h2 [data-wet]"),
    rest: [...element.children].slice(1) as HTMLElement[],
  }));

  // Made here, not in the markup: a released WebGL context cannot be reused.
  const glCanvas = document.createElement("canvas");
  glCanvas.className = canvasClass;
  glCanvas.setAttribute("aria-hidden", "true");
  soft.after(glCanvas);

  const seeded = ((s) => () => ((s = (Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9) | 0) >>> 0) / 4294967296)(7);
  const drops = Array.from({ length: DROP_COUNT }, () => ({
    x: seeded(),
    y: seeded(),
    speed: 0.55 + seeded() * 0.8,
    length: 0.5 + seeded(),
  }));

  let container: Awaited<ReturnType<typeof createContainer>> = null;
  let width = 0;
  let height = 0;
  let ratio = 1;
  let small = false;
  let sachetWidth = 0;
  let sachetHeight = 0;
  let centerX = 0;
  let centerY = 0;
  let boxX = 0;
  let boxY = 0;
  let stickyTop = 0;
  let glQuality = 1;
  let lastShot = "";

  const glRatio = () => Math.min(window.devicePixelRatio || 1, small ? 2 : 1.25) * glQuality;

  const measure = () => {
    width = pin.clientWidth;
    height = pin.clientHeight;
    ratio = Math.min(window.devicePixelRatio || 1, 2);
    small = width <= 760;
    stickyTop = parseFloat(getComputedStyle(pin).top) || 0;
    rainCanvas.width = width * ratio;
    rainCanvas.height = height * ratio;
    const w = ship.offsetWidth;
    const h = ship.offsetHeight;
    const pic = window.matchMedia("(max-width: 760px)").matches ? SHIP_PHONE : SHIP;
    const scale = Math.max(w / pic.width, h / pic.height);
    const x = pic.boxX * pic.width * scale + (w - pic.width * scale) * (small ? 0.78 : 0.74);
    const y = pic.boxY * pic.height * scale + (h - pic.height * scale) * 0.5;
    boxX = ship.offsetLeft + x;
    boxY = ship.offsetTop + y;
    ship.style.transformOrigin = soft.style.transformOrigin = `${x}px ${y}px`;
    sachetWidth = sachet.offsetWidth;
    sachetHeight = sachet.offsetHeight;
    centerX = small ? width / 2 : width * 0.71;
    centerY = small ? height * 0.68 : height * 0.53;
    container?.size(width, height, glRatio());
    lastShot = "";
  };

  const drawRain = (seconds: number, amount: number, pull: number) => {
    rain2d.setTransform(ratio, 0, 0, ratio, 0, 0);
    rain2d.clearRect(0, 0, width, height);
    rainCanvas.style.opacity = amount > 0 ? "1" : "0";
    if (amount <= 0) return;
    rain2d.lineCap = "round";
    drops.forEach((drop, index) => {
      if (index / DROP_COUNT > amount) return;
      const q = smooth(clamp(pull * 1.6 - drop.length * 0.5));
      const x = mix(drop.x * width, centerX, q);
      const y = mix((((drop.y + seconds * drop.speed * 0.55) % 1.15) * height) - 40, centerY, q);
      const length = (14 + 26 * drop.length) * (1 - q * 0.7);
      rain2d.strokeStyle = `rgba(186,212,255,${(1 - q) * 0.75})`;
      rain2d.lineWidth = 1.3 + drop.length * 1.3;
      rain2d.beginPath();
      rain2d.moveTo(x, y);
      rain2d.lineTo(x + (centerX - x) * q * 0.05, y + length);
      rain2d.stroke();
    });
  };

  let pointer = 0;
  let sway = 0;
  let frameTime = 16;
  let slowFrames = 0;
  const drawShot = (t: number, settle: number, dt: number) => {
    const done = t >= 1;
    const zoom = 0.96 + 0.04 * smooth(settle);
    sway += (pointer - sway) * (1 - Math.exp(-dt * 4));
    ship.style.opacity = done || t >= 0.24 ? "0" : "1";
    ship.style.transform = `scale(${1 + 0.12 * smooth(span(t, 0, 0.5))})`;
    soft.style.opacity = done ? "0" : String(Math.max(0.01, span(t, 0.06, 0.24)));
    soft.style.transform = `scale(${1 + 0.5 * smooth(t)})`;
    shade.style.opacity = String(t <= 0 ? 1 : mix(1 - 0.8 * span(t, 0, 0.25), 0.62, span(t, 0.82, 1)));
    inside.style.opacity = done ? "1" : "0";
    inside.style.transform = `scale(${zoom})`;
    glCanvas.style.opacity = container && t > 0 && !done ? "1" : "0";
    if (!container) {
      if (t > 0.7) inside.style.opacity = String(span(t, 0.7, 1));
      return;
    }
    const shot = t.toFixed(4) + sway.toFixed(3);
    if (t <= 0 || done || shot === lastShot) return;
    lastShot = shot;
    // A slow graphics chip gets a slightly smaller picture instead of a stutter.
    frameTime += (Math.min(dt * 1000, 60) - frameTime) * 0.15;
    if (++slowFrames > 10 && frameTime > 22 && glQuality > 0.55) {
      glQuality *= 0.82;
      slowFrames = 0;
      frameTime = 16;
      container.size(width, height, glRatio());
    }
    container.draw(
      t,
      { x: boxX, y: boxY, w: small ? 26 : 44 },
      {
        x: width / 2,
        y: height / 2,
        s: Math.max((1.08 * width) / INSIDE.width, (1.08 * height) / INSIDE.height) * zoom,
      },
      sway,
    );
  };

  const drawCopy = (p: number) => {
    for (const say of says) {
      const first = say.from < 0;
      const arrive = first ? 1 : span(p, say.from, say.from + 0.05);
      const leave = span(p, say.to - 0.024, say.to);
      const visible = arrive > 0 && leave < 1;
      say.element.style.visibility = visible ? "visible" : "hidden";
      if (!visible) continue;
      say.element.style.opacity = "1";
      const count = say.words.length;
      say.words.forEach((word, i) => {
        const a = (i / count) * 0.55;
        const t = easeOut(span(arrive, a, a + 0.45));
        const u = smooth(span(leave, (i / count) * 0.4, (i / count) * 0.4 + 0.6));
        word.style.transform = `translateY(${(1 - t) * 20 - u * 16}px)`;
        word.style.opacity = String(t * (1 - u));
      });
      say.rest.forEach((element, i) => {
        const t = easeOut(span(arrive, 0.45 + i * 0.12, 0.88 + i * 0.12));
        element.style.opacity = String(t * (1 - span(leave, 0, 0.6)));
        element.style.transform = `translateY(${(1 - t) * 24 - leave * 18}px)`;
      });
      say.wet?.style.setProperty("--wl", (span(p, say.from + 0.03, say.to - 0.03) * 0.8).toFixed(3));
    }
  };

  let running = false;
  let frame = 0;
  let previous = 0;
  let eased: number | null = null;
  const draw = (now: number) => {
    if (!running) return;
    const rect = stage.getBoundingClientRect();
    const raw = clamp((stickyTop - rect.top) / Math.max(1, rect.height - height));
    const dt = Math.min(0.1, (now - previous) / 1000);
    previous = now;
    // Follow the scroll with a little weight; a jump link lands at once.
    eased = eased === null || Math.abs(raw - eased) > 0.3 ? raw : eased + (raw - eased) * (1 - Math.exp(-dt * 9));
    // The story ends when the sachet has dried the air.
    const p = eased * 0.56;
    const seconds = now / 1000;
    drawCopy(p);
    drawShot(span(p, 0.045, 0.32), span(p, 0.32, 0.56), dt);
    drawRain(seconds, span(p, 0.3, 0.34), span(p, 0.46, 0.55));
    const drop = smooth(span(p, 0.385, 0.47));
    const y = mix(-sachetHeight, centerY, drop);
    const swing = Math.sin(seconds * 1.1) * 2.4 * (1 - span(p, 0.55, 0.62));
    sachet.style.transform = `translate3d(${centerX - sachetWidth / 2}px,${y - sachetHeight / 2}px,0) rotate(${swing}deg)`;
    sachet.style.opacity = p > 0.38 ? "1" : "0";
    frame = requestAnimationFrame(draw);
  };

  let stopped = false;
  inside
    .decode()
    .then(() => createContainer(glCanvas, inside, () => stopped))
    .then((built) => {
      if (stopped) return;
      container = built;
      measure();
    })
    // Without the 3D box the scene cross-fades to the interior picture.
    .catch(() => {});

  const onPointer = (event: PointerEvent) => {
    if (event.pointerType === "mouse") pointer = (event.clientX / window.innerWidth) * 2 - 1;
  };
  window.addEventListener("pointermove", onPointer, { passive: true });
  measure();
  const resize = new ResizeObserver(measure);
  resize.observe(pin);
  const inView = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !running) {
      running = true;
      previous = performance.now();
      frame = requestAnimationFrame(draw);
    } else if (!entry.isIntersecting) {
      running = false;
    }
  });
  inView.observe(stage);

  return () => {
    stopped = true;
    running = false;
    cancelAnimationFrame(frame);
    resize.disconnect();
    inView.disconnect();
    window.removeEventListener("pointermove", onPointer);
    glCanvas.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext();
    glCanvas.remove();
  };
}
