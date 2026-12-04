"use client";

import { useEffect, useRef, useState } from "react";
import { useDesktopCapabilities } from "@/lib/device";
import { prefersReducedMotion } from "@/lib/animations";

const VERTEX_SHADER = /* glsl */ `
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = position * 0.5 + 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision mediump float;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  varying vec2 vUv;

  float silkWave(vec2 uv, float t) {
    float w1 = sin(uv.x * 3.2 + t * 0.45 + cos(uv.y * 2.4 - t * 0.3));
    float w2 = cos(uv.y * 4.1 - t * 0.35 + sin(uv.x * 2.8 + t * 0.25));
    return (w1 + w2) * 0.5;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
    vec2 m = vec2((uMouse.x - 0.5) * aspect, (1.0 - uMouse.y) - 0.5);

    float dist = length(p - m);
    float mouseRipple = exp(-dist * 2.8) * 0.25;

    float flow = silkWave(p * 1.4, uTime) + mouseRipple;
    float highlight = smoothstep(0.15, 0.92, flow * 0.5 + 0.5);

    // Subtle champagne gold (#D9B77C) sheen over midnight black (#111110)
    vec3 midnight = vec3(0.067, 0.067, 0.063);
    vec3 champagne = vec3(0.851, 0.718, 0.486);
    vec3 col = mix(midnight, champagne, highlight * 0.14);

    // Keep left negative space deeper for typography contrast
    float leftMask = smoothstep(0.05, 0.72, uv.x);
    float alpha = (0.12 + highlight * 0.18) * (0.35 + 0.65 * leftMask);

    gl_FragColor = vec4(col, alpha);
  }
`;

/**
 * Custom OGL WebGL champagne-silk shader layer.
 * Lazy-initialized ONLY on desktop (>= 1024px) with fine pointer & motion allowed.
 * Supports adaptive DPR, visibility pausing, WebGL context-loss recovery, and full disposal.
 */
export function ChampagneSilkCanvas() {
  const { isDesktop, isFinePointer } = useDesktopCapabilities();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    if (!isDesktop || !isFinePointer || prefersReducedMotion()) {
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let rafId = 0;
    let isVisible = true;
    let isInView = true;
    let cleanupFn: (() => void) | null = null;

    (async () => {
      try {
        const { Renderer, Program, Mesh, Triangle } = await import("ogl");
        if (cancelled) return;

        const renderer = new Renderer({
          alpha: true,
          dpr: Math.min(window.devicePixelRatio || 1, 1.5),
          antialias: false,
          powerPreference: "low-power",
        });

        const gl = renderer.gl;
        if (!gl) return;

        gl.canvas.style.width = "100%";
        gl.canvas.style.height = "100%";
        gl.canvas.style.display = "block";
        container.appendChild(gl.canvas);

        const mouse = new Float32Array([0.7, 0.4]);
        const resolution = new Float32Array([
          container.clientWidth || 1,
          container.clientHeight || 1,
        ]);

        const program = new Program(gl, {
          vertex: VERTEX_SHADER,
          fragment: FRAGMENT_SHADER,
          uniforms: {
            uTime: { value: 0 },
            uResolution: { value: resolution },
            uMouse: { value: mouse },
          },
          transparent: true,
          depthTest: false,
          depthWrite: false,
        });

        const geometry = new Triangle(gl);
        const mesh = new Mesh(gl, { geometry, program });

        const handleResize = () => {
          if (!container) return;
          const w = container.clientWidth || 1;
          const h = container.clientHeight || 1;
          renderer.setSize(w, h);
          resolution[0] = w;
          resolution[1] = h;
        };
        handleResize();

        const handlePointerMove = (e: PointerEvent) => {
          const rect = container.getBoundingClientRect();
          if (rect.width <= 0 || rect.height <= 0) return;
          mouse[0] = (e.clientX - rect.left) / rect.width;
          mouse[1] = (e.clientY - rect.top) / rect.height;
        };

        const handleVisibility = () => {
          isVisible = !document.hidden;
        };

        const handleContextLost = (e: Event) => {
          e.preventDefault();
          setContextLost(true);
        };

        const handleContextRestored = () => {
          setContextLost(false);
        };

        const io = new IntersectionObserver(
          (entries) => {
            isInView = Boolean(entries[0]?.isIntersecting);
          },
          { threshold: 0.05 }
        );
        io.observe(container);

        window.addEventListener("resize", handleResize, { passive: true });
        window.addEventListener("pointermove", handlePointerMove, {
          passive: true,
        });
        document.addEventListener("visibilitychange", handleVisibility);
        gl.canvas.addEventListener("webglcontextlost", handleContextLost);
        gl.canvas.addEventListener(
          "webglcontextrestored",
          handleContextRestored
        );

        let startTime = performance.now();
        const renderLoop = (now: number) => {
          rafId = requestAnimationFrame(renderLoop);
          if (!isVisible || !isInView) return;
          program.uniforms.uTime.value = (now - startTime) * 0.001;
          renderer.render({ scene: mesh });
        };
        startTime = performance.now();
        rafId = requestAnimationFrame(renderLoop);

        cleanupFn = () => {
          cancelAnimationFrame(rafId);
          io.disconnect();
          window.removeEventListener("resize", handleResize);
          window.removeEventListener("pointermove", handlePointerMove);
          document.removeEventListener("visibilitychange", handleVisibility);
          gl.canvas.removeEventListener("webglcontextlost", handleContextLost);
          gl.canvas.removeEventListener(
            "webglcontextrestored",
            handleContextRestored
          );
          if (gl.canvas.parentNode === container) {
            container.removeChild(gl.canvas);
          }
          gl.getExtension("WEBGL_lose_context")?.loseContext();
        };
      } catch {
        // Graceful fallback: underlying CSS/editorial hero remains intact
      }
    })();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      cleanupFn?.();
    };
  }, [isDesktop, isFinePointer]);

  if (!isDesktop || contextLost) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      data-testid="champagne-silk-webgl"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 hidden lg:block"
    />
  );
}
