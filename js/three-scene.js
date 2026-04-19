/* ============================================================
   three-scene.js — Stripe-style gradient trunk (WebGL shader)
   ============================================================ */

(function () {
  if (typeof THREE === 'undefined') return;
  if (window.innerWidth < 768) return;
  // Reduced motion override: animations always enabled

  const canvas = document.getElementById('three-canvas');
  if (!canvas) return;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
  camera.position.z = 1;

  // Simplex noise GLSL (Ashima Arts, MIT license)
  const noiseGLSL = `
    vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
    vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
    vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

    float snoise(vec3 v) {
      const vec2 C = vec2(1.0/6.0, 1.0/3.0);
      const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
      vec3 i = floor(v + dot(v, C.yyy));
      vec3 x0 = v - i + dot(i, C.xxx);
      vec3 g = step(x0.yzx, x0.xyz);
      vec3 l = 1.0 - g;
      vec3 i1 = min(g.xyz, l.zxy);
      vec3 i2 = max(g.xyz, l.zxy);
      vec3 x1 = x0 - i1 + C.xxx;
      vec3 x2 = x0 - i2 + C.yyy;
      vec3 x3 = x0 - D.yyy;
      i = mod289(i);
      vec4 p = permute(permute(permute(
        i.z + vec4(0.0, i1.z, i2.z, 1.0))
        + i.y + vec4(0.0, i1.y, i2.y, 1.0))
        + i.x + vec4(0.0, i1.x, i2.x, 1.0));
      float n_ = 0.142857142857;
      vec3 ns = n_ * D.wyz - D.xzx;
      vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
      vec4 x_ = floor(j * ns.z);
      vec4 y_ = floor(j - 7.0 * x_);
      vec4 x = x_ * ns.x + ns.yyyy;
      vec4 y = y_ * ns.x + ns.yyyy;
      vec4 h = 1.0 - abs(x) - abs(y);
      vec4 b0 = vec4(x.xy, y.xy);
      vec4 b1 = vec4(x.zw, y.zw);
      vec4 s0 = floor(b0)*2.0 + 1.0;
      vec4 s1 = floor(b1)*2.0 + 1.0;
      vec4 sh = -step(h, vec4(0.0));
      vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
      vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
      vec3 p0 = vec3(a0.xy, h.x);
      vec3 p1 = vec3(a0.zw, h.y);
      vec3 p2 = vec3(a1.xy, h.z);
      vec3 p3 = vec3(a1.zw, h.w);
      vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
      p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
      vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
      m = m * m;
      return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
    }
  `;

  const vertexShader = `
    uniform float u_time;
    uniform vec2 u_mouse;
    uniform float u_scroll;
    varying vec2 vUv;
    varying float vDisplacement;
    varying float vDiagonal;

    ${noiseGLSL}

    void main() {
      vUv = uv;

      float scrollShift = u_scroll * 1.8;
      float diag = (uv.x + (1.0 - uv.y)) * 0.5 + scrollShift;
      vDiagonal = diag;

      float bandCenter = 0.48 + u_mouse.x * 0.08 + scrollShift * 0.6;
      float bandWidth = 0.35 + u_scroll * 0.15;
      float bandMask = smoothstep(bandCenter - bandWidth, bandCenter - bandWidth * 0.3, diag)
                     * smoothstep(bandCenter + bandWidth, bandCenter + bandWidth * 0.3, diag);

      vec3 noiseCoord = vec3(
        uv.x * 3.0 + u_time * 0.25 + u_mouse.x * 0.5 + u_scroll * 5.0,
        uv.y * 3.0 + u_time * 0.2 + u_mouse.y * 0.4 + u_scroll * 6.0,
        u_time * 0.15 + u_scroll * 3.0
      );

      float noise1 = snoise(noiseCoord) * 0.5;
      float noise2 = snoise(noiseCoord * 2.0 + 10.0) * 0.25;
      float noise3 = snoise(noiseCoord * 4.0 + 20.0) * 0.125;
      float totalNoise = noise1 + noise2 + noise3;

      float displacement = totalNoise * bandMask * 0.25;
      vDisplacement = displacement;

      vec3 pos = position;
      pos.z += displacement;

      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `;

  const fragmentShader = `
    uniform float u_time;
    uniform float u_dark;
    uniform float u_scroll;
    varying vec2 vUv;
    varying float vDisplacement;
    varying float vDiagonal;

    void main() {
      vec3 l_amber   = vec3(0.961, 0.651, 0.141);
      vec3 l_ruby    = vec3(0.918, 0.133, 0.380);
      vec3 l_magenta = vec3(0.976, 0.420, 0.933);
      vec3 l_purple  = vec3(0.325, 0.227, 0.992);
      vec3 l_teal    = vec3(0.0,   0.831, 0.667);
      vec3 l_sky     = vec3(0.502, 0.914, 1.0);

      vec3 d_amber   = vec3(0.65, 0.30, 0.02);
      vec3 d_ruby    = vec3(0.55, 0.04, 0.08);
      vec3 d_magenta = vec3(0.35, 0.02, 0.12);
      vec3 d_purple  = vec3(0.12, 0.02, 0.18);
      vec3 d_teal    = vec3(0.04, 0.04, 0.06);
      vec3 d_sky     = vec3(0.02, 0.02, 0.04);

      vec3 amber   = mix(l_amber,   d_amber,   u_dark);
      vec3 ruby    = mix(l_ruby,    d_ruby,    u_dark);
      vec3 magenta = mix(l_magenta, d_magenta, u_dark);
      vec3 purple  = mix(l_purple,  d_purple,  u_dark);
      vec3 teal    = mix(l_teal,    d_teal,    u_dark);
      vec3 sky     = mix(l_sky,     d_sky,     u_dark);

      // Use raw UV diagonal for color (not scroll-shifted) so colors
      // always map across the viewport, then offset by scroll for variety
      float rawDiag = (vUv.x + (1.0 - vUv.y)) * 0.5;
      float colorT = fract(rawDiag + u_scroll * 0.4);
      float t = clamp(colorT * 1.2, 0.0, 1.0);

      vec3 color;
      if (t < 0.2) {
        color = mix(amber, ruby, t / 0.2);
      } else if (t < 0.4) {
        color = mix(ruby, magenta, (t - 0.2) / 0.2);
      } else if (t < 0.6) {
        color = mix(magenta, purple, (t - 0.4) / 0.2);
      } else if (t < 0.8) {
        color = mix(purple, teal, (t - 0.6) / 0.2);
      } else {
        color = mix(teal, sky, (t - 0.8) / 0.2);
      }

      color += vDisplacement * mix(0.5, 0.15, u_dark);
      float maxBright = mix(1.0, 0.4, u_dark);
      color = min(color, vec3(maxBright));

      // Full-viewport coverage: no band masking, gradient fills everything
      float alpha = mix(0.75, 0.9, u_dark);
      alpha += vDisplacement * 0.2;
      alpha = clamp(alpha, 0.0, 1.0);

      gl_FragColor = vec4(color, alpha);
    }
  `;

  function isDarkMode() {
    return document.documentElement.getAttribute('data-theme') === 'dark';
  }

  const uniforms = {
    u_time: { value: 0.0 },
    u_mouse: { value: new THREE.Vector2(0.5, 0.5) },
    u_scroll: { value: 0.0 },
    u_dark: { value: isDarkMode() ? 1.0 : 0.0 },
  };

  const geometry = new THREE.PlaneGeometry(2, 2, 64, 64);
  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader,
    fragmentShader,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);

  // Mouse tracking
  const targetMouse = new THREE.Vector2(0.5, 0.5);
  function onMouseMove(e) {
    targetMouse.x = e.clientX / window.innerWidth;
    targetMouse.y = 1.0 - e.clientY / window.innerHeight;
  }
  window.addEventListener('mousemove', onMouseMove);

  // Scroll tracking
  let targetScroll = 0;
  window.addEventListener('scroll', () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    targetScroll = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  }, { passive: true });

  let targetDark = isDarkMode() ? 1.0 : 0.0;
  const themeObserver = new MutationObserver(() => {
    targetDark = isDarkMode() ? 1.0 : 0.0;
  });
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  const clock = new THREE.Clock();

  function animate() {
    if (document.hidden) return;

    uniforms.u_time.value += clock.getDelta();

    uniforms.u_mouse.value.x += (targetMouse.x - uniforms.u_mouse.value.x) * 0.03;
    uniforms.u_mouse.value.y += (targetMouse.y - uniforms.u_mouse.value.y) * 0.03;

    uniforms.u_scroll.value += (targetScroll - uniforms.u_scroll.value) * 0.12;

    uniforms.u_dark.value += (targetDark - uniforms.u_dark.value) * 0.05;

    renderer.render(scene, camera);
  }

  renderer.setAnimationLoop(animate);

  // Resize
  let disposed = false;
  function dispose() {
    if (disposed) return;
    disposed = true;
    renderer.setAnimationLoop(null);
    canvas.style.display = 'none';
    window.removeEventListener('mousemove', onMouseMove);
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  }

  window.addEventListener('resize', () => {
    if (window.innerWidth < 768) { dispose(); return; }
    if (disposed) return;
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  });

  document.addEventListener('visibilitychange', () => {
    if (disposed) return;
    if (document.hidden) renderer.setAnimationLoop(null);
    else renderer.setAnimationLoop(animate);
  });
})();
