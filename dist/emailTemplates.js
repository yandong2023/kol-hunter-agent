export async function generateEmails(profile, candidates) {
    // TODO: call LLM to generate semi-personalized outreach emails.
    return candidates.map((c) => ({
        handle: c.handle,
        subject: '',
        body: ''
    }));
}
