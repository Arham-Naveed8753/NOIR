import {
  AmbientLight,
  CanvasTexture,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  LinearFilter,
  LinearMipmapLinearFilter,
  MathUtils,
  Mesh,
  MeshStandardMaterial,
  NoToneMapping,
  Path,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  Shape,
  SpotLight,
  SRGBColorSpace,
  WebGLRenderer,
} from "three";
import glyphData from "./glyphs.json";

/** One letter: its width, and its slats from bottom to top with their outlines and holes. */
interface Glyph {
  w: number;
  s: { y: number; p: { o: number[][]; h: number[][][] }[] }[];
}
const glyphs: Glyph[] = glyphData;

/** The free band, in px from the top, where the word should sit, and its side margin. */
export interface HeroFrame {
  top: number;
  bottom: number;
  margin: number;
}

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const smoother = (t: number) => t * t * t * (t * (6 * t - 15) + 10);

const GAP = 0.2; // between letters
const DEPTH = 0.5;
const BEVEL = 0.008;
const TURN = 0.46; // share of the scroll one slat takes to turn

const trace = <T extends Path>(path: T, points: number[][]) => {
  points.forEach(([x, y], i) => (i ? path.lineTo(x, y) : path.moveTo(x, y)));
  return path;
};

/** The word NOIR, each letter cut into slats, lit through a blind. */
export function createHero(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = NoToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.setClearColor(0x000000, 1);

  const scene = new Scene();
  const camera = new PerspectiveCamera(28, 1, 0.1, 60);
  const wall = new Mesh(
    new PlaneGeometry(60, 34),
    new MeshStandardMaterial({ color: 0x7d7d7d, roughness: 1 }),
  );
  wall.position.z = -1.55;
  wall.receiveShadow = true;
  scene.add(wall);

  const material = new MeshStandardMaterial({ color: 0xf4f4f4, roughness: 0.62, metalness: 0 });
  const letters = glyphs.map((glyph) => {
    const group = new Group();
    const slats = glyph.s.map((slat) => {
      const shapes = slat.p.map(({ o, h }) => {
        const shape = trace(new Shape(), o);
        shape.holes.push(...h.map((hole) => trace(new Path(), hole)));
        return shape;
      });
      const geometry = new ExtrudeGeometry(shapes, {
        depth: DEPTH,
        bevelEnabled: true,
        bevelSize: BEVEL,
        bevelOffset: -BEVEL,
        bevelThickness: BEVEL,
        bevelSegments: 1,
        curveSegments: 1,
      });
      geometry.translate(0, 0, -DEPTH / 2);
      const mesh = new Mesh(geometry, material);
      mesh.castShadow = mesh.receiveShadow = true;
      mesh.position.y = slat.y;
      group.add(mesh);
      return { mesh, y: slat.y };
    });
    scene.add(group);
    return { group, slats, width: glyph.w };
  });

  // The blind itself: a striped picture projected by the lamp, redrawn as its slats open
  const stripes = document.createElement("canvas");
  stripes.width = 8;
  stripes.height = 2048;
  const pen = stripes.getContext("2d");
  const pattern = new CanvasTexture(stripes);
  pattern.colorSpace = SRGBColorSpace;
  pattern.minFilter = LinearMipmapLinearFilter;
  pattern.magFilter = LinearFilter;
  pattern.anisotropy = 8;
  let lastBlind = "";
  const drawBlind = (open: number, shift: number, count: number) => {
    const key = `${open.toFixed(3)},${shift.toFixed(3)},${count}`;
    if (key === lastBlind || !pen) return;
    lastBlind = key;
    pen.fillStyle = "#000";
    pen.fillRect(0, 0, 8, 2048);
    pen.fillStyle = "#fff";
    const pitch = 2048 / count;
    for (let i = -1; i <= count; i++) {
      const y = (i + (shift % 1)) * pitch;
      pen.fillRect(0, y + (pitch * (1 - open)) / 2, 8, pitch * open);
    }
    pattern.needsUpdate = true;
  };

  const lamp = new SpotLight(0xff4d97, 9, 0, 0.42, 0, 0);
  lamp.map = pattern;
  lamp.castShadow = true;
  lamp.shadow.bias = -0.0004;
  lamp.shadow.normalBias = 0.012;
  lamp.shadow.camera.near = 4;
  lamp.shadow.camera.far = 24;
  lamp.shadow.radius = 1;
  const rim = new DirectionalLight(0xffffff, 1.5);
  rim.position.set(7, 1.2, -0.25);
  const topRim = new DirectionalLight(0xffffff, 0.7);
  topRim.position.set(-3, 6, 0.06);
  scene.add(lamp, lamp.target, rim, topRim, new AmbientLight(0xffffff, 0.012));

  let sized = "";
  let drawn = "";
  let tall = false;
  let distance = 10;
  let lift = 0; // moves the picture up so the word is centred in the free band

  /** Set the canvas size in CSS px. Cheap to call when nothing changed. */
  function size(width: number, height: number, dpr: number, frame: HeroFrame) {
    const key = [width, height, dpr, frame.top, frame.bottom, frame.margin].join();
    if (key === sized || !width || !height) return;
    sized = key;
    drawn = "";
    tall = width < 768;
    renderer.setPixelRatio(Math.min(dpr, tall ? 2.5 : 2));
    renderer.setSize(width, height, false);

    const shadowSize = tall ? 2048 : 4096;
    if (lamp.shadow.mapSize.x !== shadowSize) {
      lamp.shadow.mapSize.set(shadowSize, shadowSize);
      lamp.shadow.map?.dispose();
      lamp.shadow.map = null;
    }

    /** Set letters side by side around the middle; returns the row's width. */
    const setRow = (row: typeof letters, y: number) => {
      const total = row.reduce((sum, l) => sum + l.width, GAP * (row.length - 1));
      let x = -total / 2;
      for (const letter of row) {
        letter.group.position.set(x + letter.width / 2, y, 0);
        x += letter.width + GAP;
      }
      return total;
    };
    const fit = tall
      ? Math.max(setRow(letters.slice(0, 2), 0.8), setRow(letters.slice(2), -0.8)) + 0.1
      : setRow(letters, 0) + 0.12;

    camera.aspect = width / height;
    const half = Math.tan(MathUtils.degToRad(camera.fov / 2));
    const band = ((frame.bottom - frame.top) / height) * 0.8;
    const room = Math.max(0.2, Math.min(band, tall ? 0.56 : 0.5));
    // Never let the word crowd the edges, so the wall and the beam stay in view
    const usable = Math.min(1 - (2 * frame.margin) / width, tall ? 1 : 0.8);
    distance =
      Math.max(fit / (2 * half * camera.aspect * usable), (tall ? 3.2 : 1.55) / room / (2 * half)) +
      0.25;
    lift = (height / 2 - (frame.top + frame.bottom) / 2) / (height / 2);
  }

  /** @param p scroll progress  @param intro entrance progress  @param mx,my pointer, -1 to 1 */
  function draw(p: number, intro: number, mx: number, my: number) {
    const key = [p, intro, mx, my].map((v) => v.toFixed(4)).join();
    if (key === drawn || !sized) return;
    drawn = key;

    letters.forEach(({ slats }, a) => {
      const last = slats.length - 1;
      slats.forEach(({ mesh, y }, b) => {
        // Slats turn left to right, top to bottom
        const across = tall ? (a % 2) * 0.3 + (a >> 1) * 0.2 : (a / 3) * 0.45;
        const order = across + (1 - b / last) * 0.55;
        const turned = smoother(clamp((p * 1.06 - 0.03 - order * (1 - TURN)) / TURN));
        mesh.position.y = y * (1 + 0.1 * Math.sin(Math.PI * clamp(p)));
        mesh.rotation.y =
          turned * Math.PI * 2 + (1 - intro) * (b % 2 ? 0.5 : -0.5) + mx * 0.1 * (b / last - 0.5);
      });
    });

    // The lamp sweeps from left to right. Wide screens get a narrower, softer beam, so a pool of light
    // travels across the wall and not just stripes
    const sweep = smoother(clamp(p));
    lamp.position.set(-6.4 + sweep * 12.4 + mx * 0.7, 3.6 - sweep * 1.2 - my * 0.5, 11);
    lamp.target.position.set(0.2 - sweep * 0.4, 0, -0.6);
    lamp.angle = tall ? 0.36 : 0.3;
    lamp.penumbra = tall ? 0 : 0.55;
    lamp.intensity = (1.6 + 1.4 * intro) * (1 + 0.1 * sweep) * (tall ? 1 : 1.35);
    drawBlind(0.06 + 0.44 * intro + 0.26 * sweep, 0.2 + p * 1.6, tall ? 15 : 12);

    const d = distance * (1 + 0.1 * Math.sin(Math.PI * p));
    const orbit = -0.08 + 0.16 * p;
    camera.position.set(Math.sin(orbit + mx * 0.035) * d, 0.25 + my * 0.12, Math.cos(orbit) * d);
    camera.lookAt(0, 0.06, 0);
    camera.updateProjectionMatrix();
    camera.projectionMatrix.elements[9] -= lift;
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    renderer.render(scene, camera);
  }

  return {
    size,
    draw,
    /** Prepare the shaders in the background, so the first drawing doesn't block the page. */
    compile: () => renderer.compileAsync(scene, camera),
    /** Draw again even if nothing changed, e.g. after the browser restores the context. */
    reset: () => (drawn = ""),
    dispose() {
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
