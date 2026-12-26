"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

const packets = Array.from({ length: 14 }, (_, i) => ({
  offset: i / 14,
  speed: 0.025 + ((i * 7) % 9) * 0.002,
  lane: (i % 5) / 5,
}));

const buildings = Array.from({ length: 15 }, (_, i) => ({
  x: i / 15,
  width: 0.035 + ((i * 13) % 7) * 0.004,
  height: 0.25 + ((i * 17) % 10) * 0.035,
  hue: i % 2 === 0 ? "0,255,255" : "168,85,247",
}));

/** A small original canvas scene: glowing code packets travel through a neon skyline. */
export default function CodeTrafficScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const elapsedRef = useRef(0);
  const [paused, setPaused] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  const replay = useCallback(() => {
    elapsedRef.current = 0;
    setPaused(false);
    setReplayKey((key) => key + 1);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const scene = sceneRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !scene || !ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let inView = false;
    let frame = 0;
    let lastFrame = 0;
    let active = false;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = scene.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reducedMotion || paused) draw(elapsedRef.current);
    };

    const draw = (time: number) => {
      if (width <= 0 || height <= 0) return;

      ctx.clearRect(0, 0, width, height);
      const sky = ctx.createLinearGradient(0, 0, 0, height);
      sky.addColorStop(0, "rgba(8, 8, 18, 0.98)");
      sky.addColorStop(0.65, "rgba(10, 8, 24, 0.94)");
      sky.addColorStop(1, "rgba(5, 5, 8, 1)");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);

      const glow = ctx.createRadialGradient(width * 0.5, height * 0.78, 0, width * 0.5, height * 0.78, width * 0.58);
      glow.addColorStop(0, "rgba(0, 255, 255, 0.13)");
      glow.addColorStop(0.48, "rgba(168, 85, 247, 0.07)");
      glow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const ground = height * 0.78;
      const unit = Math.max(1, width / 1000);

      // Abstract skyline made from original geometric silhouettes.
      buildings.forEach((building, index) => {
        const x = building.x * width;
        const w = Math.max(10, building.width * width);
        const h = building.height * height;
        const y = ground - h;
        ctx.fillStyle = index % 3 === 0 ? "rgba(18, 16, 31, 0.96)" : "rgba(12, 12, 22, 0.96)";
        ctx.fillRect(x, y, w, h);
        ctx.strokeStyle = `rgba(${building.hue}, 0.16)`;
        ctx.lineWidth = 1;
        ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);

        const cols = Math.max(1, Math.floor(w / (10 * unit)));
        const rows = Math.floor(h / (15 * unit));
        for (let row = 0; row < rows; row++) {
          for (let col = 0; col < cols; col++) {
            const flicker = 0.12 + 0.18 * (0.5 + 0.5 * Math.sin(time * 1.4 + index * 2.7 + row * 4 + col));
            ctx.fillStyle = index % 2 === 0
              ? `rgba(0, 255, 255, ${flicker})`
              : `rgba(168, 85, 247, ${flicker})`;
            ctx.fillRect(x + (col + 0.5) * (w / cols) - 1.5 * unit, y + 10 * unit + row * 14 * unit, 3 * unit, 4 * unit);
          }
        }
      });

      // A fine glowing horizon line and quiet road grid.
      ctx.strokeStyle = "rgba(0, 255, 255, 0.35)";
      ctx.shadowColor = "rgba(0, 255, 255, 0.7)";
      ctx.shadowBlur = 12 * unit;
      ctx.beginPath();
      ctx.moveTo(0, ground);
      ctx.lineTo(width, ground);
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "rgba(168, 85, 247, 0.08)";
      for (let i = 1; i <= 5; i++) {
        const y = ground + i * (height - ground) / 6;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Bright little packets follow curved routes across the skyline.
      packets.forEach((packet, index) => {
        const progress = (packet.offset + time * packet.speed) % 1;
        const x = progress * (width + 36) - 18;
        const arc = Math.sin(progress * Math.PI * 2 + packet.lane * Math.PI) * height * 0.09;
        const y = ground - height * (0.08 + packet.lane * 0.28) - arc;
        const color = index % 2 === 0 ? "0, 255, 255" : "168, 85, 247";
        const trail = ctx.createLinearGradient(x - 34 * unit, y, x + 3 * unit, y);
        trail.addColorStop(0, `rgba(${color}, 0)`);
        trail.addColorStop(1, `rgba(${color}, 0.68)`);
        ctx.strokeStyle = trail;
        ctx.lineWidth = 1.4 * unit;
        ctx.beginPath();
        ctx.moveTo(x - 34 * unit, y);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.fillStyle = `rgba(${color}, 0.9)`;
        ctx.shadowColor = `rgba(${color}, 0.9)`;
        ctx.shadowBlur = 9 * unit;
        ctx.fillRect(x - 2 * unit, y - 2 * unit, 4 * unit, 4 * unit);
        ctx.shadowBlur = 0;
      });

      // Horizon scan sweep gives the scene a quiet, video-like loop.
      const sweep = (time * 0.09) % 1;
      const sweepX = sweep * width;
      const scan = ctx.createLinearGradient(sweepX - 70 * unit, 0, sweepX + 70 * unit, 0);
      scan.addColorStop(0, "rgba(0, 255, 255, 0)");
      scan.addColorStop(0.5, "rgba(0, 255, 255, 0.035)");
      scan.addColorStop(1, "rgba(0, 255, 255, 0)");
      ctx.fillStyle = scan;
      ctx.fillRect(sweepX - 70 * unit, 0, 140 * unit, ground);
    };

    const tick = (now: number) => {
      if (!active) return;
      if (now - lastFrame >= 1000 / 30) {
        const delta = Math.min((now - (lastFrame || now)) / 1000, 0.05);
        elapsedRef.current += delta;
        lastFrame = now;
        draw(elapsedRef.current);
      }
      frame = requestAnimationFrame(tick);
    };

    const sync = () => {
      const shouldRun = inView && !paused && !reducedMotion && !document.hidden;
      if (shouldRun && !active) {
        active = true;
        lastFrame = 0;
        frame = requestAnimationFrame(tick);
      } else if (!shouldRun && active) {
        active = false;
        cancelAnimationFrame(frame);
      }
      if (!shouldRun) draw(elapsedRef.current);
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    }, { threshold: 0.05 });
    observer.observe(scene);
    const onVisibility = () => sync();
    const onResize = () => {
      resize();
      sync();
    };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", onResize);
    resize();

    return () => {
      active = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
    };
  }, [paused, replayKey]);

  return (
    <section className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.35em] text-neon-cyan/70">
            Interactive motion study
          </p>
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
            Ideas in <span className="neon-text-purple">motion</span>
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? "Play animated scene" : "Pause animated scene"}
            aria-pressed={paused}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 text-xs font-medium text-text-secondary transition-all hover:border-neon-cyan/50 hover:text-neon-cyan"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            {paused ? "Play scene" : "Pause scene"}
          </button>
          <button
            type="button"
            onClick={replay}
            aria-label="Replay animated scene"
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/15 bg-black/40 px-4 text-xs font-medium text-text-secondary transition-all hover:border-neon-purple/50 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Replay
          </button>
        </div>
      </div>
      <div
        ref={sceneRef}
        className="relative isolate h-[210px] overflow-hidden rounded-2xl border border-white/10 bg-[#080812] sm:h-[260px]"
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-4 sm:p-6">
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-white/40">
            Abdul Rehman · Karachi
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-neon-cyan/60">
            &lt; build / deploy / repeat &gt;
          </span>
        </div>
        <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5" />
      </div>
    </section>
  );
}
