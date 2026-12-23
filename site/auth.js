/** The only account is a made-up test account, so only its fingerprint is stored here. */
const ACCOUNT = "72ae96414b7d8a566a7295d1ca8ba6ab35a0ca643a564caa6c03ffa99879d106";

export async function fingerprint(email, password) {
  const bytes = new TextEncoder().encode(`${email.trim().toLowerCase()}\n${password}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export async function canLogIn(email, password) {
  return (await fingerprint(email, password)) === ACCOUNT;
}
