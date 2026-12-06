// AI writing feedback sends the day's writing task and the person's text to Google's Gemini service. Before the
// first request the app asks for permission (the App Store requires explicit consent before personal data is shared
// with a third-party AI). The answer is saved to the account as `ai-consent`, so it is asked once, not on every
// device. The web, Android and iPhone apps read and write the same value.

export const AI_CONSENT_KEY = "ai-consent";

// True only for a saved "yes"; anything else (nothing saved, unreadable, a "no") means ask first.
export function hasAiConsent(saved) {
  return !!saved && typeof saved === "object" && saved.agreed === true;
}

export function aiConsentValue(now = new Date()) {
  return { agreed: true, at: now.toISOString() };
}
