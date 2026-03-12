export interface TwitterCandidate {
  handle: string;
  name: string;
  profileUrl: string;
  followers: number;
  bio: string;
  relevanceScore: number;
}

export async function searchTwitterCandidates(/* profile, config */): Promise<TwitterCandidate[]> {
  // TODO: integrate with Twitter/X API using product & user profile keywords.
  // For now, return an empty list.
  return [];
}
