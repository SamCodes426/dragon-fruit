/**
 * Generates the brand-toned SVG placeholder artwork in `public/images/`.
 *
 * These stand in for real farm photography so the layouts read as designed.
 * When you have real photos, drop them in `public/images/` and point
 * `src/data/images.ts` at the new files — nothing else needs to change.
 *
 * Usage: node scripts/generate-placeholder-images.mjs
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT_DIR = join(
  dirname(fileURLToPath(import.meta.url)),
  "..",
  "public",
  "images",
);

/* ------------------------------------------------------------------ */
/* Palette                                                             */
/* ------------------------------------------------------------------ */

const C = {
  forestDeep: "#12281C",
  forest: "#1D3D2A",
  leaf: "#3F6B45",
  leafLight: "#5C8A55",
  moss: "#8AA36A",
  sage: "#B7C3A0",
  pink: "#D31F6B",
  magenta: "#A81454",
  blush: "#F0A3C0",
  rose: "#E85C92",
  cream: "#FAF5EB",
  sand: "#EDDFC6",
  wheat: "#DCC49B",
  clay: "#A97545",
  bark: "#6A492E",
  ink: "#231F1C",
  dawn1: "#F6DCBB",
  dawn2: "#EFB98C",
  dusk1: "#E8A07B",
  dusk2: "#B96C6C",
  night1: "#10201A",
  night2: "#1E3830",
};

/* ------------------------------------------------------------------ */
/* Deterministic randomness — same output on every run                 */
/* ------------------------------------------------------------------ */

function mulberry32(seed) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// One decimal is plenty at these canvas sizes and keeps the files small.
const round = (n) => Math.round(n * 10) / 10;

/* ------------------------------------------------------------------ */
/* Building blocks                                                     */
/* ------------------------------------------------------------------ */

function defs(extra = "") {
  return `<defs>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="18"/>
    </filter>
    <filter id="haze" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="46"/>
    </filter>
    ${extra}
  </defs>`;
}

const grain = (w, h, opacity = 0.16) =>
  `<rect width="${w}" height="${h}" filter="url(#grain)" opacity="${opacity}" style="mix-blend-mode:overlay"/>`;

const vignette = (w, h) =>
  `<rect width="${w}" height="${h}" fill="url(#vig)"/>`;

const vigDef = `<radialGradient id="vig" cx="50%" cy="45%" r="75%">
    <stop offset="55%" stop-color="#000" stop-opacity="0"/>
    <stop offset="100%" stop-color="#000" stop-opacity="0.34"/>
  </radialGradient>`;

function linearGradient(id, stops, angle = 90) {
  const rad = ((angle - 90) * Math.PI) / 180;
  const x = Math.cos(rad) / 2;
  const y = Math.sin(rad) / 2;
  return `<linearGradient id="${id}" x1="${round(0.5 - x)}" y1="${round(0.5 - y)}" x2="${round(0.5 + x)}" y2="${round(0.5 + y)}">
    ${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join("")}
  </linearGradient>`;
}

