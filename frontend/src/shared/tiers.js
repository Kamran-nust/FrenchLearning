// Account tiers, lowest to highest. A higher tier can do everything a lower
// one can. The tier itself is stored server-side (user_tiers table) and only
// changes via the dashboard/SQL or a super user - never from the browser.
export const TIER_ORDER = ["free", "premium", "super"];

export const TIER_LABELS = { free: "Free", premium: "Premium", super: "Super" };

// feature name -> the lowest tier allowed to use it, e.g.
//   writingFeedback: "premium",
// Filled in as features are assigned to tiers. NOTE: hiding something here
// only hides it in the UI. Anything that must really be restricted (an Edge
// Function, stored data) also has to be enforced on the server.
export const FEATURES = {
  // Grammar chapter-excerpt PDFs: pages of a published textbook, so only the owner's (Super) account can open
  // them. Everyone else just sees the day's chapter names, to read in their own copy of the book.
  grammarPdf: "super",
  adminPanel: "super", // user/tier management page
  dayPlanPdf: "premium", // download a day's plan as a PDF (premium limited per day, super unlimited)
  wordBank: "premium", // personal word list that feeds the Anki reviews
  directLessonLinks: "premium", // Kwiziq/TV5 chips open the real lesson page instead of a Google search
};

export function tierAtLeast(tier, minimum) {
  const have = TIER_ORDER.indexOf(tier);
  const need = TIER_ORDER.indexOf(minimum);
  return have >= 0 && need >= 0 && have >= need;
}

// Unknown feature names are denied rather than allowed, so a typo can never
// accidentally unlock something.
export function canUse(tier, feature) {
  const minimum = FEATURES[feature];
  if (!minimum) {
    console.warn("Unknown feature (denied): " + feature);
    return false;
  }
  return tierAtLeast(tier, minimum);
}
