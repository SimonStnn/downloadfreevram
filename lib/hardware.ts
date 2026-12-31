export type Gpu = "apu" | "radeon" | "nvidia" | "intel" | "apple" | "unknown";
export type System = "linux" | "windows" | "macos" | "other";

export function guessSystem(userAgent: string): System {
  if (/windows/i.test(userAgent)) return "windows";
  if (/android|iphone|ipad/i.test(userAgent)) return "other";
  if (/mac os/i.test(userAgent)) return "macos";
  if (/linux|x11/i.test(userAgent)) return "linux";
  return "other";
}

export function guessGpu(renderer: string): Gpu {
  if (/nvidia|geforce|quadro/i.test(renderer)) return "nvidia";
  // RDNA 3.5 built-in graphics: Radeon 840M-890M and 8040S-8060S.
  if (/\b8[4689]0M\b|\b80[456]0S\b|gfx115[012]/i.test(renderer)) return "apu";
  if (/radeon|\bamd\b/i.test(renderer)) return "radeon";
  if (/intel/i.test(renderer)) return "intel";
  if (/apple/i.test(renderer)) return "apple";
  return "unknown";
}

/** The GPU name as the browser reports it. Stays in the browser. */
export function readRenderer(): string {
  const gl = document.createElement("canvas").getContext("webgl");
  if (!gl) return "";
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  return String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
}
