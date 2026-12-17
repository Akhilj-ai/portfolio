# Contact form setup

The contact form sends via Resend when the server has `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` configured. Create a Resend account, verify a sending domain, and create an API key. Copy `.env.example` to `.env.local` and set both values locally; set the same variables in the hosting environment before deployment. `CONTACT_FROM_EMAIL` must be an authorized sender on the verified domain. Messages go to `akhildondapati7@gmail.com`, with the visitor's address as Reply-To. Do not commit your API key. Verify delivery after configuration; without these settings, visitors can open a prefilled message in their email app and send it themselves.

The contact endpoint should be protected with hosting-level rate limiting or bot protection before public deployment.
