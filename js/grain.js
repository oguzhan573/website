/* @bur4q · OpenShaders · https://openshaders.com/@bur4q · grain
   Supplied WebGPU shader with WebGL 2 fallback and SMSMED playback controls. */
(() => {
  const FIELD_SHADER = `struct Uniforms {
  resolution: vec2f,
  time: f32,
  lightMode: f32,
  darkBackground: vec3f,
  pixelRatio: f32,
  lightBackground: vec3f,
}
@group(0) @binding(0) var<uniform> u: Uniforms;

const HUE: f32 = 0.688;
const HUE_SPREAD: f32 = -0.141;
const HUE_TRAVEL: f32 = 2.4791739;
const CHROMA: f32 = 0.084;
const LIGHTNESS: f32 = 0.502264261;
const COLOUR_CYCLE: f32 = 0.118569732;
const THETA: f32 = 2.12304282;
const SHEAR: f32 = 0.956251204;
const SHRINK: f32 = 0.95926249;
const LAYERS: f32 = 86.0;
const WARP_FREQ_X: f32 = 0.300255269;
const WARP_FREQ_Y: f32 = 2.98291755;
const WARP_AMP_X: f32 = 0.100914463;
const WARP_AMP_Y: f32 = 0.0200970769;
const ASPECT_X: f32 = 1.61327815;
const ASPECT_Y: f32 = 0.164682999;
const OFFSET_X: f32 = 0.396054864;
const OFFSET_Y: f32 = 0.0200118944;
const TILT: f32 = 0.391971767;
const ZOOM: f32 = 1.01516461;
const CENTRE_X: f32 = -0.0204291027;
const CENTRE_Y: f32 = 0.670913935;
const GLOW_SIZE: f32 = 0.00253835274;
const FALLOFF: f32 = 0.426444083;
const VIGNETTE: f32 = 0.106876127;
const FLOW_SPEED: f32 = 0.408735693;
const FLOW_DIRECTION: f32 = -1.0;
const BREATH_RATE: f32 = 0.565643609;
const BREATH_AMOUNT: f32 = 0.110641032;
const PHASE: f32 = 11.5902824;
const ECHO: f32 = 0.0;
const ECHO_SHIFT: f32 = -0.17403619;
const SOFTNESS: f32 = 0.00179183797;
const LIGHT_SWING: f32 = 0.144682229;

@vertex fn vertexMain(@builtin(vertex_index) index: u32) -> @builtin(position) vec4f {
  let position = vec2f(f32((index << 1u) & 2u), f32(index & 2u));
  return vec4f(position * 2.0 - 1.0, 0.0, 1.0);
}

const TAU: f32 = 6.28318530718;

fn oklchToLinear(L: f32, C: f32, h: f32) -> vec3f {
  let a = C * cos(h);
  let b = C * sin(h);
  let l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  let m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  let s_ = L - 0.0894841775 * a - 1.2914855480 * b;
  var lms = vec3f(l_, m_, s_);
  lms = lms * lms * lms;
  return mat3x3f(4.0767416621, -1.2684380046, -0.0041960863,
                 -3.3077115913, 2.6097574011, -0.7034186147,
                 0.2309699292, -0.3413193965, 1.7076147010) * lms;
}

fn fmod(x: f32, y: f32) -> f32 { return x - y * floor(x / y); }

fn blueNoise(p: vec2f, frame: f32) -> f32 {
  let q = p + 5.588238 * fmod(frame, 64.0);
  return fract(52.9829189 * fract(0.06711056 * q.x + 0.00583715 * q.y));
}

@fragment fn fragmentMain(@builtin(position) position: vec4f) -> @location(0) vec4f {
  let R = u.resolution;
  let frag = vec2f(position.x, R.y - position.y);
  let pos = (frag - 0.5 * R) / R.y;
  let t = u.time * FLOW_SPEED * FLOW_DIRECTION + PHASE;
  let breath = (-sin(u.time * BREATH_RATE * 1.5) + sin(u.time * BREATH_RATE + 1.0)) * 0.25 + 0.5;

  var p = (pos - vec2f(CENTRE_X, CENTRE_Y)) * (ZOOM - breath * BREATH_AMOUNT);
  let ct = cos(TILT);
  let st = sin(TILT);
  p = mat2x2f(ct, st, -st, ct) * p;

  let fold = mat2x2f(cos(THETA), sin(THETA), -SHEAR, cos(THETA));

  let hue0 = HUE * TAU;
  let hue1 = hue0 + HUE_SPREAD * TAU;
  var color = vec3f(0.0);

  for (var i: f32 = 1.0; i <= 96.0; i += 1.0) {
    if (i > LAYERS) { break; }
    p.x += -sin(p.y * WARP_FREQ_X + t + i * 0.007) * WARP_AMP_X;
    p.y += -sin(p.x * WARP_FREQ_Y - t + i * 0.02) * WARP_AMP_Y;
    p = fold * p * SHRINK;

    let q = p - vec2f(OFFSET_X + breath * 0.1, OFFSET_Y);
    let s = vec2f(q.x * ASPECT_X, q.y * ASPECT_Y);
    var glow = GLOW_SIZE / (dot(s, s) + SOFTNESS);
    if (ECHO > 0.0) {
      let e = vec2f((q.x - ECHO_SHIFT) * ASPECT_X, s.y);
      glow += ECHO * GLOW_SIZE / (dot(e, e) + SOFTNESS);
    }
    glow *= 0.25 + breath * 0.4;

    let r = length(p);
    let k = sin(i * COLOUR_CYCLE + t * 1.2 + r * HUE_TRAVEL) * 0.5 + 0.5;
    let tint = clamp(oklchToLinear(LIGHTNESS + LIGHT_SWING * k, CHROMA * (0.75 + 0.35 * k), mix(hue0, hue1, k)), vec3f(0.0), vec3f(1.0));
    color += glow * tint * exp2(-r * FALLOFF);
  }

  let x = max(color, vec3f(0.0));
  color = (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14);
  color = pow(clamp(color, vec3f(0.0), vec3f(1.0)), vec3f(0.85, 0.92, 0.98));

  let edge = smoothstep(0.5, 1.6, length(pos));
  color *= 1.0 - edge * VIGNETTE;

  let dark = u.darkBackground + color * (1.0 - u.darkBackground);
  let strength = max(color.r, max(color.g, color.b));
  let light = u.lightBackground * (1.0 - strength) + color * 0.96;
  color = mix(dark, light, vec3f(u.lightMode));

  color += (blueNoise(frag, floor(u.time * 24.0)) - 0.5) / 255.0;
  return vec4f(clamp(color, vec3f(0.0), vec3f(1.0)), 1.0);
}
`;
  const RARITY_SHADER = `struct Uniforms {
  resolution: vec2f,
  time: f32,
  lightMode: f32,
  darkBackground: vec3f,
  pixelRatio: f32,
  lightBackground: vec3f,
}
@group(0) @binding(0) var<uniform> u: Uniforms;
@group(0) @binding(1) var sceneSampler: sampler;
@group(0) @binding(2) var tScene: texture_2d<f32>;

const STRENGTH: f32 = 0.43;
const SCALE: f32 = 0.836619079;
const SEED: f32 = 0.122964486;

@vertex fn vertexMain(@builtin(vertex_index) index: u32) -> @builtin(position) vec4f {
  let position = vec2f(f32((index << 1u) & 2u), f32(index & 2u));
  return vec4f(position * 2.0 - 1.0, 0.0, 1.0);
}

const TAU: f32 = 6.28318530718;
const LUMA = vec3f(0.2126, 0.7152, 0.0722);

fn toInk(c: vec3f) -> vec3f { return mix(c - u.darkBackground, u.lightBackground - c, vec3f(u.lightMode)); }
fn fromInk(ink: vec3f) -> vec3f { return mix(u.darkBackground + ink, u.lightBackground - ink, vec3f(u.lightMode)); }
fn sceneInk(uv: vec2f) -> vec3f {
  let c = clamp(uv, vec2f(0.0), vec2f(1.0));
  return toInk(textureSample(tScene, sceneSampler, vec2f(c.x, 1.0 - c.y)).rgb);
}

fn fmod(x: f32, y: f32) -> f32 { return x - y * floor(x / y); }
fn fmod2(x: vec2f, y: f32) -> vec2f { return x - y * floor(x / y); }

fn blueNoise(p: vec2f, frame: f32) -> f32 {
  let q = p + 5.588238 * fmod(frame, 64.0);
  return fract(52.9829189 * fract(0.06711056 * q.x + 0.00583715 * q.y));
}

fn pcg3d(p: vec3u) -> vec3u {
  var v = p * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> vec3u(16u);
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return v;
}
fn hash3(p: vec3f) -> vec3f { return vec3f(pcg3d(vec3u(vec3i(floor(p)) + 0x4000))) / 4294967295.0; }

fn grain(frag: vec2f) -> vec3f {
  let ink = sceneInk(frag / u.resolution);
  let size = max(1.0, u.pixelRatio * 1.6 * SCALE);
  let n = hash3(vec3f(floor(frag / size), floor(u.time * 24.0))).xy;
  let g = n.x + n.y - 1.0;
  let shade = clamp(dot(ink, LUMA), 0.0, 1.0);
  let response = 4.0 * shade * (1.0 - shade);
  return ink + g * (0.035 + 0.1 * response) * STRENGTH;
}

@fragment fn fragmentMain(@builtin(position) position: vec4f) -> @location(0) vec4f {
  let frag = vec2f(position.x, u.resolution.y - position.y);
  let ink = grain(frag);
  var color = fromInk(clamp(ink, vec3f(0.0), vec3f(1.0)));
  color += (blueNoise(frag, floor(u.time * 24.0)) - 0.5) / 255.0;
  return vec4f(clamp(color, vec3f(0.0), vec3f(1.0)), 1.0);
}
`;
  const MAX_PIXELS = 9e5;
  const THEME_EASE = 7;
  function parseHex(hex) {
    const match = /^#([0-9a-f]{6})$/i.exec(hex.trim());
    if (!match) throw new Error(`Background colours must be #rrggbb, got "${hex}".`);
    return [0, 2, 4].map((i) => parseInt(match[1].slice(i, i + 2), 16) / 255);
  }
  function animate(options, draw, canvas, release, maxDimension = Infinity) {
    const autoplay = options.autoplay !== false;
    const stillness = window.matchMedia("(prefers-reduced-motion: reduce)");
    let resolution = window.matchMedia(`(resolution: ${window.devicePixelRatio || 1}dppx)`);
    let deviceRatio = window.devicePixelRatio || 1;
    let width = canvas.clientWidth, height = canvas.clientHeight;
    let visible = true;
    let disposed = false;
    let targetTheme = options.theme === "light" ? 1 : 0;
    let theme = targetTheme;
    let frame = 0;
    let elapsed = 0;
    let lastTime = 0;
    let previous = null;
    function canDraw() {
      return !disposed && !document.hidden && visible && width > 0 && height > 0;
    }
    function fitCanvas() {
      const scale = Math.min(deviceRatio, 2, Math.sqrt(MAX_PIXELS / (width * height)), maxDimension / width, maxDimension / height);
      const w = Math.max(1, Math.floor(width * scale)), h = Math.max(1, Math.floor(height * scale));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      return w / width;
    }
    function render(time) {
      if (disposed) return;
      lastTime = time;
      if (!canDraw()) return;
      try {
        draw(time, theme, fitCanvas());
      } catch (error) {
        destroy();
        const failure = error instanceof Error ? error : new Error(String(error));
        if (options.onError) options.onError(failure);
        else console.error(failure);
      }
    }
    function schedule() {
      if (!frame && canDraw()) frame = requestAnimationFrame(tick);
    }
    function refresh() {
      if (!canDraw()) {
        cancelAnimationFrame(frame);
        frame = 0;
        previous = null;
      } else schedule();
    }
    function tick(now) {
      frame = 0;
      if (!canDraw()) {
        previous = null;
        return;
      }
      const delta = previous === null ? 0 : Math.min((now - previous) / 1e3, 0.1);
      previous = now;
      if (autoplay) {
        if (!stillness.matches) elapsed += delta;
        theme += (targetTheme - theme) * (1 - Math.exp(-delta * THEME_EASE));
        if (Math.abs(targetTheme - theme) < 2e-3) theme = targetTheme;
      }
      render(autoplay ? elapsed : lastTime);
      if (autoplay && (!stillness.matches || theme !== targetTheme)) schedule();
      else previous = null;
    }
    function pixelRatioChanged() {
      if (disposed) return;
      const next = window.devicePixelRatio || 1;
      if (deviceRatio === next) return;
      deviceRatio = next;
      resolution.removeEventListener("change", pixelRatioChanged);
      resolution = window.matchMedia(`(resolution: ${next}dppx)`);
      resolution.addEventListener("change", pixelRatioChanged);
      refresh();
    }
    const observer = new ResizeObserver(([entry]) => {
      if (disposed || !entry) return;
      const next = entry.contentRect;
      if (width === next.width && height === next.height) return;
      width = next.width;
      height = next.height;
      refresh();
    });
    const intersection = new IntersectionObserver(([entry]) => {
      if (disposed || !entry || visible === entry.isIntersecting) return;
      visible = entry.isIntersecting;
      refresh();
    });
    function destroy() {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(frame);
      frame = 0;
      observer.disconnect();
      intersection.disconnect();
      resolution.removeEventListener("change", pixelRatioChanged);
      stillness.removeEventListener("change", refresh);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("resize", pixelRatioChanged);
      options.signal?.removeEventListener("abort", destroy);
      release();
    }
    observer.observe(canvas);
    intersection.observe(canvas);
    resolution.addEventListener("change", pixelRatioChanged);
    stillness.addEventListener("change", refresh);
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("resize", pixelRatioChanged);
    options.signal?.addEventListener("abort", destroy, { once: true });
    if (options.signal?.aborted) destroy();
    else schedule();
    return {
      setTheme(next) {
        if (disposed) return;
        targetTheme = next === "light" ? 1 : 0;
        if (autoplay) refresh();
        else {
          theme = targetTheme;
          render(lastTime);
        }
      },
      render,
      destroy
    };
  }
  const UNIFORM_FLOATS = 12;
  async function createShader(canvas, options = {}) {
    const dark = parseHex(options.background?.dark ?? "#090909");
    const light = parseHex(options.background?.light ?? "#ffffff");
    options.signal?.throwIfAborted();
    if (!navigator.gpu) throw new Error("WebGPU is not available in this browser.");
    const adapter = await navigator.gpu.requestAdapter();
    options.signal?.throwIfAborted();
    if (!adapter) throw new Error("No WebGPU adapter is available.");
    const device = await adapter.requestDevice();
    let context = null;
    let configured = false;
    let released = false;
    let failure = null;
    let handle = null;
    function release() {
      if (released) return;
      released = true;
      options.signal?.removeEventListener("abort", abort);
      device.removeEventListener("uncapturederror", gpuError);
      if (configured) context?.unconfigure();
      device.destroy();
    }
    function abort() {
      if (handle) handle.destroy();
      else release();
    }
    function fail(error) {
      if (released) return;
      failure = error;
      if (handle) {
        handle.destroy();
        if (options.onError) options.onError(error);
        else console.error(error);
      } else release();
    }
    function gpuError(event) {
      event.preventDefault();
      fail(new Error(event.error.message));
    }
    function checkActive() {
      options.signal?.throwIfAborted();
      if (failure) throw failure;
    }
    options.signal?.addEventListener("abort", abort, { once: true });
    device.addEventListener("uncapturederror", gpuError);
    void device.lost.then((info) => {
      if (!released) fail(new Error(`WebGPU device lost: ${info.message || info.reason}.`));
    });
    try {
      let sceneFor2 = function(width, height) {
        if (scene && sceneView && scene.width === width && scene.height === height) return { view: sceneView, postBindGroups };
        scene?.destroy();
        scene = device.createTexture({ size: [width, height], format: "rgba8unorm", usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING });
        const view = scene.createView();
        sceneView = view;
        postBindGroups = [postPipeline, postBlendPipeline].map((pipeline) => device.createBindGroup({
          layout: pipeline.getBindGroupLayout(0),
          entries: [
            { binding: 0, resource: { buffer: uniforms } },
            { binding: 1, resource: sceneSampler },
            { binding: 2, resource: view }
          ]
        }));
        return { view, postBindGroups };
      };
      var sceneFor = sceneFor2;
      checkActive();
      const format = navigator.gpu.getPreferredCanvasFormat();
      const uniforms = device.createBuffer({ size: UNIFORM_FLOATS * 4, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
      const uniformData = new Float32Array(UNIFORM_FLOATS);
      const fieldModule = device.createShaderModule({ code: FIELD_SHADER });
      const postModule = device.createShaderModule({ code: RARITY_SHADER });
      const [fieldPipeline, postPipeline, postBlendPipeline] = await Promise.all([
        device.createRenderPipelineAsync({
          layout: "auto",
          vertex: { module: fieldModule, entryPoint: "vertexMain" },
          fragment: { module: fieldModule, entryPoint: "fragmentMain", targets: [{ format: "rgba8unorm" }] },
          primitive: { topology: "triangle-list" }
        }),
        device.createRenderPipelineAsync({
          layout: "auto",
          vertex: { module: postModule, entryPoint: "vertexMain" },
          fragment: { module: postModule, entryPoint: "fragmentMain", targets: [{ format }] },
          primitive: { topology: "triangle-list" }
        }),
        device.createRenderPipelineAsync({
          layout: "auto",
          vertex: { module: postModule, entryPoint: "vertexMain" },
          fragment: { module: postModule, entryPoint: "fragmentMain", targets: [{ format, blend: { color: { srcFactor: "constant", dstFactor: "one-minus-constant" }, alpha: { srcFactor: "one", dstFactor: "zero" } } }] },
          primitive: { topology: "triangle-list" }
        })
      ]);
      checkActive();
      const fieldBindGroup = device.createBindGroup({
        layout: fieldPipeline.getBindGroupLayout(0),
        entries: [{ binding: 0, resource: { buffer: uniforms } }]
      });
      const sceneSampler = device.createSampler({ magFilter: "linear", minFilter: "linear", addressModeU: "clamp-to-edge", addressModeV: "clamp-to-edge" });
      let scene = null;
      let sceneView = null;
      let postBindGroups = [];
      const canvasContext = canvas.getContext("webgpu");
      if (!canvasContext) throw new Error("A WebGPU canvas context could not be created.");
      context = canvasContext;
      context.configure({ device, format, alphaMode: "opaque" });
      configured = true;
      handle = animate(options, (time, theme, pixelRatio) => {
        const { width, height } = canvas;
        const output = canvasContext.getCurrentTexture().createView();
        const target = sceneFor2(width, height);
        const drawThemed = (mode, blend) => {
          uniformData.set([width, height, time, mode, dark[0], dark[1], dark[2], pixelRatio, light[0], light[1], light[2], 0]);
          device.queue.writeBuffer(uniforms, 0, uniformData);
          const encoder = device.createCommandEncoder();
          const fieldPass = encoder.beginRenderPass({ colorAttachments: [{ view: target.view, loadOp: "clear", storeOp: "store" }] });
          fieldPass.setPipeline(fieldPipeline);
          fieldPass.setBindGroup(0, fieldBindGroup);
          fieldPass.draw(3);
          fieldPass.end();
          const postPass = encoder.beginRenderPass({ colorAttachments: [{ view: output, loadOp: blend ? "load" : "clear", storeOp: "store" }] });
          postPass.setPipeline(blend ? postBlendPipeline : postPipeline);
          postPass.setBindGroup(0, target.postBindGroups[blend ? 1 : 0]);
          if (blend) postPass.setBlendConstant({ r: theme, g: theme, b: theme, a: theme });
          postPass.draw(3);
          postPass.end();
          device.queue.submit([encoder.finish()]);
        };
        if (theme <= 0 || theme >= 1) {
          drawThemed(theme, false);
          return;
        }
        drawThemed(0, false);
        drawThemed(1, true);
      }, canvas, release, device.limits.maxTextureDimension2D);
      return handle;
    } catch (error) {
      release();
      throw failure ?? error;
    }
  }
  function webgl(canvas) {
    const gl = canvas.getContext("webgl2", { alpha: false, antialias: false });
    if (!gl) throw Error("WebGL 2");
    const program = gl.createProgram();
    function add(type, code) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, code);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program, shader);
    }
    add(gl.VERTEX_SHADER, `#version 300 es
 void main(){
   vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
   gl_Position=vec4(2.*p-1.,0.,1.);
 }`);
    add(gl.FRAGMENT_SHADER, `#version 300 es
precision highp float;
precision highp int;
uniform float time,pixelRatio;
uniform vec2 resolution;
const vec3 darkBackground=vec3(9.,27.,36.)/255.,lightBackground=vec3(1.);
const float lightMode=0.;
out vec4 outColor;
uvec3 pcg3d(uvec3 p) {
  uvec3 v = p * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> uvec3(16u);
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return v;
}
const float HUE = 0.688;
const float HUE_SPREAD = -0.141;
const float HUE_TRAVEL = 2.4791739;
const float CHROMA = 0.084;
const float LIGHTNESS = 0.502264261;
const float COLOUR_CYCLE = 0.118569732;
const float THETA = 2.12304282;
const float SHEAR = 0.956251204;
const float SHRINK = 0.95926249;
const float LAYERS = 86.0;
const float WARP_FREQ_X = 0.300255269;
const float WARP_FREQ_Y = 2.98291755;
const float WARP_AMP_X = 0.100914463;
const float WARP_AMP_Y = 0.0200970769;
const float ASPECT_X = 1.61327815;
const float ASPECT_Y = 0.164682999;
const float OFFSET_X = 0.396054864;
const float OFFSET_Y = 0.0200118944;
const float TILT = 0.391971767;
const float ZOOM = 1.01516461;
const float CENTRE_X = -0.0204291027;
const float CENTRE_Y = 0.670913935;
const float GLOW_SIZE = 0.00253835274;
const float FALLOFF = 0.426444083;
const float VIGNETTE = 0.106876127;
const float FLOW_SPEED = 0.408735693;
const float FLOW_DIRECTION = -1.0;
const float BREATH_RATE = 0.565643609;
const float BREATH_AMOUNT = 0.110641032;
const float PHASE = 11.5902824;
const float ECHO = 0.0;
const float ECHO_SHIFT = -0.17403619;
const float SOFTNESS = 0.00179183797;
const float LIGHT_SWING = 0.144682229;


const float TAU = 6.28318530718;

vec3 oklchToLinear(float L,float C,float h){
  float a = C * cos(h);
  float b = C * sin(h);
  float l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  float m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  float s_ = L - 0.0894841775 * a - 1.2914855480 * b;
  vec3 lms = vec3(l_, m_, s_);
  lms = lms * lms * lms;
  return mat3(4.0767416621, -1.2684380046, -0.0041960863,
                 -3.3077115913, 2.6097574011, -0.7034186147,
                 0.2309699292, -0.3413193965, 1.7076147010) * lms;
}


float blueNoise(vec2 p,float frame){
  vec2 q = p + 5.588238 * mod(frame, 64.0);
  return fract(52.9829189 * fract(0.06711056 * q.x + 0.00583715 * q.y));
}

void main(){
  vec2 R = resolution;
  vec2 frag = gl_FragCoord.xy;
  vec2 pos = (frag - 0.5 * R) / R.y;
  float t = time * FLOW_SPEED * FLOW_DIRECTION + PHASE;
  float breath = (-sin(time * BREATH_RATE * 1.5) + sin(time * BREATH_RATE + 1.0)) * 0.25 + 0.5;

  vec2 p = (pos - vec2(CENTRE_X, CENTRE_Y)) * (ZOOM - breath * BREATH_AMOUNT);
  float ct = cos(TILT);
  float st = sin(TILT);
  p = mat2(ct, st, -st, ct) * p;

  mat2 fold = mat2(cos(THETA), sin(THETA), -SHEAR, cos(THETA));

  float hue0 = HUE * TAU;
  float hue1 = hue0 + HUE_SPREAD * TAU;
  vec3 color = vec3(0.0);

  for (float i = 1.0; i <= 96.0; i += 1.0) {
    if (i > LAYERS) { break; }
    p.x += -sin(p.y * WARP_FREQ_X + t + i * 0.007) * WARP_AMP_X;
    p.y += -sin(p.x * WARP_FREQ_Y - t + i * 0.02) * WARP_AMP_Y;
    p = fold * p * SHRINK;

    vec2 q = p - vec2(OFFSET_X + breath * 0.1, OFFSET_Y);
    vec2 s = vec2(q.x * ASPECT_X, q.y * ASPECT_Y);
    float glow = GLOW_SIZE / (dot(s, s) + SOFTNESS);
    if (ECHO > 0.0) {
      vec2 e = vec2((q.x - ECHO_SHIFT) * ASPECT_X, s.y);
      glow += ECHO * GLOW_SIZE / (dot(e, e) + SOFTNESS);
    }
    glow *= 0.25 + breath * 0.4;

    float r = length(p);
    float k = sin(i * COLOUR_CYCLE + t * 1.2 + r * HUE_TRAVEL) * 0.5 + 0.5;
    vec3 tint = clamp(oklchToLinear(LIGHTNESS + LIGHT_SWING * k, CHROMA * (0.75 + 0.35 * k), mix(hue0, hue1, k)), vec3(0.0), vec3(1.0));
    color += glow * tint * exp2(-r * FALLOFF);
  }

  vec3 x = max(color, vec3(0.0));
  color = (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14);
  color = pow(clamp(color, vec3(0.0), vec3(1.0)), vec3(0.85, 0.92, 0.98));

  float edge = smoothstep(0.5, 1.6, length(pos));
  color *= 1.0 - edge * VIGNETTE;

  vec3 dark = darkBackground + color * (1.0 - darkBackground);
  float strength = max(color.r, max(color.g, color.b));
  vec3 light = lightBackground * (1.0 - strength) + color * 0.96;
  color = mix(dark, light, vec3(lightMode));

  color += (blueNoise(frag, floor(time * 24.0)) - 0.5) / 255.0;
  vec3 ink = clamp(color,0.,1.) - darkBackground;
  float size = max(1.,pixelRatio*1.6*0.836619079);
  vec2 n=vec3(pcg3d(uvec3(ivec3(floor(vec3(frag/size,time*24.)))+0x4000))).xy/4294967295.;
  float shade=clamp(dot(ink,vec3(.2126,.7152,.0722)),0.,1.);
  ink+=(n.x+n.y-1.)*(.035+.4*shade*(1.-shade))*0.43;
  color=darkBackground+clamp(ink,0.,1.);
  color+=(blueNoise(frag,floor(time*24.))-.5)/255.;
  outColor=vec4(clamp(color,0.,1.),1.);
}`);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    const loc = (n) => gl.getUniformLocation(program, n);
    const res = loc("resolution"), time = loc("time"), pixel = loc("pixelRatio");
    return { render(t) {
      const d = Math.min(1.5, devicePixelRatio, Math.sqrt(64e4 / (innerWidth * innerHeight)));
      const W = Math.floor(innerWidth * d), H = Math.floor(innerHeight * d);
      if (W !== canvas.width || H !== canvas.height) {
        canvas.width = W;
        canvas.height = H;
      }
      gl.viewport(0, 0, W, H);
      gl.uniform1f(time, t);
      gl.uniform1f(pixel, d);
      gl.uniform2f(res, W, H);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    } };
  }
  (async () => {
    let canvas = document.getElementById("grain"), renderer, elapsed = 0, previous = 0, frame = 0, usingGL = false;
    if (!canvas) return;
    const running = () => !document.hidden && !document.body.classList.contains("paused") && !document.querySelector("dialog[open],.product-focus");
    function tick(now) {
      frame = 0;
      if (window.smsPassage?.defer(refresh) || !renderer || !running()) {
        previous = 0;
        return;
      }
      if (!previous || now - previous >= (window.smsBudget?.small ? 75 : 42)) {
        if (previous) elapsed += Math.min(0.1, (now - previous) * 1e-3);
        previous = now;
        renderer.render(elapsed);
      }
      frame = requestAnimationFrame(tick);
    }
    function refresh() {
      if (window.smsPassage?.defer(refresh) || !renderer || document.hidden) return;
      renderer.render(elapsed);
      if (!frame && running()) frame = requestAnimationFrame(tick);
    }
    function enable(active) {
      canvas.hidden = !active;
      window.smsTheme = active;
      window.dispatchEvent(new Event("motionchange"));
    }
    function fallback() {
      if (usingGL) return;
      usingGL = true;
      const next = canvas.cloneNode(false);
      canvas.replaceWith(next);
      canvas = next;
      try {
        renderer = webgl(canvas);
        canvas.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          renderer = null;
          cancelAnimationFrame(frame);
          frame = 0;
          enable(false);
        });
        canvas.addEventListener("webglcontextrestored", () => {
          usingGL = false;
          fallback();
        });
        enable(true);
      } catch {
        renderer = null;
        enable(false);
      }
    }
    addEventListener("motionchange", refresh);
    addEventListener("focuschange", refresh);
    addEventListener("resize", refresh);
    addEventListener("pageshow", () => {
      cancelAnimationFrame(frame);
      frame = 0;
      refresh();
    });
    document.addEventListener("visibilitychange", refresh);
    try {
      if (!navigator.gpu) return fallback();
      const gpu = await createShader(canvas, { theme: "dark", background: { dark: "#091b24" }, autoplay: false, onError: fallback });
      if (!usingGL) {
        renderer = gpu;
        enable(true);
      }
    } catch {
      fallback();
    }
  })();
})();
