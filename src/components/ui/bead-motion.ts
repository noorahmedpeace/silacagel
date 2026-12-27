import type { Air } from "@/lib/page-scenes";

const CELL = 128;
const VARIANTS = 4;

function fit(canvas: HTMLCanvasElement) {
  const { clientWidth: width, clientHeight: height } = canvas;
  const ratio = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const context = canvas.getContext("2d");
  context?.setTransform(ratio, 0, 0, ratio, 0, 0);
  return { context, width, height };
}

function load() {
  const image = new Image();
  image.src = "/home/bead-white.webp";
  return image.decode().then(() => image);
}

/** Runs `frame` only while the element is on screen and the tab is open. */
function whileVisible(element: Element, frame: (elapsed: number) => boolean) {
  let handle = 0;
  let last = 0;
  let visible = false;
  const tick = (now: number) => {
    const elapsed = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
    last = now;
    handle = frame(elapsed) && visible ? requestAnimationFrame(tick) : 0;
  };
  const wake = () => {
    if (handle || !visible) return;
    last = 0;
    handle = requestAnimationFrame(tick);
  };
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
  });
  observer.observe(element);
  return {
    wake,
    stop: () => {
      observer.disconnect();
      cancelAnimationFrame(handle);
    },
  };
}

type Bead = { x: number; y: number; px: number; py: number; r: number; cell: number };

/**
 * The footer scene: a sachet tips over, its beads fall, bounce and heap up on
 * the line above the emails, and the pointer pushes them about. Positions are
 * solved in small fixed steps; once everything is still the loop stops.
 */
