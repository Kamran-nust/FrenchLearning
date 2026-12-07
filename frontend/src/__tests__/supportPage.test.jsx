import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { isSupportPath, isPrivacyPath, isDeleteAccountInfoPath } from "../shared/publicPages";

let mockEmail = "support@example.com";
vi.mock("../shared/siteConfig", () => ({
  get SUPPORT_EMAIL() {
    return mockEmail;
  },
}));

const { default: SupportPage } = await import("../screens/SupportPage.jsx");

afterEach(() => {
  cleanup();
  mockEmail = "support@example.com";
});

describe("support page address", () => {
  it("matches /support however it is typed, and stays separate from the other public pages", () => {
    expect(isSupportPath("/support")).toBe(true);
    expect(isSupportPath("/support/")).toBe(true);
    expect(isSupportPath("/Support")).toBe(true);
    expect(isSupportPath("/")).toBe(false);
    expect(isSupportPath("/privacy")).toBe(false);
    expect(isPrivacyPath("/support")).toBe(false);
    expect(isDeleteAccountInfoPath("/support")).toBe(false);
  });
});

describe("support page", () => {
  it("gives a way to contact us, with no sign-in (App Store Support URL)", () => {
    render(<SupportPage />);
    expect(screen.getByRole("heading", { name: "Support" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "support@example.com" }).getAttribute("href")).toBe(
      "mailto:support@example.com?subject=French%20NCLC%207%20support",
    );
    expect(document.title).toBe("Support - French NCLC 7");
  });

  it("answers the common questions and links to the privacy and deletion pages", () => {
    render(<SupportPage />);
    expect(screen.getByText(/Forgot password\?/)).toBeTruthy();
    expect(screen.getByText(/Gemini/)).toBeTruthy();
    expect(screen.getByRole("link", { name: "privacy policy" }).getAttribute("href")).toBe("/privacy");
    expect(screen.getByRole("link", { name: "account deletion page" }).getAttribute("href")).toBe("/delete-account");
  });

  it("points to the store pages when no support email is set", () => {
    mockEmail = "";
    render(<SupportPage />);
    expect(screen.getByText(/contact us through the app.s page/)).toBeTruthy();
    expect(screen.queryByRole("link", { name: /@/ })).toBeNull();
  });
});
