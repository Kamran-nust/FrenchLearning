import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup, waitFor } from "@testing-library/react";
import { SHOW_PLANS } from "../shared/siteConfig";

// While the app is free for everyone the Plans page is switched off: nothing may link to it.
const profileQuery = {
  select: () => profileQuery,
  eq: () => profileQuery,
  maybeSingle: async () => ({ data: { username: "learner" } }),
};
vi.mock("../lib/supabaseClient", () => ({ supabase: { from: () => profileQuery, auth: { signOut: async () => {} } } }));
vi.mock("../TierContext.jsx", () => ({ useTier: () => ({ tier: "free", loading: false }) }));
vi.mock("../ThemePicker.jsx", () => ({ default: () => null }));

const { default: SessionBar } = await import("../SessionBar.jsx");

describe("Plans page switched off", () => {
  afterEach(cleanup);

  it("is off", () => {
    expect(SHOW_PLANS).toBe(false);
  });

  it("shows no Go Premium pill to a free account", async () => {
    render(<SessionBar userId="u1" email="me@example.com" />);
    await waitFor(() => expect(screen.getByText("learner")).toBeTruthy());
    expect(screen.getByText("Free")).toBeTruthy();
    expect(screen.queryByText("Go Premium")).toBeNull();
  });
});