export async function startPour(
  root: HTMLElement,
  canvas: HTMLCanvasElement,
  sachet: HTMLElement,
  floors: { wide: Element; narrow: Element },
  calm: boolean,
) {
  const sprite = await load();
  let { context, width, height } = fit(canvas);
  let floor = 0;
  let mouthX = 0;
  let mouthY = 0;
  let limit = 0;
  let small = false;
  let beads: Bead[] = [];
  let owed = 0;
  let clock = 0;
  let still = 0;
  const pointer = { x: -999, y: -999, vx: 0, vy: 0 };

  const measure = () => {
    ({ context, width, height } = fit(canvas));
    const box = canvas.getBoundingClientRect();
    small = width < 700;
    // Narrow screens stack: there the heap sits above the heading, clear of the buttons.
    const stacked = window.matchMedia("(max-width: 1100px)").matches;
    floor = (stacked ? floors.narrow : floors.wide).getBoundingClientRect().top - box.top;
    // The layout box, not the tilted one: a half turn puts its top edge at the foot.
    mouthX = sachet.offsetLeft + sachet.offsetWidth * 0.36;
    mouthY = sachet.offsetTop + sachet.offsetHeight * 0.9;
    limit = Math.round(stacked ? 40 + width * 0.09 : Math.min(330, (width - 640) * 0.26));
  };

  const add = () => {
    const r = small ? 8 + Math.random() * 6 : 10 + Math.random() * 9;
    const x = mouthX + (Math.random() - 0.5) * sachet.offsetWidth * 0.42;
    const y = mouthY - Math.random() * 14;
    beads.push({
      x,
      y,
      r,
      px: x + (small ? 0.4 : 0.9) + (Math.random() - 0.5) * 1.6,
      py: y - 1.5,
      cell: Math.floor(Math.random() * VARIANTS),
    });
  };

  const step = () => {
    const size = small ? 30 : 40;
    let fastest = 0;
    for (const bead of beads) {
      let vx = (bead.x - bead.px) * 0.997;
      let vy = (bead.y - bead.py) * 0.997 + 0.13;
      const dx = bead.x - pointer.x;
      const dy = bead.y - pointer.y;
      const distance = Math.hypot(dx, dy);
      const reach = 74;
      if (distance < reach && distance > 0.1) {
        const push = 1 - distance / reach;
        vx += (dx / distance) * push * 0.5 + pointer.vx * push * 0.06;
        vy += (dy / distance) * push * 0.5 + pointer.vy * push * 0.06;
      }
      // Fast down, gentle sideways and up: no bead is thrown across the words.
      vx = Math.max(-2.8, Math.min(2.8, vx));
      vy = Math.max(-2.2, Math.min(9, vy));
      bead.px = bead.x;
      bead.py = bead.y;
      bead.x += vx;
      bead.y += vy;
    }
    const grid = new Map<number, Bead[]>();
    for (const bead of beads) {
      const key = Math.floor(bead.x / size) * 4096 + Math.floor(bead.y / size);
      const cell = grid.get(key);
      if (cell) cell.push(bead);
      else grid.set(key, [bead]);
    }
    for (let pass = 0; pass < 4; pass += 1) {
      for (const [key, cell] of grid) {
        for (const near of [key, key + 1, key + 4095, key + 4096, key + 4097]) {
          const others = near === key ? cell : grid.get(near);
          if (!others) continue;
          for (let i = 0; i < cell.length; i += 1) {
            for (let j = others === cell ? i + 1 : 0; j < others.length; j += 1) {
              const a = cell[i];
              const b = others[j];
              const dx = b.x - a.x;
              const dy = b.y - a.y;
              const reach = a.r + b.r;
              const square = dx * dx + dy * dy;
              if (square >= reach * reach || square < 0.0001) continue;
              const distance = Math.sqrt(square);
              const nx = dx / distance;
              const ny = dy / distance;
              const half = (reach - distance) * 0.5;
              a.x -= nx * half;
              a.y -= ny * half;
              b.x += nx * half;
              b.y += ny * half;
              // Rubbing: beads in contact lose most of their sliding, so they heap.
              const slide = (b.x - b.px - a.x + a.px) * -ny + (b.y - b.py - a.y + a.py) * nx;
              a.x += -ny * slide * 0.16;
              a.y += nx * slide * 0.16;
              b.x -= -ny * slide * 0.16;
              b.y -= nx * slide * 0.16;
            }
          }
        }
      }
      for (const bead of beads) {
        if (bead.y > floor - bead.r) {
          const fall = bead.y - bead.py;
          bead.y = floor - bead.r;
          if (pass === 0 && fall > 1.6) bead.py = bead.y + fall * 0.28;
          bead.x -= (bead.x - bead.px) * 0.14;
        }
        if (bead.x < bead.r) bead.x = bead.r;
        if (bead.x > width - bead.r) bead.x = width - bead.r;
      }
    }
    for (const bead of beads) fastest = Math.max(fastest, Math.abs(bead.x - bead.px), Math.abs(bead.y - bead.py));
    return fastest;
  };

  const draw = () => {
    if (!context) return;
    context.clearRect(0, 0, width, height);
    context.fillStyle = "rgba(2, 3, 9, 0.5)";
    for (const bead of beads) {
      context.beginPath();
      context.arc(bead.x + bead.r * 0.1, bead.y + bead.r * 0.16, bead.r * 1.05, 0, Math.PI * 2);
      context.fill();
    }
    for (const bead of beads) {
      const side = bead.r * 2.13;
      context.drawImage(sprite, bead.cell * CELL, 0, CELL, CELL, bead.x - side / 2, bead.y - side / 2, side, side);
    }
  };

  const settle = () => {
    beads = [];
    for (let i = 0; i < limit * 5 + 500; i += 1) {
      if (beads.length < limit && i % 4 === 0) add();
      step();
    }
    root.dataset.pour = "done";
    draw();
  };

  measure();
  if (calm) {
    settle();
    const refit = new ResizeObserver(() => {
      measure();
      settle();
    });
    refit.observe(canvas);
    return () => refit.disconnect();
  }

  const loop = whileVisible(canvas, (elapsed) => {
    clock += elapsed;
    root.dataset.pour = beads.length < limit ? "on" : "done";
    // The sachet swings in first, then lets go.
    if (clock > 0.75) {
      owed = Math.min(owed + elapsed * (small ? 24 : 58), 6);
      while (owed >= 1 && beads.length < limit) {
        add();
        owed -= 1;
      }
    }
    const steps = Math.max(1, Math.min(3, Math.round(elapsed * 120)));
    let fastest = 0;
    for (let i = 0; i < steps; i += 1) fastest = step();
    pointer.vx *= 0.8;
    pointer.vy *= 0.8;
    draw();
    still = beads.length >= limit && fastest < 0.05 ? still + 1 : 0;
    return still < 50;
  });

  const move = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    const box = canvas.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    pointer.vx = Math.max(-30, Math.min(30, x - pointer.x));
    pointer.vy = Math.max(-30, Math.min(30, y - pointer.y));
    pointer.x = x;
    pointer.y = y;
    still = 0;
    if (y < floor + 60) loop.wake();
  };
  const leave = () => {
    pointer.x = -999;
    pointer.y = -999;
  };
  root.addEventListener("pointermove", move);
  root.addEventListener("pointerleave", leave);

  let known = `${width}x${height}`;
  const resize = new ResizeObserver(() => {
    if (`${canvas.clientWidth}x${canvas.clientHeight}` === known) return;
    const wasWidth = width;
    const wasFloor = floor;
    measure();
    known = `${width}x${height}`;
    for (const bead of beads) {
      bead.x = bead.px = Math.min(width - bead.r, (bead.x * width) / wasWidth);
      bead.y = bead.py = bead.y + floor - wasFloor;
    }
    beads.length = Math.min(beads.length, limit);
    still = 0;
    loop.wake();
  });
  resize.observe(canvas);

  return () => {
    loop.stop();
    resize.disconnect();
    root.removeEventListener("pointermove", move);
    root.removeEventListener("pointerleave", leave);
  };
}

