/**
 * Content loader — the single entry point the session builder reads from.
 * Today it returns the seeded Ṣarf unit; later it can merge multiple units or
 * load from a backend without changing callers.
 */
import type { Card, Domain } from "../core/types";
import { sarfUnit1 } from "./sarf-unit-1";

/** All authored cards across every unit. */
export function getAllCards(): Card[] {
  return [...sarfUnit1];
}

/** Authored cards for a single domain. */
export function getCardsByDomain(domain: Domain): Card[] {
  return getAllCards().filter((card) => card.domain === domain);
}
