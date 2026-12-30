import { flushSync } from 'react-dom';

const REVEAL_MS = 450;
let latestTransition: ViewTransition | null = null;

export function revealTheme(origin: Element, update: () => void) {
  if (!('startViewTransition' in document) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    update();
    return;
  }
  const root = document.documentElement;
  const rect = origin.getBoundingClientRect();
  const centreX = rect.left + rect.width / 2;
  const centreY = rect.top + rect.height / 2;
  const radius = Math.hypot(Math.max(centreX, window.innerWidth - centreX), Math.max(centreY, window.innerHeight - centreY));

  root.dataset.themeSwitching = '';
  const transition = document.startViewTransition(() => flushSync(update));
  latestTransition = transition;
  transition.ready
    .then(() =>
      root.animate(
        { clipPath: [`circle(0 at ${centreX}px ${centreY}px)`, `circle(${radius}px at ${centreX}px ${centreY}px)`] },
        { duration: REVEAL_MS, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' },
      ),
    )
    .catch(() => {});
  transition.finished.finally(() => {
    if (transition === latestTransition) delete root.dataset.themeSwitching;
  });
}
