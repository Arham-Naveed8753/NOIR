import { gsap } from "@/lib/gsap";

interface Scene3d {
  compile(): Promise<unknown>;
  reset(): void;
  dispose(): void;
}

interface MountOptions<T extends Scene3d> {
  /** The empty element the canvas goes into. */
  holder: HTMLElement;
  /** Download and build the scene. Called only when the holder is near the screen. */
  load: () => Promise<(canvas: HTMLCanvasElement) => T>;
  /** Size and draw the scene. Runs at most once a frame. */
  paint: (scene: T) => void;
  /** The first picture is drawn and starts to fade in over the still. */
  onReady?: () => void;
  /** No WebGL, or too slow: the still stays. */
  onFail?: () => void;
}

const SOFTWARE = /swiftshader|llvmpipe|softpipe|software|basic render/i;

/** Whether this device can draw the scenes on its graphics chip. Software rendering would crawl, so it counts as no. */
function canDraw() {
  const gl = document
    .createElement("canvas")
    .getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  if (!gl) return false;
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return !SOFTWARE.test(renderer);
}

/** A frame slower than this, in ms, would make scrolling worse than the still. */
const TOO_SLOW = 100;

/** Run a drawing and wait for the graphics chip to finish it. Returns the time taken in ms. */
function timed(canvas: HTMLCanvasElement, draw: () => void) {
  const start = performance.now();
  draw();
  const gl = canvas.getContext("webgl2");
  // Reading a pixel back is what makes the browser wait
  gl?.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
  return performance.now() - start;
}

/** Let the page respond to input between heavy steps. */
const breathe = () => new Promise((resolve) => setTimeout(resolve));

const whenIdle = (run: () => void) => {
  if (!("requestIdleCallback" in window)) {
    const id = setTimeout(run, 200);
    return () => clearTimeout(id);
  }
  const id = requestIdleCallback(run, { timeout: 1500 });
  return () => cancelIdleCallback(id);
};

/**
 * Put a 3D scene over its still. It draws only when something changed and it is on screen.
 * Call `update` after changing anything `paint` reads.
 */
export function mountScene<T extends Scene3d>(options: MountOptions<T>) {
  const { holder, load, paint, onReady, onFail } = options;
  let scene: T | null = null;
  let ended = false;
  let dirty = true;
  let cancelIdle = () => {};
  // A fresh canvas each time: one that has lost its context can't be used again
  const canvas = document.createElement("canvas");

  const update = () => {
    dirty = true;
  };
  const frame = () => {
    if (!dirty || !scene) return;
    const { top, bottom } = holder.getBoundingClientRect();
    if (bottom <= 0 || top >= window.innerHeight) return;
    dirty = false;
    paint(scene);
  };

  const start = async () => {
    if (ended) return;
    let built: T | null = null;
    try {
      if (!canDraw()) throw new Error("No hardware WebGL");
      const create = await load();
      if (ended) return;
      holder.append(canvas);
      const made = create(canvas);
      built = made;
      await breathe();
      const draw = () => {
        made.reset();
        paint(made);
      };
      await made.compile();
      if (ended) {
        made.dispose();
        return;
      }
      // Some devices hide that they render in software, so measure. The first drawing also uploads everything,
      // so it doesn't count, and two more rule out a hiccup
      const times: number[] = [];
      for (let i = 0; i < 3; i++) {
        times.push(timed(canvas, draw));
        await breathe();
        if (ended) {
          made.dispose();
          return;
        }
      }
      if (Math.min(times[1], times[2]) > TOO_SLOW) throw new Error("Too slow");
      scene = made;
      gsap.to(holder, { opacity: 1, duration: 0.5, ease: "none" });
      onReady?.();
    } catch {
      built?.dispose();
      scene = null;
      canvas.remove();
      if (!ended) onFail?.();
    }
  };

  const onLost = () => scene && gsap.set(holder, { opacity: 0 });
  const onRestored = () => {
    if (ended) return;
    scene?.reset();
    update();
    gsap.set(holder, { opacity: 1 });
  };
  canvas.addEventListener("webglcontextlost", onLost);
  canvas.addEventListener("webglcontextrestored", onRestored);

  const near = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      cancelIdle = whenIdle(start);
    },
    { rootMargin: "150% 0px" },
  );
  near.observe(holder);
  const resized = new ResizeObserver(update);
  resized.observe(holder);
  gsap.ticker.add(frame);

  return {
    update,
    destroy() {
      ended = true;
      near.disconnect();
      resized.disconnect();
      cancelIdle();
      gsap.ticker.remove(frame);
      gsap.killTweensOf(holder);
      gsap.set(holder, { clearProps: "opacity" });
      scene?.dispose();
      canvas.remove();
    },
  };
}
