import type { EnrichedCandidate } from './contactFinder.js';
import type { ProductProfile } from './productProfile.js';

export interface OutreachEmail {
  handle: string;
  subject: string;
  body: string;
}

export async function generateEmails(profile: ProductProfile, candidates: EnrichedCandidate[]): Promise<OutreachEmail[]> {
  // TODO: call LLM to generate semi-personalized outreach emails.
  return candidates.map((c) => ({
    handle: c.handle,
    subject: '',
    body: ''
  }));
}
