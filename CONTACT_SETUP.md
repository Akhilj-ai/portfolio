# Contact form setup

The contact form sends via Resend when the server has `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` configured. Set these in `.env.local` for local use and in the hosting environment before deployment. `CONTACT_FROM_EMAIL` must be a sender authorized by the Resend account. Messages go to `akhildondapati7@gmail.com`, with the visitor's address as Reply-To. Verify delivery after configuration; without these settings the form reports that delivery is unavailable and visitors can use the email link.

The contact endpoint should be protected with hosting-level rate limiting or bot protection before public deployment.
