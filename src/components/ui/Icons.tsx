/** Iconos solo funcionales (menú, cerrar, flecha, envío, video). */
type P = { size?: number; className?: string };

const stroke = (size: number, className: string | undefined, d: string, w = 2) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={w}
    aria-hidden="true"
    className={className}
  >
    <path d={d} />
  </svg>
);

export const Arrow = ({ size = 20, className }: P) => stroke(size, className, "M5 12h14M13 6l6 6-6 6");
export const Chevron = ({ size = 18, className }: P) => stroke(size, className, "M6 9l6 6 6-6");
export const MenuIcon = ({ size = 18, className }: P) => stroke(size, className, "M4 7h16M4 12h16M4 17h16");
export const Close = ({ size = 18, className }: P) => stroke(size, className, "M6 6l12 12M18 6L6 18", 2.2);
export const Bubble = ({ size = 20, className }: P) => stroke(size, className, "M4 5h16v11H9l-5 4z");

export const Pause = ({ size = 16 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <rect x="6" y="5" width="4" height="14" />
    <rect x="14" y="5" width="4" height="14" />
  </svg>
);

export const Play = ({ size = 16 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M7 4l13 8-13 8z" />
  </svg>
);
