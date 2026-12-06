import { describe, it, expect, vi, afterEach, beforeEach } from "vitest";
import { render, screen, fireEvent, cleanup, waitFor } from "@testing-library/react";
import { canUse } from "../shared/tiers";
import { hasAiConsent, aiConsentValue } from "../shared/aiConsent";

// Two changes made for the App Store review: grammar book pages are the owner's (Super) only, and writing is
// only sent to Google's AI after the person agrees.

let mockTier = "premium";
const feedback = vi.fn();
vi.mock("../lib/supabaseClient", () => ({ supabase: {} }));
vi.mock("../TierContext.jsx", async () => {
  const { canUse: can } = await import("../shared/tiers");
  return { useTier: () => ({ tier: mockTier, loading: false, can: (f) => can(mockTier, f) }) };
});
vi.mock("../lib/writingFeedback", () => ({
  fetchWritingFeedback: (...a) => feedback(...a),
  fetchFeedbackQuota: async () => ({ limit: 5, remaining: 5, resets_at: null }),
}));

const { default: GrammarModule } = await import("../modules/GrammarModule.jsx");
const { default: WritingModule } = await import("../modules/WritingModule.jsx");

let store = {};
const saved = (k) => (k in store ? JSON.parse(store[k]) : undefined);

beforeEach(() => {
  store = {};
  feedback.mockReset();
  feedback.mockResolvedValue({ feedback: "Très bien.", quota: null });
  window.storage = {
    get: async (key) => (key in store ? { value: store[key] } : null),
    set: async (key, value) => {
      store[key] = value;
      return { key, value };
    },
  };
});
afterEach(() => {
  cleanup();
  delete window.storage;
});

describe("grammar book pages", () => {
  it("are for Super only", () => {
    expect(canUse("free", "grammarPdf")).toBe(false);
    expect(canUse("premium", "grammarPdf")).toBe(false);
    expect(canUse("super", "grammarPdf")).toBe(true);
  });

  it("show no button and no lock to a Premium account", async () => {
    mockTier = "premium";
    render(<GrammarModule onBack={() => {}} />);
    await screen.findByText(/Vous êtes japonais/);
    expect(screen.queryByText(/^Open A1-A2/)).toBeNull();
    expect(screen.queryByText(/Premium feature/)).toBeNull();
  });

  it("open for the Super account", async () => {
    mockTier = "super";
    render(<GrammarModule onBack={() => {}} />);
    expect(await screen.findByText("Open A1-A2 ch. 1, 4")).toBeTruthy();
  });
});

describe("asking before writing goes to Google's AI", () => {
  async function writeSomething() {
    render(<WritingModule onBack={() => {}} />);
    const box = await screen.findByRole("textbox");
    fireEvent.change(box, { target: { value: "Je m'appelle Kamran." } });
  }

  it("reads only a saved yes as permission", () => {
    expect(hasAiConsent(null)).toBe(false);
    expect(hasAiConsent({ agreed: false })).toBe(false);
    expect(hasAiConsent("yes")).toBe(false);
    expect(hasAiConsent(aiConsentValue(new Date("2026-12-06T10:00:00Z")))).toBe(true);
  });

  it("asks first and sends nothing until the person agrees", async () => {
    await writeSomething();
    fireEvent.click(screen.getByText("Get feedback"));
    expect(screen.getByRole("dialog", { name: "Send your writing to Google's AI?" })).toBeTruthy();
    expect(feedback).not.toHaveBeenCalled();

    fireEvent.click(screen.getByText("Agree and get feedback"));
    await waitFor(() => expect(feedback).toHaveBeenCalledTimes(1));
    expect(await screen.findByText("Très bien.")).toBeTruthy();
    expect(screen.queryByRole("dialog")).toBeNull();
    await waitFor(() => expect(saved("ai-consent")).toMatchObject({ agreed: true }));
  });

  it("sends nothing and saves nothing on Not now", async () => {
    await writeSomething();
    fireEvent.click(screen.getByText("Get feedback"));
    fireEvent.click(screen.getByText("Not now"));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(feedback).not.toHaveBeenCalled();
    expect(saved("ai-consent")).toBeUndefined();
  });

  it("doesn't ask again once the person has agreed", async () => {
    store["ai-consent"] = JSON.stringify({ agreed: true, at: "2026-12-01T00:00:00.000Z" });
    await writeSomething();
    fireEvent.click(screen.getByText("Get feedback"));
    expect(screen.queryByRole("dialog")).toBeNull();
    await waitFor(() => expect(feedback).toHaveBeenCalledTimes(1));
  });
});
