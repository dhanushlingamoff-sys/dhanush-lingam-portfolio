/**
 * Shared "the preloader has lifted" signal.
 *
 * An inline script in the root layout adds `preloading` to <html> before first paint (only when motion is
 * allowed). The Preloader component plays its greeting, then sets `data-preloader="lifted"` and fires
 * PRELOADER_LIFT as the panel starts to slide away. Entrance animations wait for that moment so nothing
 * animates unseen behind the cover.
 */
export const PRELOADER_LIFT = "preloader:lift";

/** True while the preloader is covering the page and hasn't started lifting yet. */
export function isPreloading() {
  const root = document.documentElement;
  return root.classList.contains("preloading") && root.dataset.preloader !== "lifted";
}

/**
 * Runs fn as soon as the preloader starts lifting, or immediately if there is none. `waited` tells fn which,
 * so entrances can add a beat while the panel slides away. Returns a cancel function.
 */
export function afterPreloader(fn: (waited: boolean) => void): () => void {
  if (!isPreloading()) {
    fn(false);
    return () => {};
  }
  const run = () => fn(true);
  window.addEventListener(PRELOADER_LIFT, run, { once: true });
  return () => window.removeEventListener(PRELOADER_LIFT, run);
}

/** Extra delay (s) for entrances that waited for the preloader: lets the panel uncover the page first. */
export const LIFT_DELAY = 0.3;
