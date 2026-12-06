# French NCLC 7 - iPhone app (Swift + SwiftUI)

A native rewrite of the study app for iPhone, using the same Supabase backend
as the web app (same accounts, tiers and saved progress).

**Building requires a Mac with Xcode** (Apple does not allow iOS builds on
Windows). Running on a real iPhone needs a free Apple ID; publishing to the App
Store needs a paid Apple Developer account.

## Status: foundation (phase 1)

Word Bank and Anki daily limits (written, not yet compiled): "Word Bank" on Home is a personal word list for Premium (45 starter words, up to 500 of their own) and Super (178 starter words); its words join the Anki reviews from the next session. Anki shows "Words today: N of LIMIT" (Free 30, Premium 200, Super none), stops new sessions once the day's limit is used, and Super's day is 50 cards rising to 100.

"I got it wrong" in Anki (written, not yet compiled): once the answer is shown, a red "I got it wrong" button sits under "Answer shown" (tap again to undo). After the day, the words marked wrong are listed under "Day N done" as "Missed today" with a "Flag all N as hard" button; the list is saved as `anki-missed` (same format as the web app) and cleared by "Start next day". Tests: `FrenchNCLC7Tests/MissedWordsTests.swift`.

Plans screen (Free vs Premium, monthly/yearly; In-App Purchase is a placeholder; switched off for now with `PlansLogic.showPlans = false`), Forgot password and Delete my account (not for Super): all written, not yet compiled.

App icon (written, not yet compiled): the crossed 7 in a blue / white / red ring on midnight navy, same as Android and the web tab icon. It is a single 1024x1024 image in `FrenchNCLC7/Assets.xcassets/AppIcon.appiconset` (no transparency, as the App Store requires); Xcode generates every other size. `project.yml` sets `ASSETCATALOG_COMPILER_APPICON_NAME: AppIcon`, so run `xcodegen generate` again after pulling. Version is 1.0.0 (build 1), read from `MARKETING_VERSION` / `CURRENT_PROJECT_VERSION`; the launch screen is plain midnight navy (`LaunchBackground` colour in the asset catalog).

Jump to a day: Back from a section opened via a day page returns to that day page (written, not yet compiled).

Working in this phase (the same scope as the Android app):
- Sign in with email or username, create an account, log out (session kept in the iOS Keychain)
- Signed-in strip with tier (Free / Premium / Super)
- Four colour themes (same tokens as the web app)
- Home screen with "Day N complete" progress across all five sections
- **Admin page (super users only)**: on Home, "Admin: manage users" lists every user with their tier, join date, last sign-in and recent AI-feedback use; search by email or username, count chips per tier, and change a tier from a menu. Your own row is locked, making someone super asks for confirmation first, and the list only changes once the database accepts the change (otherwise the reason is shown). Both database functions refuse anyone who is not a super user, and the last super user can't be removed.
- **Day-plan PDF download (premium and super)**: the same as the Android app; the PDF is saved through the share sheet ("Save to Files"). Premium 1 per rolling 24 hours, super unlimited. Free accounts don't see it (no locks on iPhone: App Review doesn't allow features that can't be bought in the app).
- **Direct lesson links (premium and super)**: Kwiziq and TV5MONDE chips open the real lesson page when one is known, with extra per-day links, the same as the web app and the Android app; free accounts keep the Google searches.
- **Grammar chapter PDFs (Super only, since they are pages of a published textbook)**: the same as the Android app, read in Apple's PDF viewer (pinch to zoom). Other accounts see the chapter names only.
- **Anki flashcards** with French pronunciation: today's new words (French to English), then review words from earlier days in a random direction (how many grows from about 5 to about 40 as days are completed; words you flag as hard come up five times as often), show answer, previous/next, the day's finish and streak, "Practice this day again" bonus rounds that don't change progress, reset. Audio uses the same text-to-speech function as the web app. Progress, hard words and card statistics are saved in the web app's exact format, so they are shared.
- **Writing with AI feedback**: the same behaviour as the Android app (word count, auto-save, AI feedback within your daily allowance, entries shared with the web app)
- Grammar, Kwiziq, TV5MONDE and Writing: read the day, **Mark day complete**, streaks, "Day N done" and "All 301 days done" screens, reset progress (same behaviour and same saved format as the web app and the Android app)
- A read-only day viewer for jumping to any day (with a button to practice that day's flashcards)
- Unit tests for the plan data, progress and streak logic

Everything the web app has is now built here.

## Build it without a Mac
The GitHub workflow `.github/workflows/ios.yml` compiles the app and runs its tests on one of GitHub's Macs (free
because the repository is public). It runs on every push that changes `ios/`, or by hand from Actions > iPhone build.
It signs nothing and sends nothing to Apple.

## Upload to TestFlight (also without a Mac)
`.github/workflows/ios-testflight.yml` runs only by hand: Actions > **iPhone upload to TestFlight** > Run workflow. It runs
the tests, builds the archive unsigned, then has Apple sign it with a cloud-managed distribution certificate through an
App Store Connect API key (Admin role) and uploads it. The build appears in App Store Connect > TestFlight after Apple
processes it (10-30 minutes). It needs four repository secrets: `APPLE_TEAM_ID`, `ASC_KEY_ID`, `ASC_ISSUER_ID` and
`ASC_KEY_P8` (the whole `.p8` file). Build numbers come from the run number (`3.1`, re-run `3.2`), so each upload is new;
the version people see is `MARKETING_VERSION` in `project.yml`. Why unsigned: signing the archive on a fresh runner makes
Apple create a new, unusable development certificate on every run, until the account reaches its certificate limit.

Set for the App Store: iPhone only, privacy manifest (`FrenchNCLC7/PrivacyInfo.xcprivacy`), and the encryption answer
(`ITSAppUsesNonExemptEncryption: false`, only standard HTTPS is used).

## App Store screenshots (also without a Mac)
`.github/workflows/ios-screenshots.yml` runs by hand: Actions > **iPhone screenshots** > Run workflow. It signs in to
the Free demo account (secrets `DEMO_USERNAME`, `DEMO_PASSWORD`) on the newest iPhone Pro Max simulator with a 9:41
status bar and saves 1320 x 2868 screenshots (the 6.9" App Store size) as the `app-store-screenshots` artifact. The
robot is the UI test `FrenchNCLC7UITests/ScreenshotTests.swift`, run through its own `FrenchNCLC7Screenshots` scheme,
so the normal tests and the TestFlight upload never run it. Best results when the demo account has Day 1 complete in
all five sections, including a Writing entry with AI feedback.

## Run it (on a Mac)
```bash
brew install xcodegen      # once
cd ios
xcodegen                   # creates FrenchNCLC7.xcodeproj from project.yml
open FrenchNCLC7.xcodeproj
```
Then choose an iPhone simulator and press Run. Tests: Product > Test (Cmd+U).

The `.xcodeproj` is generated, so it is not committed; edit `project.yml` to change project settings.
The code was written without a Mac. Since 2026-12-06 it compiles and all its unit tests pass on
GitHub's Mac (see "Build it without a Mac" above); it has not yet been tried on a real iPhone.

## Plan data
`FrenchNCLC7/Resources/plan/*.json` is generated from the web app's data
(`frontend/src/data`) by `node tools/export-plan-data.mjs` (run from the repo root).
