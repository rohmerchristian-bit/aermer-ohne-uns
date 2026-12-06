// Outcome for a project after the committee sessions (admin dropdown "Status Sparliste" in the sheet).
// The alliance sets it by hand; the website shows it as a band ("Fähnchen") on the tile.
// Three levels, as agreed with the alliance (Jan, 02.12.2026): Gerettet · Kürzung reduziert · Gekürzt.

export type RescueStatus = 'saved' | 'reduced' | 'cut';

/** Dropdown values in the sheet → status. Compared case-insensitively, spaces collapsed.
 *  Older values from the first dropdown (Nov 2026) and obvious variants keep working. */
const VALUES: Record<string, RescueStatus> = {
  gerettet: 'saved',
  'vorläufig gerettet': 'saved',
  'gerettet bis 2027': 'saved',
  'gerettet bis 2029': 'saved',
  'von der liste entfernt': 'saved',
  'kürzung reduziert': 'reduced',
  reduziert: 'reduced',
  'teilweise gerettet': 'reduced',
  gekürzt: 'cut',
};

/** Allowed values, for the warning in the build log. */
export const RESCUE_VALUES = 'Gerettet, Kürzung reduziert, Gekürzt';

/** Text on the band. */
export const RESCUE_LABEL: Record<RescueStatus, string> = {
  saved: 'Gerettet',
  reduced: 'Kürzung reduziert',
  cut: 'Gekürzt',
};

/** Icon on the band (SVG path, 24×24, stroked): tick, arrow down, cross. */
export const RESCUE_ICON: Record<RescueStatus, string> = {
  saved: 'M3 12.5l6 6L21 6',
  reduced: 'M12 3v16M5 12l7 7 7-7',
  cut: 'M5 5l14 14M19 5L5 19',
};

/** Longer sentence for the organisation page. */
export const RESCUE_TEXT: Record<RescueStatus, string> = {
  saved: 'Nach den Ausschussberatungen ist die Kürzung vom Tisch.',
  reduced: 'Nach den Ausschussberatungen fällt die Kürzung geringer aus als geplant.',
  cut: 'Die Ausschüsse haben der Kürzung zugestimmt.',
};

/** Shown after RESCUE_TEXT: committee votes are recommendations; the council decides. */
export const RESCUE_FINAL = 'Endgültig entscheidet der Stadtrat am 21. Januar 2027.';

/** Empty → null; an unknown value → undefined (the caller warns). */
export function parseRescue(raw: string): RescueStatus | null | undefined {
  const value = raw.replace(/\s+/g, ' ').trim().toLocaleLowerCase('de');
  if (!value) return null;
  return VALUES[value];
}

/** True if the amount is crossed out: only when the cut is off the table. */
export function rescueCovers(status: RescueStatus | null, _year?: number): boolean {
  return status === 'saved';
}