type Mote = { x: number; y: number; z: number; r: number; speed: number; turn: number; cell: number };

/** The moving layer in front of a page's opening picture. */
export async function startAir(canvas: HTMLCanvasElement, air: Air) {
  const sprite = air === "beads" ? await load() : null;
  let { context, width, height } = fit(canvas);
  const count = () => {
    const share = Math.min(1, (width * height) / 900000);
    return Math.max(8, Math.round((air === "beads" ? 20 : air === "drops" ? 44 : 60) * share));
  };
  const make = (anywhere: boolean): Mote => {
    const z = Math.random();
    return {
      x: Math.random() * width,
      y: anywhere ? Math.random() * height : -60,
      z,
      r: air === "beads" ? 5 + z * z * 24 : air === "drops" ? 0.8 + z * 1.3 : 0.7 + z * 1.9,
      speed: air === "beads" ? 14 + z * 44 : air === "drops" ? 260 + z * 420 : 5 + z * 12,
      turn: Math.random() * 6.28,
      cell: Math.floor(Math.random() * VARIANTS),
    };
  };
  let motes = Array.from({ length: count() }, () => make(true)).sort((a, b) => a.z - b.z);

  // The nearest beads are out of focus, like a lens held close to them.
  const soft = document.createElement("canvas");
  if (sprite) {
    soft.width = CELL * VARIANTS;
    soft.height = CELL;
    const paint = soft.getContext("2d");
    if (paint) {
      paint.filter = "blur(7px)";
      for (let i = 0; i < VARIANTS; i += 1) {
        paint.drawImage(sprite, i * CELL, 0, CELL, CELL, i * CELL + 16, 16, CELL - 32, CELL - 32);
      }
    }
  }

  let time = 0;
  const loop = whileVisible(canvas, (elapsed) => {
    if (!context) return false;
    time += elapsed;
    context.clearRect(0, 0, width, height);
    for (const mote of motes) {
      mote.y += mote.speed * elapsed;
      mote.x += Math.sin(time * 0.5 + mote.turn) * elapsed * (air === "drops" ? 0 : 9);
      if (mote.y > height + 60) Object.assign(mote, make(false), { z: mote.z, r: mote.r, speed: mote.speed });
      // Words live on the left, so nothing bright crosses them.
      const clear = width < 760 ? 1 : Math.max(0, Math.min(1, (mote.x / width - 0.42) / 0.2));
      if (!clear) continue;
      if (air === "beads" && sprite) {
        const near = mote.z > 0.72;
        const side = mote.r * (near ? 2.9 : 2.13);
        context.globalAlpha = clear * (near ? 0.62 : 0.5 + mote.z * 0.5);
        context.drawImage(near ? soft : sprite, mote.cell * CELL, 0, CELL, CELL, mote.x - side / 2, mote.y - side / 2, side, side);
      } else if (air === "drops") {
        const tail = 10 + mote.z * 30;
        const line = context.createLinearGradient(0, mote.y - tail, 0, mote.y);
        line.addColorStop(0, "rgba(190, 215, 255, 0)");
        line.addColorStop(1, `rgba(215, 230, 255, ${0.25 + mote.z * 0.5})`);
        context.globalAlpha = clear;
        context.strokeStyle = line;
        context.lineWidth = mote.r;
        context.beginPath();
        context.moveTo(mote.x, mote.y - tail);
        context.lineTo(mote.x, mote.y);
        context.stroke();
      } else {
        context.globalAlpha = clear * (0.25 + 0.45 * (0.5 + 0.5 * Math.sin(time * 1.3 + mote.turn)));
        context.fillStyle = "#dbe7ff";
        context.beginPath();
        context.arc(mote.x, mote.y, mote.r, 0, Math.PI * 2);
        context.fill();
      }
    }
    context.globalAlpha = 1;
    return true;
  });
  const resize = new ResizeObserver(() => {
    ({ context, width, height } = fit(canvas));
    motes = Array.from({ length: count() }, () => make(true)).sort((a, b) => a.z - b.z);
  });
  resize.observe(canvas);
  return () => {
    loop.stop();
    resize.disconnect();
  };
}
