import {
  AdditiveBlending,
  AmbientLight,
  BoxGeometry,
  type BufferGeometry,
  CanvasTexture,
  Color,
  CylinderGeometry,
  Group,
  type Material,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  NoToneMapping,
  PCFSoftShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  Scene,
  SpotLight,
  SRGBColorSpace,
  WebGLRenderer,
} from "three";

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

const NEON = 0xff4d97;
// The corridor and the door, in metres
const WIDTH = 2.6;
const HEIGHT = 3.2;
const LENGTH = 14;
const DOOR_W = 1.04;
const DOOR_H = 2.3;
// The room behind it
const ROOM = 7;

/** Light that spills under the closed door, fading out along the floor. */
function glowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 256;
  const pen = canvas.getContext("2d");
  if (pen) {
    const fade = pen.createLinearGradient(0, 0, 0, 256);
    fade.addColorStop(0, "rgba(255,77,151,1)");
    fade.addColorStop(0.25, "rgba(255,77,151,.35)");
    fade.addColorStop(1, "rgba(255,77,151,0)");
    pen.fillStyle = fade;
    pen.fillRect(0, 0, 64, 256);
    // Soften the sides, more so further from the door
    const pixels = pen.getImageData(0, 0, 64, 256);
    for (let y = 0; y < 256; y++) {
      for (let x = 0; x < 64; x++) {
        const side = Math.sin((Math.PI * (x + 0.5)) / 64) ** (0.6 + y / 160);
        pixels.data[(y * 64 + x) * 4 + 3] *= side;
      }
    }
    pen.putImageData(pixels, 0, 0);
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

/** A dark corridor ending in a closed door. Scroll opens it and walks you through into the neon room. */
export function createDoor(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = NoToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  renderer.setClearColor(0x000000, 1);

  const scene = new Scene();
  const camera = new PerspectiveCamera(48, 1, 0.05, 60);

  const add = (geometry: BufferGeometry, material: Material, x: number, y: number, z: number) => {
    const mesh = new Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    scene.add(mesh);
    return mesh;
  };
  const matte = (color: number, roughness: number, metalness = 0) =>
    new MeshStandardMaterial({ color, roughness, metalness });

  // Corridor: floor, ceiling and walls
  const wall = matte(0x5a5a5a, 0.92);
  add(new BoxGeometry(WIDTH + 0.4, 0.1, LENGTH), matte(0x1a1a1a, 0.38, 0.2), 0, -0.05, LENGTH / 2);
  add(new BoxGeometry(WIDTH + 0.4, 0.1, LENGTH), wall, 0, HEIGHT + 0.05, LENGTH / 2);
  for (const side of [-1, 1]) {
    add(
      new BoxGeometry(0.1, HEIGHT, LENGTH),
      wall,
      side * (WIDTH / 2 + 0.05),
      HEIGHT / 2,
      LENGTH / 2,
    );
  }
  // Ribs along the walls give the corridor its rhythm
  const rib = matte(0x0c0c0c, 0.5);
  const upright = new BoxGeometry(0.08, HEIGHT, 0.14);
  const beam = new BoxGeometry(WIDTH, 0.08, 0.14);
  for (let z = 0.9; z < LENGTH; z += 1.15) {
    add(upright, rib, -WIDTH / 2 + 0.04, HEIGHT / 2, z);
    add(upright, rib, WIDTH / 2 - 0.04, HEIGHT / 2, z);
    add(beam, rib, 0, HEIGHT - 0.04, z);
  }

  // End wall around the opening, and the door frame
  const trim = matte(0x111111, 0.35);
  const beside = (WIDTH - DOOR_W) / 2;
  const above = HEIGHT - DOOR_H;
  for (const side of [-1, 1]) {
    const edge = (side * DOOR_W) / 2;
    add(new BoxGeometry(beside, HEIGHT, 0.2), wall, edge + (side * beside) / 2, HEIGHT / 2, -0.1);
    add(
      new BoxGeometry(0.08, DOOR_H + 0.08, 0.26),
      trim,
      edge + side * 0.04,
      DOOR_H / 2 + 0.04,
      -0.07,
    );
  }
  add(new BoxGeometry(DOOR_W, above, 0.2), wall, 0, DOOR_H + above / 2, -0.1);
  add(new BoxGeometry(DOOR_W + 0.16, 0.08, 0.26), trim, 0, DOOR_H + 0.04, -0.07);

  // The door, hinged on the left, opening away from us
  const hinge = new Group();
  hinge.position.set(-DOOR_W / 2 + 0.005, 0, -0.12);
  const pane = add(
    new BoxGeometry(DOOR_W - 0.01, DOOR_H - 0.012, 0.05),
    matte(0x161616, 0.45),
    DOOR_W / 2 - 0.005,
    DOOR_H / 2 + 0.008,
    0,
  );
  const inset = matte(0x0d0d0d, 0.3);
  const upper = add(new BoxGeometry(DOOR_W - 0.28, 0.62, 0.012), inset, DOOR_W / 2, 1.57, 0.03);
  const lower = add(new BoxGeometry(DOOR_W - 0.28, 0.62, 0.012), inset, DOOR_W / 2, 0.6, 0.03);
  upper.receiveShadow = lower.receiveShadow = false;
  const knob = add(
    new CylinderGeometry(0.03, 0.03, 0.16, 24),
    matte(0xdddddd, 0.15, 1),
    DOOR_W - 0.1,
    1.05,
    0.08,
  );
  knob.rotation.x = Math.PI / 2;
  knob.receiveShadow = false;
  hinge.add(pane, upper, lower, knob);
  scene.add(hinge);

  // The neon room behind
  const roomSkin = new MeshStandardMaterial({
    color: 0xffd0e2,
    roughness: 0.9,
    emissive: new Color(NEON),
    emissiveIntensity: 0.55,
  });
  const flat = new PlaneGeometry(ROOM, ROOM);
  const upstanding = new PlaneGeometry(ROOM, HEIGHT + 2);
  add(upstanding, new MeshBasicMaterial({ color: NEON }), 0, HEIGHT / 2, -ROOM);
  add(flat, roomSkin, 0, 0.001, -ROOM / 2).rotation.x = -Math.PI / 2;
  add(flat, roomSkin, 0, HEIGHT + 1, -ROOM / 2).rotation.x = Math.PI / 2;
  add(upstanding, roomSkin, -ROOM / 2, HEIGHT / 2, -ROOM / 2).rotation.y = Math.PI / 2;
  add(upstanding, roomSkin, ROOM / 2, HEIGHT / 2, -ROOM / 2).rotation.y = -Math.PI / 2;

  // Its light pours through the doorway
  const lamp = new SpotLight(NEON, 0, 0, 0.95, 0.35, 1.2);
  lamp.position.set(0.15, 2, -3.2);
  lamp.target.position.set(0.1, 0, 6);
  lamp.castShadow = true;
  lamp.shadow.mapSize.set(2048, 2048);
  lamp.shadow.bias = -0.0006;
  lamp.shadow.normalBias = 0.02;
  lamp.shadow.camera.near = 0.5;
  lamp.shadow.camera.far = 22;
  const roomLight = new PointLight(NEON, 6, 9, 1.4);
  roomLight.position.set(0, 2.2, -3.5);
  // A faint light in the corridor, so the door reads while it is shut
  const fill = new SpotLight(0xdde0ff, 0, 0, 0.55, 0.9, 1.3);
  fill.position.set(0.3, 3.05, 9.5);
  fill.target.position.set(0, 1, 0);
  scene.add(lamp, lamp.target, roomLight, fill, fill.target, new AmbientLight(0xffffff, 0.02));

  // The strip of light under the closed door
  const glow = new Mesh(
    new PlaneGeometry(DOOR_W * 1.9, 1.5),
    new MeshBasicMaterial({
      map: glowTexture(),
      transparent: true,
      blending: AdditiveBlending,
      depthWrite: false,
    }),
  );
  glow.rotation.x = -Math.PI / 2;
  glow.position.set(0, 0.004, 0.75);
  const seam = new Mesh(
    new PlaneGeometry(DOOR_W - 0.02, 0.012),
    new MeshBasicMaterial({ color: NEON, transparent: true }),
  );
  seam.position.set(0, 0.008, -0.085);
  scene.add(glow, seam);

  let sized = "";
  let drawn = "";

  /** Set the canvas size in CSS px. Cheap to call when nothing changed. */
  function size(width: number, height: number, dpr: number) {
    const key = [width, height, dpr].join();
    if (key === sized || !width || !height) return;
    sized = key;
    drawn = "";
    renderer.setPixelRatio(Math.min(dpr, 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.fov = width < 768 ? 68 : 46;
    camera.updateProjectionMatrix();
  }

  /** @param p scroll progress, 0 closed to 1 through the door  @param mx,my pointer, -1 to 1 */
  function draw(p: number, mx: number, my: number) {
    const key = [p, mx, my].map((v) => v.toFixed(4)).join();
    if (key === drawn || !sized) return;
    drawn = key;

    const open = smooth(clamp((p - 0.12) / 0.38));
    const walk = smooth(clamp((p - 0.28) / 0.54));
    hinge.rotation.y = -open * 1.85;
    lamp.intensity = 4 + 60 * open ** 0.6;
    roomLight.intensity = 2 + 10 * open;
    glow.material.opacity = 1 - open * 0.85;
    seam.material.opacity = 1 - clamp(open * 4);
    fill.intensity = 4.5 * (1 - walk);

    const z = 8.6 - walk * 11.2;
    camera.position.set(
      mx * 0.12 + Math.sin(walk * Math.PI) * 0.08,
      1.55 - walk * 0.2 + my * 0.06,
      z,
    );
    camera.lookAt(0.04 * mx, 1.3, z - 6);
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
