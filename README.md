# ASTURE — Your Health. Your Privacy.

Online healthcare consultation marketplace for Somali-speaking communities (Somali default, English supported).

- **Live (temporary):** https://rijaal503-prog.github.io/asture/
- **Demo mode:** add `?demo=1` (data stays in your browser, doctors are labelled DEMO). `?demo=0` to exit.
- **Final domain:** asture.com (see *Domain* below)

## Architecture

| Layer | Technology | Notes |
|---|---|---|
| Frontend | Static PWA (ES modules: `index.html`, `app.js`, `api.js`, `i18n.js`, `data.js`) | Hosted on GitHub Pages; no build step |
| Auth | Firebase Authentication (email + password, email verification, password reset) | Project `asture-4ca21` |
| Database | Cloud Firestore (`europe-west1`) | Access controlled by `firestore.rules` |
| Payments | Cloudflare Worker `asture-pay` (`worker.js`) → Sifalo Pay (EVC Plus, Zaad, Sahal, card) | Verified server-side (verify API + webhook) |
| Video/audio | Jitsi Meet (private room per appointment) | Not recorded |
| Translations | `i18n.js` (central dictionary SO/EN) | No hard-coded UI text |

## Data model (Firestore)

`users`, `admins` (roles), `doctors` (public profile), `doctorPrivate` (license, phone), `doctorDocs/{uid}/files` (credentials, private),
`slots` (one document per doctor+time → prevents double booking), `appointments` (+ `messages` sub-collection), `clinical` (doctor-only notes),
`payouts`, `settings/platform` (prices, commission), `questions`, `articles`, `tickets`, `privacyRequests`, `auditLogs`.

## Security model (summary of `firestore.rules`)

- Patients read only their own appointments and messages. Doctors read only their own patients' appointments.
- Clinical notes: treating doctor only (not even admins).
- Doctor credentials and license numbers: doctor + verification officer only. Never public.
- Booking: atomic transaction creates the slot + appointment; price must equal the doctor's price; commission must equal the platform setting.
- Unpaid holds expire after 15 minutes and the slot can be taken by someone else.
- `paid` / `confirmed` can only be set by the payment server (admin role `finance`).
- Support staff cannot read medical records.

## Admin roles

`super`, `admin`, `verifier`, `finance`, `support`, `content` — stored in `admins/{uid}` as `{ role: "..." }`.

### Secure initial Super Admin setup
1. Register normally on the website and verify your email.
2. Firebase console → Authentication → copy your **User UID**.
3. Firestore → create collection `admins` → document ID = your UID → field `role` (string) = `super`.
4. Reload the website → *My account* shows the Admin dashboard. No passwords are hard-coded anywhere.

## Payments setup (asture-pay worker)

Cloudflare → Workers → `asture-pay` → Settings → Variables and Secrets:

| Name | Type | Value |
|---|---|---|
| `SIFALO_USER` | text | Sifalo API username |
| `SIFALO_KEY` | **secret** | Sifalo API key |
| `SIFALO_MODE` | text | `live` or `sandbox` |
| `FB_PROJECT` | text | `asture-4ca21` |
| `PAY_EMAIL` | text | email of a Firebase user created for payments |
| `PAY_PASSWORD` | **secret** | that user's password |
| `APP_URL` | text | `https://asture.com/` (or the GitHub URL) |

The payment user must have `admins/{uid}` = `{ role: "finance" }`.
Until these are set, the website shows **"Payments are not connected yet (setup required)"** — it never fakes a payment.

## Domain (asture.com)
1. Buy `asture.com` (e.g. Cloudflare Registrar).
2. DNS: `A` records → 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153; `CNAME www` → `rijaal503-prog.github.io` (DNS only).
3. GitHub → repo `asture` → Settings → Pages → Custom domain `asture.com` → Enforce HTTPS.
4. Firebase → Authentication → Settings → Authorized domains → add `asture.com`.
5. Set worker `APP_URL` to `https://asture.com/`.

## Testing checklist
- Patient registration (18+ check, consents, email verification) · login · password reset
- Doctor registration → documents upload → status *pending* → admin approve → profile public
- Search & filters · doctor profile · booking in your own time zone
- Double booking: the same slot cannot be booked twice (transaction + rules)
- Unpaid hold expires after 15 minutes
- Payment: EVC/Zaad/Sahal PIN prompt, card checkout, webhook verification
- Cancellation (refund if > 12h) · reschedule · doctor decline (refund)
- Consultation room: messages, audio/video, doctor notes, follow-up
- Doctor earnings (70%) · payout request · finance marks paid
- Role permissions and data isolation · mobile (360–414px) responsiveness

## Not yet connected / next steps
- Payments: secrets above (Sifalo + payment user).
- Email/SMS/WhatsApp reminders beyond Firebase verification emails (Resend or similar).
- AI assistant (optional; must not receive identifiable health data without consent).
- Legal review of telemedicine and data-protection requirements in each country of operation.
