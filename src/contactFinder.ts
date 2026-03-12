import type { TwitterCandidate } from './channels/twitter.js';

export interface EnrichedCandidate extends TwitterCandidate {
  email?: string;
  website?: string;
}

export async function enrichContacts(candidates: TwitterCandidate[]): Promise<EnrichedCandidate[]> {
  // TODO: visit profile / website and extract contact info.
  return candidates.map((c) => ({ ...c }));
}
