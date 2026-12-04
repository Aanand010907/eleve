"use client";

import { useEffect, useRef, useState } from "react";
import { useDesktopCapabilities } from "@/lib/device";
import { prefersReducedMotion } from "@/lib/animations";

const VERTEX = /* glsl */ `
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = position * 0.5 + 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const FRAGMENT = /* glsl */ `
  precision mediump float;
  uniform sampler2D tMap;
  uniform vec2 uMouse;
  uniform float uHover;
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    vec2 uv = vec2(vUv.x, 1.0 - vUv.y);
    vec2 m = vec2(uMouse.x, uMouse.y);
    float dist = distance(uv, m);
    float ripple = sin(dist * 24.0 - uTime * 3.5) * exp(-dist * 4.5) * 0.012 * uHover;
    vec2 distorted = uv + normalize(uv - m + 0.0001) * ripple;
    gl_FragColor = texture2D(tMap, clamp(distorted, 0.001, 0.999));
  }
`;

/**
 * Genuine GPU liquid-distortion overlay powered by OGL.
 * Lazy-initialized on desktop (>= 1024px) with fine pointer & motion allowed.
 * Gracefully falls back to the underlying <img> on mobile or WebGL loss.
 */
export function LiquidDistortionOverlay({ src }: { src: string }) {
  const { isDesktop, isFinePointer } = useDesktopCapabilities();
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!isDesktop || !isFinePointer || prefersReducedMotion()) return;
    const host = hostRef.current;
    if (!host) return;

    let cancelled = false;
    let rafId = 0;
    let cleanup: (() => void) | null = null;

    (async () => {
      try {
        const { Renderer, Program, Mesh, Triangle, Texture } = await import("ogl");
        if (cancelled) return;

        const renderer = new Renderer({
          alpha: true,
          dpr: Math.min(window.devicePixelRatio || 1, 1.5),
          powerPreference: "low-power",
        });
        const gl = renderer.gl;
        if (!gl) return;

        gl.canvas.style.width = "100%";
        gl.canvas.style.height = "100%";
        gl.canvas.style.display = "block";
        host.appendChild(gl.canvas);

        const texture = new Texture(gl, { generateMipmaps: false });
        const img = new window.Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          texture.image = img;
        };
        img.src = src;

        const mouse = new Float32Array([0.5, 0.5]);
        let targetHover = 0;
        let currentHover = 0;

        const program = new Program(gl, {
          vertex: VERTEX,
          fragment: FRAGMENT,
          uniforms: {
            tMap: { value: texture },
            uMouse: { value: mouse },
            uHover: { value: 0 },
            uTime: { value: 0 },
          },
          transparent: true,
        });

        const mesh = new Mesh(gl, { geometry: new Triangle(gl), program });

        const resize = () => {
          const w = host.clientWidth || 1;
          const h = host.clientHeight || 1;
          renderer.setSize(w, h);
        };
        resize();

        const onMove = (e: PointerEvent) => {
          const r = host.getBoundingClientRect();
          if (r.width <= 0 || r.height <= 0) return;
          mouse[0] = (e.clientX - r.left) / r.width;
          mouse[1] = (e.clientY - r.top) / r.height;
        };
        const onEnter = () => {
          targetHover = 1;
        };
        const onLeave = () => {
          targetHover = 0;
        };
        const onLost = (e: Event) => {
          e.preventDefault();
          setFailed(true);
        };

        host.addEventListener("pointermove", onMove, { passive: true });
        host.addEventListener("pointerenter", onEnter);
        host.addEventListener("pointerleave", onLeave);
        window.addEventListener("resize", resize, { passive: true });
        gl.canvas.addEventListener("webglcontextlost", onLost);

        const start = performance.now();
        const loop = (now: number) => {
          rafId = requestAnimationFrame(loop);
          currentHover += (targetHover - currentHover) * 0.08;
          if (currentHover < 0.005 && targetHover === 0) return;
          program.uniforms.uHover.value = currentHover;
          program.uniforms.uTime.value = (now - start) * 0.001;
          renderer.render({ scene: mesh });
        };
        rafId = requestAnimationFrame(loop);

        cleanup = () => {
          cancelAnimationFrame(rafId);
          host.removeEventListener("pointermove", onMove);
          host.removeEventListener("pointerenter", onEnter);
          host.removeEventListener("pointerleave", onLeave);
          window.removeEventListener("resize", resize);
          gl.canvas.removeEventListener("webglcontextlost", onLost);
          if (gl.canvas.parentNode === host) host.removeChild(gl.canvas);
          gl.getExtension("WEBGL_lose_context")?.loseContext();
        };
      } catch {
        setFailed(true);
      }
    })();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      cleanup?.();
    };
  }, [isDesktop, isFinePointer, src]);

  if (!isDesktop || failed) {
    return null;
  }

  return (
    <div
      ref={hostRef}
      data-testid="liquid-distortion-overlay"
      aria-hidden="true"
      className="absolute inset-0 z-10 hidden lg:block"
    />
  );
}
