import type { EncounterCategory, EncounterScenario } from '../../types/encounters';
import { DAILY_SCENARIOS } from './dailyScenarios';
import { FOOD_SCENARIOS } from './foodScenarios';
import { SOCIAL_SCENARIOS } from './socialScenarios';
import { TRANSIT_SCENARIOS } from './transitScenarios';

/**
 * Registry of all standalone Travel Encounter CYOA scenarios.
 * Scenario packs (`transitScenarios.ts`, `foodScenarios.ts`, `socialScenarios.ts`,
 * `dailyScenarios.ts`) plug into this array in display order.
 */
export const ENCOUNTER_SCENARIOS: EncounterScenario[] = [
  ...TRANSIT_SCENARIOS,
  ...FOOD_SCENARIOS,
  ...SOCIAL_SCENARIOS,
  ...DAILY_SCENARIOS,
].sort((a, b) => a.order - b.order);

export function getEncounterById(id: string): EncounterScenario | undefined {
  return ENCOUNTER_SCENARIOS.find((scenario) => scenario.id === id);
}

export function getEncountersByCategory(
  category: EncounterCategory | 'all'
): EncounterScenario[] {
  const list =
    category === 'all'
      ? ENCOUNTER_SCENARIOS
      : ENCOUNTER_SCENARIOS.filter((s) => s.category === category);
  return [...list].sort((a, b) => a.order - b.order);
}
