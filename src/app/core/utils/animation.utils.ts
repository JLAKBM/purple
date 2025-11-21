export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function animateCounter(
  from: number,
  to: number,
  duration: number,
  callback: (value: number) => void
): void {
  const start = performance.now();
  const diff = to - from;

  function animate(currentTime: number): void {
    const elapsed = currentTime - start;
    const progress = Math.min(elapsed / duration, 1);
    const easeProgress = easeOutQuad(progress);
    const currentValue = Math.round(from + diff * easeProgress);

    callback(currentValue);

    if (progress < 1) {
      requestAnimationFrame(animate);
    }
  }

  requestAnimationFrame(animate);
}

function easeOutQuad(t: number): number {
  return t * (2 - t);
}
