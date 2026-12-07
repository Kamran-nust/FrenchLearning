import { useEffect } from "react";
import { COLORS, GlobalStyle } from "../shared/theme.jsx";
import { SUPPORT_EMAIL } from "../shared/siteConfig";
import { DELETE_ACCOUNT_PATH, PRIVACY_PATH } from "../shared/publicPages";

// The public support page: reachable without signing in, at /support. It is the "Support URL" in App Store Connect
// (Apple requires a page with a way to contact the developer) and the contact page for Google Play.

const h2 = { fontFamily: "'Fraunces', serif", fontSize: "1.15rem" };
const muted = { color: COLORS.muted };
const link = { color: COLORS.link };

function Section({ title, children }) {
  return (
    <>
      <h2 style={h2} className="mb-2 mt-6">
        {title}
      </h2>
      <div style={muted}>{children}</div>
    </>
  );
}

function EmailLink({ subject }) {
  const href = "mailto:" + SUPPORT_EMAIL + (subject ? "?subject=" + encodeURIComponent(subject) : "");
  return (
    <a href={href} style={link} className="underline">
      {SUPPORT_EMAIL}
    </a>
  );
}

export default function SupportPage() {
  useEffect(() => {
    const before = document.title;
    document.title = "Support - French NCLC 7";
    return () => {
      document.title = before;
    };
  }, []);

  return (
    <div
      style={{ background: COLORS.bg, color: COLORS.text, fontFamily: "'IBM Plex Sans', sans-serif" }}
      className="min-h-screen"
    >
      <GlobalStyle />
      <main className="w-full max-w-xl mx-auto px-6 py-10 text-sm leading-relaxed">
        <div className="text-xs mb-2" style={{ color: COLORS.gold, letterSpacing: 1 }}>
          FRENCH NCLC 7 PREPARATION PLAN
        </div>
        <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: "1.8rem" }} className="mb-1">
          Support
        </h1>
        <p className="mb-2" style={muted}>
          French NCLC 7 is a free, 301-day study plan for the French NCLC 7 / CLB 7 level, on the web, Android and
          iPhone, with one shared account. There are no ads and nothing to buy.
        </p>

        <Section title="Contact us">
          {SUPPORT_EMAIL ? (
            <p>
              Questions, problems or ideas? Email <EmailLink subject="French NCLC 7 support" />. Tell us which version
              you use (web, Android or iPhone) and what happened, and we&rsquo;ll reply as soon as we can, usually
              within a few days.
            </p>
          ) : (
            <p>
              Questions, problems or ideas? Please contact us through the app&rsquo;s page on the Google Play Store or
              the Apple App Store.
            </p>
          )}
        </Section>

        <Section title="Can't sign in?">
          <ul className="list-disc pl-5 space-y-1 mt-1">
            <li>You can sign in with either your email address or your username.</li>
            <li>
              Forgot your password? Choose <strong>Forgot password?</strong> on the sign-in screen and enter your email.
              We&rsquo;ll send a link to set a new one.
            </li>
            <li>
              No email from us? It comes from {SUPPORT_EMAIL || "the app"} and can take a few minutes. Check your spam
              or junk folder too.
            </li>
          </ul>
        </Section>

        <Section title="Your progress on every device">
          <p>
            Your progress is saved to your account, so you can switch between the web, Android and iPhone versions and
            carry on where you left off. Just sign in with the same account.
          </p>
        </Section>

        <Section title="AI writing feedback">
          <p>
            In the Writing section you can ask for feedback on your text, a limited number of times per day. The first
            time, the app asks your permission: your writing task and text are sent to Google&rsquo;s Gemini AI service
            to create the feedback. Your name and email are not sent.
          </p>
        </Section>

        <Section title="Delete your account">
          <p>
            In the app, open the Home screen, scroll to the bottom and tap <strong>Delete my account</strong>. It
            deletes your account and all your progress straight away. More details, including what to do if you
            can&rsquo;t sign in, are on the{" "}
            <a href={DELETE_ACCOUNT_PATH} style={link} className="underline">
              account deletion page
            </a>
            .
          </p>
        </Section>

        <Section title="Privacy">
          <p>
            What the app collects and why is explained in the{" "}
            <a href={PRIVACY_PATH} style={link} className="underline">
              privacy policy
            </a>
            .
          </p>
        </Section>
      </main>
    </div>
  );
}
