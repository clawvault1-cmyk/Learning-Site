// ===== Site configuration: Gumroad checkout links and the Meta Pixel ID =====
// This is the only file you need to edit to open or close checkout.
//
// checkoutUrls and subscriptionUrl take a full https Gumroad product URL,
// such as https://proudlittlelearners.gumroad.com/l/adding-within-5
// Leave a checkout URL as "" to close that offer and show its prelaunch notice.
// Do not invent URLs.
window.SITE = {
  brand: "Proud Little Learners",
  email: "hello@proudlittlelearners.com",
  replyTime: "within 1 business day",
  checkoutUrls: {
    "k-add-beginner": "https://proudlittlelearners.gumroad.com/l/adding-within-5",
    "k-add-intermediate": "https://proudlittlelearners.gumroad.com/l/adding-within-10",
    "k-add-advanced": "https://proudlittlelearners.gumroad.com/l/story-problems-within-10"
  },
  subscriptionUrl: "https://proudlittlelearners.gumroad.com/l/weekly-kindergarten-math-plan",   // Weekly Kindergarten Math Plan on Gumroad
  storeSignInUrl: "https://app.gumroad.com/library",    // full https URL to the Gumroad Library, for cancel.html
  metaPixelId: "1480060847576954"        // numbers only; empty loads nothing and hides Pixel policy text
};
