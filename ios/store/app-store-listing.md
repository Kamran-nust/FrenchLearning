# App Store — listing, App Privacy and App Review (draft)

Copy-paste material for App Store Connect (appstoreconnect.apple.com > Apps > French NCLC 7). Everything here
reflects what the **iPhone** app does. Replace the bracketed placeholders. Keep in sync with
`android/store/play-listing.md` where the two overlap.

Differences from the Play listing, on purpose:
- No Word Bank or day-plan PDF in the description: on iPhone they are hidden for free accounts (Apple doesn't allow
  locked features that can't be bought), so describing them would promise something most people won't see.
- No other companies' names (lesson and listening sites) in the text or keywords (App Review 2.3.7 / 5.2).

---

## App Information (left menu > App Information)

- **Name** (max 30): `French NCLC 7` (already set)
- **Subtitle** (max 30): `301-day plan for NCLC 7 French`
- **Primary category:** Education. **Secondary:** Reference (optional)
- **Content Rights:** "Does your app contain, show, or access third-party content?" Recommended answer: **No**. The
  app's own content is the study plan; lesson and listening exercises are links that open in Safari, and the grammar
  book pages are only shown to the owner's (Super) account, never to App Store users.
- **Age Rating:** answer **No / None** to every question (no violence, mature themes, gambling, user-to-user chat,
  unrestricted web access - links open in Safari, not inside the app). Expected rating: **4+**.

## Pricing and Availability

- **Price:** Free (USD 0.00). No in-app purchases.
- **Availability:** all countries (decided 2026-12-06).

## App Privacy (left menu > App Privacy) - must match `FrenchNCLC7/PrivacyInfo.xcprivacy`

- **Privacy Policy URL:** https://french-learning-rouge.vercel.app/privacy
- **Do you or your third-party partners collect data from this app?** Yes.
- Data types to tick, each: **Linked to the user: Yes**, **Used for tracking: No**, **Purpose: App Functionality**
  (nothing else):

| Apple category | Data type | What it is in this app |
|---|---|---|
| Contact Info | Email Address | the sign-in email |
| Identifiers | User ID | the username |
| User Content | Other User Content | writing entries, Word Bank words, study progress and streaks |

- Not collected: location, contacts, photos, audio, browsing/search history, purchases, financial info, health,
  diagnostics/crash data, advertising data, device ID. No ads, no analytics, no tracking.
- Google processing (AI writing feedback via Gemini, pronunciation via Google Text-to-Speech) is a service provider
  working for the app, which Apple counts as the app's own collection, not tracking. The app asks permission before
  the first piece of writing is sent ("Send your writing to Google's AI?"), as App Review 5.1.2(i) requires.

---

## Version 1.0.0 (left menu > iOS App > 1.0 Prepare for Submission)

- **Promotional text** (max 170, can be changed any time without review):
  `A clear daily plan for the French NCLC 7 exam: flashcards with pronunciation, grammar, lessons, listening and writing, with your progress saved to your account.`
- **Description** (max 4000):

```
French NCLC 7 is a focused, 301-day study plan for the French NCLC 7 / CLB 7 level used for Canadian
immigration. Everything you need for a day of study is in one place, and your progress syncs across
the web, Android and iPhone with a single account.

Each day brings five sections:
• Vocabulary - spaced-repetition flashcards with French pronunciation, in both directions, plus
  review words that grow as you progress. Mark the words you got wrong, and flag hard ones so they
  come back more often.
• Grammar - a daily grammar focus, with the chapters to study named for you.
• Lessons - the day's recommended online grammar lessons.
• Listening - a daily listening exercise.
• Writing - a short daily writing task with word-count targets, and AI feedback on your text.

Track your streak, mark each day complete, and jump to any day of the plan. Choose from four themes.

Free to use, with no ads and no in-app purchases. Your progress is saved to your account, so you can
pick up where you left off on any device. You can delete your account and all its data from inside
the app at any time.
```

- **Keywords** (max 100, comma-separated, no spaces after commas; "French" is already in the name):
  `NCLC,CLB,exam,Canada,immigration,flashcards,vocabulary,grammar,writing,study plan,learn,français`
- **Support URL:** [needed - a page with a way to contact you; see "Still needed" below]
- **Marketing URL** (optional): https://french-learning-rouge.vercel.app/
- **Copyright:** `2026 [your name]`
- **Screenshots:** iPhone 6.9" display, portrait **1320 x 2868** (at least 1, up to 10). Made by the GitHub workflow
  "iPhone screenshots" (signs in to the demo account): Home, an Anki card, a Kwiziq day, Writing with AI feedback
  (two versions), Home in the Paper theme. Download them from the run's `app-store-screenshots` artifact.
- **Build:** pick the build uploaded by the "iPhone upload to TestFlight" workflow.

## App Review Information

- **Sign-in required:** Yes. Give a **demo account on the Free tier** (what every App Store user gets), made
  only for review: a throwaway username + password, with a few days of progress so the screens aren't empty.
  Don't give a Premium account: Premium can't be bought, and the reviewer would ask how people get it.
- **Contact:** [first name, last name, phone, email] (only Apple sees these)
- **Notes** (suggested):

```
French NCLC 7 is a free study plan for the French NCLC 7 exam. There are no in-app purchases and
no ads. Sign in with the demo account above, or create an account with any email.

- Each day has five sections (flashcards, grammar, lessons, listening, writing). Lesson and listening
  links open in Safari.
- Writing: tapping "Get feedback" the first time asks permission to send the writing to Google's
  Gemini AI service; nothing is sent without "Agree".
- Account deletion: Home > "Delete my account" (deletes the account and all its data).
- The same account works on our website and Android app.
```

---

## Still needed before you can submit

1. **A build in TestFlight** - from the upload workflow; check it on an iPhone through TestFlight if you have one.
2. **Support URL** - Apple requires a page with a way to contact you. Easiest once the domain and email are set
   up: fill `SUPPORT_EMAIL` (shown on the privacy and delete-account pages) and use a small `/support` page.
3. **Screenshots** at 1320 x 2868.
4. **The demo account** for App Review (Free tier).
5. Answer the forms above (App Information, Pricing, App Privacy, Age Rating), then **Add for Review > Submit**.
