// Cross-stitch drawing: paint a tiny picture, then sew one X per pixel.

const RED = "#a5142f";
const LEAF = "#2f7048";
const LIGHT_LEAF = "#5d9a5a";
const YELLOW = "#e9a820";
const WHITE = "#ffffff";
const BLUE = "#4a7fb0";
const BROWN = "#8a4b35";
const ROSE = "#e0567a";

/** Pixels fainter than this (0 to 255) are left unsewn. */
const MIN_ALPHA = 115;

type Paint = (ctx: CanvasRenderingContext2D) => void;

function brushes(ctx: CanvasRenderingContext2D) {
  const rect = (x: number, y: number, w: number, h: number, color: string) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  };
  const pattern = (x: number, y: number, rows: string[], palette: Record<string, string>) =>
    rows.forEach((row, j) =>
      [...row].forEach((key, i) => {
        if (palette[key]) rect(x + i, y + j, 1, 1, palette[key]);
      }),
    );
  const heart = (x: number, y: number, color: string) =>
    pattern(x, y, [".c.c.", "ccccc", "ccccc", ".ccc.", "..c.."], { c: color });
  const flower = (x: number, y: number, color: string, stem: number) => {
    rect(x + 2, y + 5, 1, stem, LEAF);
    rect(x, y + 7, 2, 1, LIGHT_LEAF);
    rect(x + 3, y + 9, 2, 1, LIGHT_LEAF);
    pattern(x, y, [".ccc.", "ccccc", "ccmcc", "ccccc", ".ccc."], {
      c: color,
      m: color === YELLOW ? BROWN : YELLOW,
    });
  };
  const pane = (x: number, y: number, w: number, h: number) => {
    rect(x, y, w, h, WHITE);
    rect(x + 1, y + 1, w - 2, h - 2, BLUE);
    rect(x + (w >> 1), y, 1, h, WHITE);
    rect(x, y + (h >> 1), w, 1, WHITE);
  };
  return { rect, heart, flower, pane };
}

type Brushes = ReturnType<typeof brushes>;

interface Art {
  cols: number;
  rows: number;
  paint: (b: Brushes) => void;
}

export type ArtName = "cottage" | "singleBed" | "doubleBed" | "bathtub";

export const ART: Record<ArtName, Art> = {
  cottage: {
    cols: 72,
    rows: 52,
    paint: ({ rect, heart, flower }) => {
      // chimney and roof
      rect(48, 0, 6, 14, BROWN);
      rect(47, 0, 8, 2, RED);
      for (let j = 0; j < 20; j++)
        for (let i = -1 - j; i <= 1 + j; i++)
          rect(35 + i * 1.25, 4 + j, 2, 1, j % 4 === 3 || (i + j) % 6 === 0 ? "#c4405a" : RED);
      // walls
      rect(12, 24, 46, 24, WHITE);
      for (let j = 0; j < 24; j += 4) rect(12, 24 + j, 46, 1, "#f3dfd0");
      // door
      rect(31, 32, 9, 16, LEAF);
      rect(32, 31, 7, 1, LEAF);
      rect(37, 40, 1, 1, YELLOW);
      heart(33, 34, WHITE);
      // windows with flower boxes
      for (const x of [16, 45]) {
        rect(x, 29, 9, 9, BLUE);
        rect(x + 4, 29, 1, 9, WHITE);
        rect(x, 33, 9, 1, WHITE);
        rect(x - 1, 38, 11, 2, LEAF);
        for (let i = 0; i < 5; i++) rect(x + i * 2, 37, 1, 1, ROSE);
      }
      // attic light
      rect(32, 13, 7, 7, YELLOW);
      rect(35, 13, 1, 7, WHITE);
      rect(32, 16, 7, 1, WHITE);
      // garden
      rect(2, 48, 66, 1, LEAF);
      rect(4, 49, 62, 1, LIGHT_LEAF);
      flower(3, 33, YELLOW, 10);
      flower(60, 36, ROSE, 7);
    },
  },
  singleBed: {
    cols: 58,
    rows: 32,
    paint: ({ rect, flower, pane }) => {
      pane(34, 0, 13, 11);
      rect(33, 11, 15, 1, BROWN);
      // frame, mattress and pillow
      rect(2, 8, 3, 22, BROWN);
      rect(51, 17, 3, 13, BROWN);
      rect(1, 7, 5, 2, BROWN);
      rect(50, 16, 5, 2, BROWN);
      rect(5, 24, 46, 3, BROWN);
      rect(5, 19, 46, 5, WHITE);
      rect(6, 15, 11, 5, WHITE);
      rect(6, 19, 11, 1, "#e7c6cd");
      // gingham cover
      for (let j = 0; j < 9; j++)
        for (let i = 0; i < 33; i++)
          rect(18 + i, 16 + j, 1, 1, ((i >> 1) + (j >> 1)) % 2 ? ROSE : (j >> 1) % 2 ? WHITE : RED);
      rect(0, 30, 58, 1, LEAF);
      // flower pot on its shelf
      flower(15, 0, YELLOW, 3);
      rect(15, 8, 5, 4, RED);
      rect(12, 12, 11, 1, BROWN);
    },
  },
  doubleBed: {
    cols: 58,
    rows: 32,
    paint: ({ rect, heart }) => {
      // headboard
      rect(8, 4, 42, 20, BROWN);
      rect(12, 2, 34, 2, BROWN);
      rect(18, 0, 22, 2, BROWN);
      rect(12, 6, 34, 1, "#b5745a");
      // pillows and heart quilt
      rect(12, 9, 15, 7, WHITE);
      rect(31, 9, 15, 7, WHITE);
      rect(6, 15, 46, 13, BLUE);
      rect(6, 15, 46, 3, WHITE);
      rect(6, 28, 4, 2, BROWN);
      rect(48, 28, 4, 2, BROWN);
      [11, 19, 27, 35, 43].forEach((x, i) => heart(x, 20, i % 2 ? YELLOW : WHITE));
      rect(0, 30, 58, 1, LEAF);
    },
  },
  bathtub: {
    cols: 58,
    rows: 32,
    paint: ({ rect, flower }) => {
      // tub
      rect(4, 14, 42, 2, WHITE);
      for (let j = 0; j < 11; j++) {
        const inset = j < 6 ? 0 : Math.floor((j - 5) * 1.4);
        rect(6 + inset, 16 + j, 38 - 2 * inset, 1, j === 0 ? "#c4405a" : ROSE);
      }
      // feet and tap
      rect(11, 27, 3, 3, YELLOW);
      rect(36, 27, 3, 3, YELLOW);
      rect(43, 5, 2, 9, YELLOW);
      rect(38, 5, 6, 2, YELLOW);
      rect(38, 7, 2, 2, YELLOW);
      // bubbles: x, y, size
      const bubbles = [[8, 10, 5], [12, 8, 6], [17, 10, 6], [22, 7, 5], [26, 10, 6], [14, 5, 3], [24, 3, 2]];
      for (const [x, y, size] of bubbles) {
        rect(x + 1, y, Math.max(1, size - 2), 1, WHITE);
        rect(x, y + 1, size, size > 4 ? 4 : size - 1, WHITE);
      }
      rect(0, 30, 58, 1, LEAF);
      flower(50, 14, YELLOW, 8);
      rect(50, 25, 6, 5, RED);
    },
  },
};

