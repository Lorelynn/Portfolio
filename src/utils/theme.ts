import { COLORS } from '../constants/colors';

const toCssVariable = (key: string): string =>
  `--color-${key.replace(/([a-z])([A-Z0-9])/g, '$1-$2').toLowerCase()}`;

export function applyTheme(root: HTMLElement = document.documentElement): void {
  Object.entries(COLORS).forEach(([key, value]) => {
    root.style.setProperty(toCssVariable(key), value);
  });
}
