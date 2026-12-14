/**
 * Seasonal theme switch.
 * Set to null to go back to the regular design. Styles live in
 * src/public/css/seasonal/<season>.css and are scoped under `.theme-<season>`.
 */
export type Season = 'christmas' | null;

export const ACTIVE_SEASON: Season = 'christmas';
