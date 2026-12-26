"use client";

import { useEffect, useRef } from "react";
import { ART, sewArt, sewBorder, sewText, textRows, type ArtName } from "@/lib/stitch";

/** Runs `draw` once the canvas is on the page, when fonts arrive, and whenever it changes size. */
function useSewing(draw: (canvas: HTMLCanvasElement) => void) {
  const ref = useRef<HTMLCanvasElement>(null);
  const latest = useRef(draw);

  useEffect(() => {
    latest.current = draw;
  });

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let active = true;
    const redraw = () => {
      if (active) latest.current(canvas);
    };
    const observer = new ResizeObserver(redraw);
    observer.observe(canvas);
    document.fonts
      .load(`700 22px ${getComputedStyle(canvas).fontFamily}`)
      .then(redraw, redraw);
    return () => {
      active = false;
      observer.disconnect();
    };
  }, []);

  return ref;
}

export function StitchedArt({ name, label, className }: { name: ArtName; label?: string; className?: string }) {
  const ref = useSewing((canvas) => sewArt(canvas, name));
  const { cols, rows } = ART[name];
  return (
    <canvas
      ref={ref}
      className={className}
      style={{ aspectRatio: `${cols} / ${rows}` }}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}

interface StitchedTextProps {
  lines: string[];
  color: string;
  /** Width of the cloth in stitches. The longest line has to fit. */
  cols: number;
  className?: string;
}

/** Decorative lettering. Pair it with a visually hidden heading. */
export function StitchedText({ lines, color, cols, className }: StitchedTextProps) {
  const ref = useSewing((canvas) => sewText(canvas, lines, color, cols));
  return (
    <canvas
      ref={ref}
      className={className}
      style={{ aspectRatio: `${cols} / ${textRows(lines.length)}` }}
      aria-hidden
    />
  );
}

export function StitchedBorder({ color, className }: { color: string; className?: string }) {
  const ref = useSewing((canvas) => sewBorder(canvas, color));
  return <canvas ref={ref} className={className} aria-hidden />;
}
