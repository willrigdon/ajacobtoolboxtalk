/**
 * EmailJS setup — the record is sent from an Outlook mailbox.
 * The free plan is enough: the email contains a download link, not a file.
 *
 * In the EmailJS dashboard: Email Services → Outlook 365 → Connect account.
 * Sign in with the Outlook address that should appear as From, then paste:
 *
 * EMAILJS_PUBLIC_KEY   Account → Public Key (or API keys)
 * EMAILJS_SERVICE_ID   Outlook service "Steve" (already connected)
 * EMAILJS_TEMPLATE_ID  Toolbox Talk (already created)
 *
 * SUPERINTENDENT_EMAIL is who receives the link. You can also change all four
 * from the "Email setup" section on the phone; that copy is saved on the device.
 *
 * Template checklist (no attachment):
 *   To email:  {{to_email}}
 *   Subject:   {{subject}}
 *   Body:      {{message}}
 *   The body already includes the PDF download link.
 */
export const EMAILJS_PUBLIC_KEY = "bV9693Y1zhMkgmXjl";
export const EMAILJS_SERVICE_ID = "service_lh33vwy";
export const EMAILJS_TEMPLATE_ID = "template_ors6fnm";

/** Change this to the superintendent’s email address. */
export const SUPERINTENDENT_EMAIL = "superintendent@example.com";