/** A soft, hand-drawn looking hill silhouette. */
function hill(w, baseY, amplitude, fill, rnd, opacity = 1) {
  const steps = 6;
  const points = [];
  for (let i = 0; i <= steps; i += 1) {
    const x = (w / steps) * i;
    const y =
      baseY - Math.sin((i / steps) * Math.PI) * amplitude * (0.7 + rnd() * 0.6);
    points.push([round(x), round(y)]);
  }
  let d = `M -10 ${baseY + amplitude * 2} L ${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length; i += 1) {
    const [px, py] = points[i - 1];
    const [cx, cy] = points[i];
    d += ` C ${round((px + cx) / 2)} ${py} ${round((px + cx) / 2)} ${cy} ${cx} ${cy}`;
  }
  d += ` L ${w + 10} ${baseY + amplitude * 2} Z`;
  return `<path d="${d}" fill="${fill}" opacity="${opacity}"/>`;
}

/** A dragon fruit: oval body with curling bracts. */
function dragonFruit(
  cx,
  cy,
  r,
  rotation,
  rnd,
  { body = C.pink, bract = C.leafLight } = {},
) {
  const bracts = [];
  const count = 7;
  for (let i = 0; i < count; i += 1) {
    const a = (i / count) * Math.PI * 2 + rnd() * 0.35;
    const len = r * (0.85 + rnd() * 0.55);
    const bx = cx + Math.cos(a) * r * 0.72;
    const by = cy + Math.sin(a) * r * 0.92;
    const tx = cx + Math.cos(a) * len * 1.5;
    const ty = cy + Math.sin(a) * len * 1.7;
    const nx = Math.cos(a + 1.5) * r * 0.3;
    const ny = Math.sin(a + 1.5) * r * 0.3;
    bracts.push(
      `<path d="M ${round(bx - nx)} ${round(by - ny)} Q ${round((bx + tx) / 2 + nx * 1.6)} ${round((by + ty) / 2 + ny * 1.6)} ${round(tx)} ${round(ty)} Q ${round((bx + tx) / 2 - nx * 0.4)} ${round((by + ty) / 2 - ny * 0.4)} ${round(bx + nx)} ${round(by + ny)} Z" fill="${bract}" opacity="${round(0.75 + rnd() * 0.25)}"/>`,
    );
  }
  return `<g transform="rotate(${round(rotation)} ${round(cx)} ${round(cy)})">
    ${bracts.join("")}
    <ellipse cx="${round(cx)}" cy="${round(cy)}" rx="${round(r * 0.78)}" ry="${round(r)}" fill="${body}"/>
    <ellipse cx="${round(cx - r * 0.24)}" cy="${round(cy - r * 0.26)}" rx="${round(r * 0.34)}" ry="${round(r * 0.44)}" fill="#fff" opacity="0.16"/>
  </g>`;
}

/** A trellis post with drooping cactus arms, the signature dragon fruit shape. */
function cactusPost(x, groundY, height, scale, rnd, opacity = 1) {
  const postW = 16 * scale;
  const topY = groundY - height;
  const arms = [];
  // Distant plants get less detail — it would not be legible anyway, and the
  // path count is what drives file size.
  const detailed = scale > 0.62;
  const armCount = detailed ? 4 + Math.floor(rnd() * 3) : 2;
  for (let i = 0; i < armCount; i += 1) {
    const side = i % 2 === 0 ? -1 : 1;
    const start = topY + 6 * scale + rnd() * 14 * scale;
    const len = height * (0.42 + rnd() * 0.36);
    const spread = (34 + rnd() * 46) * scale * side;
    arms.push(
      `<path d="M ${round(x)} ${round(start)} C ${round(x + spread)} ${round(start - 14 * scale)} ${round(x + spread * 1.25)} ${round(start + len * 0.5)} ${round(x + spread * 0.92)} ${round(start + len)}"
        fill="none" stroke="${C.leaf}" stroke-width="${round(13 * scale)}" stroke-linecap="round" opacity="${round(0.85 + rnd() * 0.15)}"/>`,
    );
    if (detailed && rnd() > 0.45) {
      arms.push(
        dragonFruit(
          x + spread * 0.95,
          start + len + 12 * scale,
          15 * scale,
          rnd() * 40 - 20,
          rnd,
        ),
      );
    }
  }
  return `<g opacity="${opacity}">
    <rect x="${round(x - postW / 2)}" y="${round(topY)}" width="${round(postW)}" height="${round(height)}" rx="${round(postW * 0.3)}" fill="${C.bark}" opacity="0.85"/>
    <path d="M ${round(x)} ${round(groundY)} L ${round(x)} ${round(topY + 10 * scale)}" stroke="${C.leaf}" stroke-width="${round(19 * scale)}" stroke-linecap="round"/>
    ${arms.join("")}
    <ellipse cx="${round(x)}" cy="${round(topY + 4 * scale)}" rx="${round(30 * scale)}" ry="${round(14 * scale)}" fill="${C.leafLight}"/>
  </g>`;
}

/* ------------------------------------------------------------------ */
/* Scenes                                                              */
/* ------------------------------------------------------------------ */

const scenes = {
  /** Rows of dragon fruit trellises receding toward a warm horizon. */
  plantation(w, h, rnd, { mood = "dawn" } = {}) {
    const sky =
      mood === "dusk"
        ? [
            ["0%", C.dusk2],
            ["55%", C.dusk1],
            ["100%", C.dawn1],
          ]
        : [
            ["0%", "#CFE0D0"],
            ["48%", C.dawn1],
            ["100%", C.dawn2],
          ];
    const horizon = h * 0.52;
    const posts = [];
    const rows = 5;
    for (let r = 0; r < rows; r += 1) {
      const t = r / (rows - 1);
      const y = horizon + (h - horizon) * Math.pow(t, 1.7) * 0.92 + 10;
      const scale = 0.28 + t * 1.15;
      // Fixed count per row rather than a fixed gap: distant rows would
      // otherwise emit hundreds of near-invisible plants.
      const count = Math.round(11 - t * 5);
      const gap = w / count;
      for (let i = -1; i <= count; i += 1) {
        posts.push({
          x: gap * (i + 0.5) + (rnd() - 0.5) * gap * 0.3,
          y,
          scale,
          depth: t,
        });
      }
    }
    posts.sort((a, b) => a.depth - b.depth);
    return `${defs(
      `${linearGradient("sky", sky)}${linearGradient("ground", [
        ["0%", C.moss],
        ["45%", C.leaf],
        ["100%", C.forest],
      ])}${vigDef}`,
    )}
      <rect width="${w}" height="${h}" fill="url(#sky)"/>
      <circle cx="${round(w * 0.74)}" cy="${round(horizon * 0.42)}" r="${round(h * 0.13)}" fill="#FFF3D9" opacity="0.85" filter="url(#haze)"/>
      <circle cx="${round(w * 0.74)}" cy="${round(horizon * 0.42)}" r="${round(h * 0.055)}" fill="#FFF8E7" opacity="0.95"/>
      ${hill(w, horizon + 6, h * 0.09, C.leaf, rnd, 0.35)}
      ${hill(w, horizon + 14, h * 0.055, C.forest, rnd, 0.28)}
      {/* Wavy leading edge over a flat fill: a straight rect top reads as a
          UI seam rather than a horizon once the image is cropped. */}
      ${hill(w, horizon + h * 0.03, h * 0.035, "url(#ground)", rnd)}
      <rect x="0" y="${round(horizon + h * 0.06)}" width="${w}" height="${round(h - horizon)}" fill="url(#ground)"/>
      ${posts
        .map(
          (p) =>
            `${cactusPost(p.x, p.y, 120 * p.scale + 40, p.scale, rnd, 0.35 + p.depth * 0.65)}`,
        )
        .join("")}
      ${vignette(w, h)}${grain(w, h)}`;
  },

  /** Macro shot: a halved fruit showing speckled flesh. */
  fleshCloseUp(w, h, rnd, { flesh = "magenta" } = {}) {
    const palettes = {
      magenta: {
        inner: "#C81E63",
        outer: C.pink,
        rind: "#E0356F",
        seed: "#2A1220",
      },
      white: {
        inner: "#F7F2F4",
        outer: "#FBF7F8",
        rind: C.rose,
        seed: "#2A1220",
      },
      yellow: {
        inner: "#FCF6E4",
        outer: "#FEFBF2",
        rind: "#EFC34A",
        seed: "#2A1220",
      },
    };
    const p = palettes[flesh] ?? palettes.magenta;
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = Math.min(w, h) * 0.36;
    const seeds = [];
    for (let i = 0; i < 190; i += 1) {
      const a = rnd() * Math.PI * 2;
      const rr = Math.sqrt(rnd()) * r * 0.82;
      seeds.push(
        `<ellipse cx="${round(cx + Math.cos(a) * rr)}" cy="${round(cy + Math.sin(a) * rr)}" rx="${round(r * 0.019 + rnd() * r * 0.012)}" ry="${round(r * 0.013 + rnd() * r * 0.009)}" fill="${p.seed}" opacity="${round(0.55 + rnd() * 0.45)}" transform="rotate(${round(rnd() * 180)} ${round(cx + Math.cos(a) * rr)} ${round(cy + Math.sin(a) * rr)})"/>`,
      );
    }
    return `${defs(
      `${linearGradient("bg", [
        ["0%", C.sand],
        ["100%", C.wheat],
      ])}<radialGradient id="flesh" cx="42%" cy="38%" r="70%"><stop offset="0%" stop-color="${p.outer}"/><stop offset="100%" stop-color="${p.inner}"/></radialGradient>${vigDef}`,
    )}
      <rect width="${w}" height="${h}" fill="url(#bg)"/>
      ${Array.from({ length: 5 }, () => {
        const bx = rnd() * w;
        const by = rnd() * h;
        return `<circle cx="${round(bx)}" cy="${round(by)}" r="${round(h * (0.12 + rnd() * 0.2))}" fill="${C.blush}" opacity="0.2" filter="url(#haze)"/>`;
      }).join("")}
      <ellipse cx="${round(cx)}" cy="${round(cy + r * 0.12)}" rx="${round(r * 1.16)}" ry="${round(r * 1.1)}" fill="${C.ink}" opacity="0.18" filter="url(#soft)"/>
      <circle cx="${round(cx)}" cy="${round(cy)}" r="${round(r * 1.06)}" fill="${p.rind}"/>
      <circle cx="${round(cx)}" cy="${round(cy)}" r="${round(r * 0.99)}" fill="#fff" opacity="0.35"/>
      <circle cx="${round(cx)}" cy="${round(cy)}" r="${round(r * 0.93)}" fill="url(#flesh)"/>
      ${seeds.join("")}
      <ellipse cx="${round(cx - r * 0.3)}" cy="${round(cy - r * 0.34)}" rx="${round(r * 0.4)}" ry="${round(r * 0.3)}" fill="#fff" opacity="0.14" transform="rotate(-25 ${round(cx)} ${round(cy)})"/>
      ${vignette(w, h)}${grain(w, h, 0.13)}`;
  },

  /** A single plant against a shallow-depth background. */
  plantPortrait(w, h, rnd) {
    return `${defs(
      `${linearGradient("bg", [
        ["0%", "#DCE6D2"],
        ["60%", C.sage],
        ["100%", C.moss],
      ])}${vigDef}`,
    )}
      <rect width="${w}" height="${h}" fill="url(#bg)"/>
      ${Array.from({ length: 7 }, () => {
        const bx = rnd() * w;
        const by = h * (0.15 + rnd() * 0.8);
        return `<circle cx="${round(bx)}" cy="${round(by)}" r="${round(h * (0.06 + rnd() * 0.16))}" fill="${C.leaf}" opacity="${round(0.14 + rnd() * 0.16)}" filter="url(#haze)"/>`;
      }).join("")}
      ${cactusPost(w * 0.5, h * 1.02, h * 0.78, Math.min(w, h) / 420, rnd)}
      ${dragonFruit(w * 0.34, h * 0.62, Math.min(w, h) * 0.085, -12, rnd)}
      ${dragonFruit(w * 0.68, h * 0.72, Math.min(w, h) * 0.075, 18, rnd)}
      ${vignette(w, h)}${grain(w, h)}`;
  },

  /** Night-blooming flower — the moment before the fruit sets. */
  flower(w, h, rnd) {
    const cx = w * 0.5;
    const cy = h * 0.52;
    const r = Math.min(w, h) * 0.34;
    const petals = [];
    for (let ring = 0; ring < 3; ring += 1) {
      const count = 9 + ring * 3;
      const len = r * (1.05 - ring * 0.19);
      const wide = r * (0.17 - ring * 0.03);
      for (let i = 0; i < count; i += 1) {
        const a = (i / count) * Math.PI * 2 + ring * 0.3 + rnd() * 0.08;
        const tx = cx + Math.cos(a) * len;
        const ty = cy + Math.sin(a) * len;
        const nx = Math.cos(a + Math.PI / 2) * wide;
        const ny = Math.sin(a + Math.PI / 2) * wide;
        const fill = ring === 0 ? "#F3E7C8" : "#FBF7EC";
        petals.push(
          `<path d="M ${round(cx + nx)} ${round(cy + ny)} Q ${round((cx + tx) / 2 + nx * 1.7)} ${round((cy + ty) / 2 + ny * 1.7)} ${round(tx)} ${round(ty)} Q ${round((cx + tx) / 2 - nx * 1.7)} ${round((cy + ty) / 2 - ny * 1.7)} ${round(cx - nx)} ${round(cy - ny)} Z" fill="${fill}" opacity="${round(0.78 + rnd() * 0.22)}"/>`,
        );
      }
    }
    const stamens = Array.from({ length: 26 }, () => {
      const a = rnd() * Math.PI * 2;
      const len = r * (0.18 + rnd() * 0.3);
      return `<path d="M ${round(cx)} ${round(cy)} L ${round(cx + Math.cos(a) * len)} ${round(cy + Math.sin(a) * len)}" stroke="#E9C86A" stroke-width="${round(r * 0.018)}" stroke-linecap="round" opacity="0.9"/>`;
    });
    return `${defs(
      `${linearGradient("bg", [
        ["0%", C.night1],
        ["100%", C.night2],
      ])}${vigDef}`,
    )}
      <rect width="${w}" height="${h}" fill="url(#bg)"/>
      ${Array.from({ length: 5 }, () => {
        const bx = rnd() * w;
        const by = rnd() * h;
        return `<circle cx="${round(bx)}" cy="${round(by)}" r="${round(h * (0.08 + rnd() * 0.18))}" fill="${C.leaf}" opacity="0.28" filter="url(#haze)"/>`;
      }).join("")}
      <circle cx="${round(cx)}" cy="${round(cy)}" r="${round(r * 1.25)}" fill="#F6EFD8" opacity="0.14" filter="url(#haze)"/>
      ${petals.join("")}
      <circle cx="${round(cx)}" cy="${round(cy)}" r="${round(r * 0.2)}" fill="#F5E5B4"/>
      ${stamens.join("")}
      ${vignette(w, h)}${grain(w, h)}`;
  },

  /** Fruit gathered in a crate at the edge of the field. */
  harvestCrate(w, h, rnd) {
    const crateY = h * 0.55;
    const crateW = w * 0.62;
    const crateX = (w - crateW) / 2;
    const fruits = [];
    for (let i = 0; i < 11; i += 1) {
      const fx = crateX + crateW * (0.1 + rnd() * 0.8);
      const fy = crateY + h * (0.02 + rnd() * 0.12);
      fruits.push({
        fx,
        fy,
        r: Math.min(w, h) * (0.055 + rnd() * 0.025),
        rot: rnd() * 60 - 30,
      });
    }
    fruits.sort((a, b) => a.fy - b.fy);
    return `${defs(
      `${linearGradient("bg", [
        ["0%", C.dawn1],
        ["45%", C.sage],
        ["100%", C.leaf],
      ])}${linearGradient("wood", [
        ["0%", C.clay],
        ["100%", C.bark],
      ])}${vigDef}`,
    )}
      <rect width="${w}" height="${h}" fill="url(#bg)"/>
      ${hill(w, h * 0.5, h * 0.08, C.forest, rnd, 0.3)}
      ${Array.from({ length: 4 }, (_, i) =>
        cactusPost(w * (0.1 + i * 0.27), h * 0.55, h * 0.3, 0.45, rnd, 0.5),
      ).join("")}
      <rect x="${round(crateX)}" y="${round(crateY)}" width="${round(crateW)}" height="${round(h * 0.34)}" rx="${round(h * 0.03)}" fill="url(#wood)"/>
      ${Array.from({ length: 4 }, (_, i) => {
        const sy = crateY + h * 0.05 + i * h * 0.075;
        return `<rect x="${round(crateX + 6)}" y="${round(sy)}" width="${round(crateW - 12)}" height="${round(h * 0.022)}" rx="4" fill="#000" opacity="0.12"/>`;
      }).join("")}
      ${fruits.map((f) => dragonFruit(f.fx, f.fy, f.r, f.rot, rnd)).join("")}
      <rect x="${round(crateX)}" y="${round(crateY)}" width="${round(crateW)}" height="${round(h * 0.06)}" fill="#000" opacity="0.14"/>
      ${vignette(w, h)}${grain(w, h)}`;
  },

  /** Sorting and packing under shade. */
  packing(w, h, rnd) {
    const boxes = [
      { x: 0.14, y: 0.58, w: 0.3, h: 0.24 },
      { x: 0.47, y: 0.52, w: 0.26, h: 0.2 },
      { x: 0.42, y: 0.72, w: 0.36, h: 0.22 },
    ];
    return `${defs(
      `${linearGradient("bg", [
        ["0%", C.cream],
        ["100%", C.sand],
      ])}${linearGradient("box", [
        ["0%", C.wheat],
        ["100%", C.clay],
      ])}${vigDef}`,
    )}
      <rect width="${w}" height="${h}" fill="url(#bg)"/>
      <rect x="0" y="${round(h * 0.44)}" width="${w}" height="${round(h * 0.08)}" fill="${C.bark}" opacity="0.25"/>
      ${boxes
        .map(
          (b) => `<g>
            <rect x="${round(b.x * w)}" y="${round(b.y * h)}" width="${round(b.w * w)}" height="${round(b.h * h)}" rx="${round(h * 0.02)}" fill="url(#box)"/>
            <rect x="${round(b.x * w)}" y="${round(b.y * h)}" width="${round(b.w * w)}" height="${round(h * 0.035)}" fill="#000" opacity="0.1"/>
            <rect x="${round((b.x + b.w * 0.32) * w)}" y="${round((b.y + b.h * 0.35) * h)}" width="${round(b.w * w * 0.36)}" height="${round(b.h * h * 0.3)}" rx="6" fill="${C.cream}" opacity="0.6"/>
          </g>`,
        )
        .join("")}
      ${Array.from({ length: 6 }, (_, i) =>
        dragonFruit(
          w * (0.2 + i * 0.12),
          h * (0.5 + rnd() * 0.04),
          Math.min(w, h) * 0.05,
          rnd() * 50 - 25,
          rnd,
        ),
      ).join("")}
      ${vignette(w, h)}${grain(w, h)}`;
  },

  /** People walking the rows — used for the farm-visit imagery. */
  visitors(w, h, rnd) {
    // Drop the horizon in portrait crops, otherwise the lower half of the
    // frame is a flat empty band of green.
    const groundY = h * (h > w ? 0.74 : 0.62);
    const figure = (x, scale, tint) => {
      const bodyH = h * 0.26 * scale;
      const headR = bodyH * 0.17;
      return `<g opacity="0.9">
        <circle cx="${round(x)}" cy="${round(groundY - bodyH - headR * 0.4)}" r="${round(headR)}" fill="${tint}"/>
        <path d="M ${round(x)} ${round(groundY - bodyH + headR * 0.5)}
                 C ${round(x - headR * 1.6)} ${round(groundY - bodyH * 0.55)} ${round(x - headR * 1.4)} ${round(groundY)} ${round(x - headR * 1.1)} ${round(groundY)}
                 L ${round(x + headR * 1.1)} ${round(groundY)}
                 C ${round(x + headR * 1.4)} ${round(groundY)} ${round(x + headR * 1.6)} ${round(groundY - bodyH * 0.55)} ${round(x)} ${round(groundY - bodyH + headR * 0.5)} Z" fill="${tint}"/>
      </g>`;
    };
    return `${defs(
      `${linearGradient("bg", [
        ["0%", "#D6E4D2"],
        ["50%", C.dawn1],
        ["100%", C.moss],
      ])}${vigDef}`,
    )}
      <rect width="${w}" height="${h}" fill="url(#bg)"/>
      <circle cx="${round(w * 0.22)}" cy="${round(h * 0.2)}" r="${round(h * 0.1)}" fill="#FFF6E2" opacity="0.9" filter="url(#haze)"/>
      ${hill(w, groundY - h * 0.04, h * 0.07, C.leaf, rnd, 0.32)}
      ${hill(w, groundY + h * 0.03, h * 0.05, C.leaf, rnd)}
      <rect x="0" y="${round(groundY + h * 0.06)}" width="${w}" height="${round(h - groundY)}" fill="${C.leaf}"/>
      ${hill(w, groundY + h * 0.03, h * 0.05, C.forest, rnd, 0.35)}
      <rect x="0" y="${round(groundY + h * 0.06)}" width="${w}" height="${round(h - groundY)}" fill="${C.forest}" opacity="0.35"/>
      ${Array.from({ length: 5 }, (_, i) =>
        cactusPost(
          w * (0.06 + i * 0.23),
          groundY + 6,
          Math.min(h * 0.3, w * 0.34),
          Math.min(w, h) / 1000,
          rnd,
          0.85,
        ),
      ).join("")}
      ${figure(w * 0.38, 1, C.forestDeep)}
      ${figure(w * 0.5, 0.82, C.bark)}
      ${figure(w * 0.6, 0.94, "#3A3330")}
      ${
        // Foreground row: gives the lower band depth instead of flat colour.
        Array.from({ length: 3 }, (_, i) =>
          cactusPost(
            w * (0.12 + i * 0.38),
            h * 1.04,
            (h - groundY) * 0.92,
            Math.min(w, h) / 620,
            rnd,
            0.95,
          ),
        ).join("")
      }
      ${vignette(w, h)}${grain(w, h)}`;
  },

  /** Soil, compost and roots — used for the sustainability story. */
  soil(w, h, rnd) {
    const bands = Array.from({ length: 6 }, (_, i) => {
      const y = h * (0.42 + i * 0.1);
      return hill(w, y, h * 0.03, i % 2 ? C.bark : C.clay, rnd, 0.5 - i * 0.05);
    });
    return `${defs(
      `${linearGradient("bg", [
        ["0%", C.moss],
        ["30%", C.clay],
        ["100%", "#4A3221"],
      ])}${vigDef}`,
    )}
      <rect width="${w}" height="${h}" fill="url(#bg)"/>
      ${bands.join("")}
      ${Array.from({ length: 40 }, () => {
        const x = rnd() * w;
        const y = h * (0.4 + rnd() * 0.6);
        const r = h * (0.004 + rnd() * 0.012);
        return `<circle cx="${round(x)}" cy="${round(y)}" r="${round(r)}" fill="#2C1D12" opacity="${round(0.2 + rnd() * 0.3)}"/>`;
      }).join("")}
      ${Array.from({ length: 5 }, (_, i) => {
        const x = w * (0.1 + i * 0.2);
        return `<path d="M ${round(x)} ${round(h * 0.42)} C ${round(x + 20)} ${round(h * 0.58)} ${round(x - 30)} ${round(h * 0.7)} ${round(x + 10)} ${round(h * 0.92)}" stroke="#EDE0C8" stroke-width="${round(h * 0.006)}" fill="none" opacity="0.4"/>`;
      }).join("")}
      ${Array.from({ length: 4 }, (_, i) => {
        const x = w * (0.14 + i * 0.24);
        return `<g><path d="M ${round(x)} ${round(h * 0.42)} L ${round(x)} ${round(h * 0.24)}" stroke="${C.leaf}" stroke-width="${round(h * 0.012)}" stroke-linecap="round"/>
        <ellipse cx="${round(x - h * 0.05)}" cy="${round(h * 0.24)}" rx="${round(h * 0.055)}" ry="${round(h * 0.025)}" fill="${C.leafLight}" transform="rotate(-25 ${round(x)} ${round(h * 0.24)})"/>
        <ellipse cx="${round(x + h * 0.05)}" cy="${round(h * 0.22)}" rx="${round(h * 0.055)}" ry="${round(h * 0.025)}" fill="${C.leaf}" transform="rotate(25 ${round(x)} ${round(h * 0.22)})"/></g>`;
      }).join("")}
      ${vignette(w, h)}${grain(w, h)}`;
  },

  /** Abstract organic texture for quiet background panels. */
  texture(w, h, rnd, { tone = "green" } = {}) {
    const tones = {
      green: [C.forest, C.leaf, C.moss],
      pink: [C.magenta, C.pink, C.blush],
      sand: [C.clay, C.wheat, C.sand],
    };
    const palette = tones[tone] ?? tones.green;
    return `${defs(
      `${linearGradient("bg", [
        ["0%", palette[0]],
        ["100%", palette[1]],
      ])}`,
    )}
      <rect width="${w}" height="${h}" fill="url(#bg)"/>
      ${Array.from({ length: 9 }, () => {
        const bx = rnd() * w;
        const by = rnd() * h;
        const r = Math.min(w, h) * (0.14 + rnd() * 0.3);
        return `<circle cx="${round(bx)}" cy="${round(by)}" r="${round(r)}" fill="${palette[2]}" opacity="${round(0.1 + rnd() * 0.18)}" filter="url(#haze)"/>`;
      }).join("")}
      ${grain(w, h, 0.2)}`;
  },
};

/* ------------------------------------------------------------------ */
/* Manifest                                                            */
/* ------------------------------------------------------------------ */

const IMAGES = [
  {
    file: "hero-plantation",
    scene: "plantation",
    w: 2400,
    h: 1500,
    seed: 11,
    opts: { mood: "dawn" },
  },
  {
    file: "farm-rows",
    scene: "plantation",
    w: 1800,
    h: 1200,
    seed: 22,
    opts: { mood: "dusk" },
  },
  { file: "farm-story", scene: "visitors", w: 1600, h: 1800, seed: 33 },
  {
    file: "fruit-red",
    scene: "fleshCloseUp",
    w: 1400,
    h: 1400,
    seed: 44,
    opts: { flesh: "magenta" },
  },
  {
    file: "fruit-white",
    scene: "fleshCloseUp",
    w: 1400,
    h: 1400,
    seed: 55,
    opts: { flesh: "white" },
  },
  {
    file: "fruit-yellow",
    scene: "fleshCloseUp",
    w: 1400,
    h: 1400,
    seed: 66,
    opts: { flesh: "yellow" },
  },
  {
    file: "fruit-macro",
    scene: "fleshCloseUp",
    w: 2000,
    h: 1200,
    seed: 77,
    opts: { flesh: "magenta" },
  },
  {
    file: "plant-portrait",
    scene: "plantPortrait",
    w: 1200,
    h: 1600,
    seed: 88,
  },
  { file: "plant-detail", scene: "plantPortrait", w: 1400, h: 1050, seed: 99 },
  { file: "flower-night", scene: "flower", w: 1600, h: 1200, seed: 101 },
  { file: "flower-square", scene: "flower", w: 1200, h: 1200, seed: 112 },
  { file: "harvest-crate", scene: "harvestCrate", w: 2000, h: 1250, seed: 123 },
  { file: "harvest-wide", scene: "harvestCrate", w: 2400, h: 1000, seed: 134 },
  { file: "packing", scene: "packing", w: 1600, h: 1200, seed: 145 },
  { file: "packing-square", scene: "packing", w: 1200, h: 1200, seed: 156 },
  { file: "farm-visit", scene: "visitors", w: 2000, h: 1250, seed: 167 },
  { file: "farm-visit-wide", scene: "visitors", w: 2400, h: 1000, seed: 178 },
  { file: "soil-care", scene: "soil", w: 1600, h: 1200, seed: 189 },
  { file: "soil-square", scene: "soil", w: 1200, h: 1200, seed: 190 },
  {
    file: "texture-green",
    scene: "texture",
    w: 1600,
    h: 900,
    seed: 201,
    opts: { tone: "green" },
  },
  {
    file: "texture-pink",
    scene: "texture",
    w: 1600,
    h: 900,
    seed: 212,
    opts: { tone: "pink" },
  },
];

mkdirSync(OUT_DIR, { recursive: true });

for (const image of IMAGES) {
  const rnd = mulberry32(image.seed);
  const body = scenes[image.scene](image.w, image.h, rnd, image.opts ?? {});
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${image.w} ${image.h}" width="${image.w}" height="${image.h}" role="presentation">${body}</svg>`;
  writeFileSync(join(OUT_DIR, `${image.file}.svg`), svg, "utf8");
}

process.stdout.write(
  `Generated ${IMAGES.length} placeholder images in public/images/\n`,
);
