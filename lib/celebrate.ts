/**
 * Celebration effects — the "juice" (claude/engagement-and-personalisation.md, D26).
 *
 * One module so the rules are enforced in a single place:
 *  - **Escalating, not constant.** Three tiers — a light beat per correct
 *    answer, a medium burst per lesson, a bigger one per session — so we don't
 *    cause hedonic adaptation (constant confetti stops meaning anything).
 *  - **Earned, never random.** Every effect is tied to a *genuine* achievement;
 *    no variable-ratio surprise rewards (D25's casino line).
 *  - **Accessible.** Everything no-ops under `prefers-reduced-motion`; haptics
 *    are best-effort and never required to understand state.
 *
 * Client-only (touches `window`/`navigator`); guard calls behind effects/handlers.
 */

/** Respect the OS "reduce motion" setting — the master off-switch for effects. */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** A short haptic blip on supporting devices. Silent no-op everywhere else. */
export function haptic(pattern: number | number[] = 12): void {
  if (typeof navigator === "undefined" || !("vibrate" in navigator)) return;
  if (prefersReducedMotion()) return;
  try {
    navigator.vibrate(pattern);
  } catch {
    // Some browsers throw if vibrate is gated; ignore — it's purely decorative.
  }
}

/** The brand palette for confetti, so celebrations feel part of the app. */
const CONFETTI_COLORS = ["#2b8a82", "#de8a43", "#4e9d6b", "#e0a93c"];

/** Confetti lazy-loads so it never weighs on first paint; no-op under reduced motion. */
async function fire(options: Record<string, unknown>): Promise<void> {
  if (prefersReducedMotion() || typeof window === "undefined") return;
  const confetti = (await import("canvas-confetti")).default;
  confetti({
    colors: CONFETTI_COLORS,
    disableForReducedMotion: true,
    ...options,
  });
}

/** Tier 2 — a lesson finished. A small, brief burst from the centre. */
export function celebrateLesson(): void {
  void fire({
    particleCount: 60,
    spread: 60,
    startVelocity: 32,
    scalar: 0.85,
    ticks: 120,
    origin: { y: 0.5 },
  });
}

/** Tier 3 — the session is complete. The bigger moment, from low corners. */
export function celebrateSession(): void {
  void fire({
    particleCount: 90,
    spread: 80,
    startVelocity: 42,
    origin: { x: 0.2, y: 0.9 },
    angle: 60,
  });
  void fire({
    particleCount: 90,
    spread: 80,
    startVelocity: 42,
    origin: { x: 0.8, y: 0.9 },
    angle: 120,
  });
}