const TEXT_SIZE = 22;
const LINE_HEIGHT = 22;

export const textRows = (lineCount: number) => LINE_HEIGHT * lineCount + 4;

/** Sews a cols x rows picture across the full width of the canvas. */
function sew(canvas: HTMLCanvasElement, cols: number, rows: number, paint: Paint) {
  const width = canvas.clientWidth;
  if (!width || cols < 1 || rows < 1) return;

  const source = document.createElement("canvas");
  source.width = cols;
  source.height = rows;
  const sourceCtx = source.getContext("2d", { willReadFrequently: true });
  const ctx = canvas.getContext("2d");
  if (!sourceCtx || !ctx) return;
  paint(sourceCtx);
  const { data } = sourceCtx.getImageData(0, 0, cols, rows);

  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const cell = width / cols;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(rows * cell * ratio);
  ctx.scale(ratio, ratio);
  ctx.lineCap = "round";
  ctx.lineWidth = cell * 0.4;

  const near = cell * 0.17;
  const far = cell - near;
  const thread = (color: string, x1: number, y1: number, x2: number, y2: number) => {
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  };
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const i = (row * cols + col) * 4;
      if (data[i + 3] < MIN_ALPHA) continue;
      const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
      const x = col * cell;
      const y = row * cell;
      // the lower thread is a shade darker than the one crossing it
      const under = [r, g, b].map((v) => Math.floor(v * 0.82)).join(",");
      thread(`rgb(${under})`, x + far, y + near, x + near, y + far);
      thread(`rgb(${r},${g},${b})`, x + near, y + near, x + far, y + far);
    }
  }
}

export function sewArt(canvas: HTMLCanvasElement, name: ArtName) {
  const { cols, rows, paint } = ART[name];
  sew(canvas, cols, rows, (ctx) => paint(brushes(ctx)));
}

export function sewText(canvas: HTMLCanvasElement, lines: string[], color: string, cols: number) {
  const rows = textRows(lines.length);
  const { fontFamily, textAlign } = getComputedStyle(canvas);
  const font = `700 ${TEXT_SIZE}px ${fontFamily}`;
  sew(canvas, cols, rows, (ctx) => {
    ctx.font = font;
    ctx.fillStyle = color;
    lines.forEach((line, i) => {
      const x = textAlign === "center" ? Math.round((cols - ctx.measureText(line).width) / 2) : 1;
      ctx.fillText(line, x, 18 + i * LINE_HEIGHT);
    });
    // Flatten the soft edges of the letters to one solid thread colour.
    const image = ctx.getImageData(0, 0, cols, rows);
    const rgb = [1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16));
    for (let i = 0; i < image.data.length; i += 4) {
      image.data.set([...rgb, image.data[i + 3] > MIN_ALPHA ? 255 : 0], i);
    }
    ctx.putImageData(image, 0, 0);
  });
}

/** Sews a wavy running border just inside the edges of the canvas. */
export function sewBorder(canvas: HTMLCanvasElement, color: string) {
  const { clientWidth: width, clientHeight: height } = canvas;
  const cols = Math.floor(width / (width < 760 ? 4.4 : 6.6));
  const rows = Math.floor((height * cols) / width);
  sew(canvas, cols, rows, (ctx) => {
    const { rect } = brushes(ctx);
    for (let x = 3; x < cols - 3; x++) {
      const shift = x % 8 < 4 ? 0 : 1;
      rect(x, 3 + shift, 1, 1, color);
      rect(x, rows - 4 - shift, 1, 1, color);
    }
    for (let y = 3; y < rows - 3; y++) {
      const shift = y % 8 < 4 ? 0 : 1;
      rect(3 + shift, y, 1, 1, color);
      rect(cols - 4 - shift, y, 1, 1, color);
    }
  });
}
