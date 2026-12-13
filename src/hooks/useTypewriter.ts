import { useEffect, useState } from 'react';

export default function useTypewriter(text: string, speed = 100, startDelay = 0): string {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count >= text.length) return;
    const timeout = window.setTimeout(
      () => setCount((previous) => previous + 1),
      count === 0 ? startDelay : speed,
    );
    return () => window.clearTimeout(timeout);
  }, [count, text, speed, startDelay]);

  return text.slice(0, count);
}
