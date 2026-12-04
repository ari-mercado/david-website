# EmailJS estimate requests

The English and Spanish homepages use the existing contact form and send to one English EmailJS template. The form sends exactly `name`, `phone`, `email`, and `message`, trimming whitespace at the edges and preserving the visitor’s wording and line breaks. The EmailJS browser SDK loads on the first valid submission. The form retains its entered values on failure and clears them when EmailJS accepts the request. The landing pages remain static. The submission requires JavaScript.

## Configuration

1. Set the three values in [.env.example](../../.env.example) in the ignored local `.env` or in Vercel’s environment variables for the Preview and Production environments as appropriate. The browser SDK uses the EmailJS public key, service ID and English template ID. Keep any private API key out of these variables and the browser bundle. Start a new build after changing the values on Vercel. [Vercel environment variables](https://vercel.com/docs/environment-variables) · [EmailJS SDK options](https://www.emailjs.com/docs/sdk/options/)
2. In EmailJS, confirm the English template has a fixed recipient of `contact.david.website@gmail.com`, a connected sender and `{{email}}` as Reply-To. Allow the exact production origins and any preview origin used for testing if the account supports a domain allowlist. [EmailJS templates](https://www.emailjs.com/docs/user-guide/creating-email-templates/) · [EmailJS domain allowlist](https://www.emailjs.com/docs/faq/can-i-add-my-domain-to-allowlist/)
3. On an approved Vercel preview, submit one test from each homepage language. Confirm delivery in Gmail, verify that Reply addresses the visitor, and check that accented characters and line breaks arrive intact. Enable the same three values for production and deploy after approval.

The form uses a honeypot, field limits, a disabled button while sending, and the SDK’s 1.5-second browser throttle. These controls help with accidental repeats and basic bots. Deliberate requests can bypass browser checks, so use the provider’s rate limiting and origin allowlist when available. [EmailJS abuse controls](https://www.emailjs.com/docs/faq/does-emailjs-expose-my-account-to-spam/)

## Verification

- Chrome verified both locales at desktop and phone widths, using intercepted EmailJS requests and dummy IDs. Checks covered required fields, invalid email and phone, whitespace, honeypot rejection, pending feedback, duplicate prevention, retry after a simulated delivery failure, preservation after failure, reset after success, and the four template parameters. The missing configuration state was checked in both locales at tablet width.
- The production build, Astro type check, seven existing tests, and targeted Biome and Stylelint checks passed. The repository still reports six existing Biome errors and seventeen existing Stylelint errors. The lockfile audit reported the same advisories before and after adding EmailJS.
- Inbox delivery and the deployed origin settings require the approved preview.
