// The four pillars, in order. `id` is the ?pillar= value; `teaser` is shown on the
// "Next pillar" card at the end of the previous pillar.
export const PILLARS = [
  { id: "sell-direct", name: "Sell direct", teaser: "where returning guests book" },
  { id: "distribute", name: "Distribute", teaser: "fill more rooms on every channel" },
  { id: "manage", name: "Manage", teaser: "run your whole hotel on one system" },
  { id: "retain", name: "Retain", teaser: "turn first stays into repeat stays" },
] as const;

export type PillarId = (typeof PILLARS)[number]["id"];

export const DEFAULT_PILLAR: PillarId = "sell-direct";

// Anchor id of the pillar content; links use /platform?pillar=x#pillars to land on it
export const PILLAR_ANCHOR = "pillars";

// Unknown or missing values fall back to the first pillar
export function parsePillar(value: string | string[] | null | undefined): PillarId {
  const id = Array.isArray(value) ? value[0] : value;
  return PILLARS.find((pillar) => pillar.id === id)?.id ?? DEFAULT_PILLAR;
}

export const pillarHref = (id: PillarId) => `/platform?pillar=${id}#${PILLAR_ANCHOR}`;
