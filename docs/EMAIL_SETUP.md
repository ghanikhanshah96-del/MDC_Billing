# Contact form email setup (SMTP)

Every enquiry from the contact form is emailed to **info@medvantabilling.com**. The site sends it by logging in to your mailbox's own SMTP server. Each email has:

- **Subject:** `New enquiry: <Organization> (<Name>)`
- **Reply-To:** the enquirer's address, so pressing **Reply** answers them directly
- **Body:** all form fields, in a readable layout, plus a plain-text version

## 1. Find your SMTP settings

Use the provider that hosts the **info@medvantabilling.com** mailbox:

| Email provider | SMTP_HOST | SMTP_PORT | SMTP_SECURE | SMTP_PASS |
| --- | --- | --- | --- | --- |
| Google Workspace (Gmail) | `smtp.gmail.com` | `587` | *(empty)* | An **App Password**: turn on 2-Step Verification, then go to Google Account → Security → App passwords |
| Microsoft 365 / Outlook | `smtp.office365.com` | `587` | *(empty)* | Mailbox password. An admin must enable *Authenticated SMTP* for the mailbox. |
| Zoho Mail | `smtppro.zoho.com` | `465` | `true` | Mailbox password, or an app-specific password if 2FA is on |
| Hostinger | `smtp.hostinger.com` | `465` | `true` | Mailbox password |
| GoDaddy (Titan) | `smtp.titan.email` | `465` | `true` | Mailbox password |
| cPanel hosting | `mail.medvantabilling.com` | `465` | `true` | Mailbox password |

Not sure who hosts your email? Look up the MX record of `medvantabilling.com` with any "MX lookup" tool. For example, `google.com` means Google Workspace and `outlook.com` means Microsoft 365.

## 2. Add the variables in Vercel

Go to Vercel → your project → **Settings → Environment Variables**, add the following, and apply them to *Production*:

```
SMTP_HOST      = (from the table)
SMTP_PORT      = 587 or 465
SMTP_SECURE    = true        (only for port 465)
SMTP_USER      = info@medvantabilling.com
SMTP_PASS      = (password / app password)
ENQUIRY_TO     = info@medvantabilling.com
ENQUIRY_FROM   = "Medvanta Website" <info@medvantabilling.com>
```

Then **Redeploy** (Deployments → latest → Redeploy). Environment variables only take effect on a new deployment.

The password is stored only on the server. It is never sent to visitors' browsers or committed to GitHub.

## 3. Test it

Submit the form on the live site's `/contact` page. The email should arrive at info@ within a few seconds.

If it doesn't arrive:

- **Check spam.** Mark the message as "Not spam" once.
- **Read the logs.** Go to Vercel → Deployments → latest → **Logs** and search for `[enquiry]`.
  - `Invalid login` / `535`: wrong password, or for Gmail you need an App Password.
  - `SmtpClientAuthentication is disabled` (Microsoft 365): enable Authenticated SMTP for the mailbox.
  - `ETIMEDOUT`: wrong host or port, or a mismatch between port 465 and `SMTP_SECURE`.
- **Check the form message.** If the form says *"temporarily unavailable"*, the SMTP variables aren't set on that deployment.

## Options

- **More recipients:** `ENQUIRY_TO=info@medvantabilling.com, sales@medvantabilling.com`
- **CRM / Zapier as well:** also set `ENQUIRY_WEBHOOK_URL`. Both channels then run.
- **Deliverability:** because the email is sent through your own mailbox's server, it stays aligned with your domain's SPF/DKIM records. Make sure your provider's SPF/DKIM DNS records are set up. Most providers show these in their admin panel.
