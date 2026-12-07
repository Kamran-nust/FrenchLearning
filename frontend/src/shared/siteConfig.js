// Contact details shown on the public pages (support, account deletion, privacy policy).
// SUPPORT_EMAIL is where people can ask about their data or ask for their account to be deleted when
// they can't sign in. Leave it empty and the pages point people to the app store listing instead;
// set it (and redeploy) to show a direct contact address.
// support@ is forwarded to the owner's inbox by Cloudflare Email Routing (domain frenchnclc7.org).
export const SUPPORT_EMAIL = "support@frenchnclc7.org";

// The Plans page (prices, Premium vs Free, upgrade buttons). Switched off while the app is free for everyone:
// nothing links to it and it can't be opened, but its code and tests stay so it can come back. To bring it
// back, set this to true (and SHOW_PLANS in the Android and iPhone apps); git tag plans-v1 marks the last
// version where it was on. Premium is still given from the admin page in the meantime.
export const SHOW_PLANS = false;
