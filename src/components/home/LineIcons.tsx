/** Iconos de línea propios del sitio (24×24, trazo). Se colorean con currentColor. */
export function LineIcon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} aria-hidden="true">
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export const ICONS = {
  shield: "M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z M9 12l2 2 4-4",
  chart: "M4 20h16 M7 16v-5 M12 16V7 M17 16v-8",
  plant: "M3 20h18 M4 20v-9l5 3v-3l5 3V5h5v15 M16 9h1 M16 13h1",
  doc: "M6 3h9l4 4v14H6z M14 3v5h5 M9 14l2 2 4-4",
  chef: "M7 17h10v4H7z M7 17v-4a4 4 0 1 1 2.5-7.2 4 4 0 0 1 5 0A4 4 0 1 1 17 13v4",
  person: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21a8 8 0 0 1 16 0",
  cycle: "M20 12a8 8 0 1 1-2.3-5.7 M20 4v4h-4 M9 12.5l2 2 4-4",
  team: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M2.5 20a6.5 6.5 0 0 1 13 0 M16 4.3a3.5 3.5 0 0 1 0 6.4 M18 14a6 6 0 0 1 3.5 6",
  cutlery: "M7 3v8 M5 3v4a2 2 0 0 0 4 0V3 M7 11v10 M17 3c-2 1-3 3.5-3 6.5V13h3v8 M17 3v10",
  cup: "M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z M17 11h1.5a2.5 2.5 0 0 1 0 5H17 M8 3v3 M12 3v3",
  cloche: "M3 18h18 M5 18a7 7 0 0 1 14 0 M12 11V9 M10.5 9h3",
  calendar: "M4 6h16v15H4z M4 10h16 M8 3v5 M16 3v5 M9 15l2 2 4-4",
  apple: "M12 7c-3-2-8-1-8 5 0 5 4 9 6 9 1 0 1.5-.5 2-.5s1 .5 2 .5c2 0 6-4 6-9 0-6-5-7-8-5z M12 7c0-2 1-4 3-4",
  wrench: "M15 4a5 5 0 0 0-4.5 7L4 17.5 6.5 20l6.5-6.5A5 5 0 0 0 20 9l-3 1-2-2 1-3z",
  columns: "M3 21h18 M4 10h16 M12 3l8 5H4z M6 10v8 M10 10v8 M14 10v8 M18 10v8",
  star: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",
} as const;

export type IconName = keyof typeof ICONS;
