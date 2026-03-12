export async function enrichContacts(candidates) {
    // TODO: visit profile / website and extract contact info.
    return candidates.map((c) => ({ ...c }));
}
