# IIM Volunteer Sign-Up

Next.js volunteer sign-up form for IIM Family Volunteer Sawa. Submissions are
appended as rows to a Google Sheet via a server-side API route.

## 1. Create a Google Cloud service account

1. Go to the [Google Cloud Console](https://console.cloud.google.com/), create
   (or pick) a project, then enable the **Google Sheets API** for it
   (APIs & Services → Enable APIs and Services → search "Google Sheets API").
2. Go to **APIs & Services → Credentials → Create Credentials → Service
   account**. Give it any name (e.g. `iim-volunteer-form`) and finish
   creation — no roles/permissions are needed at the project level.
3. Open the new service account → **Keys** tab → **Add Key → Create new key
   → JSON**. This downloads a `.json` file containing the service account's
   email and private key. Keep it safe and never commit it.
4. Open the target Google Sheet, click **Share**, and share it with the
   service account's email address (looks like
   `name@project-id.iam.gserviceaccount.com`) with **Editor** access.
5. Copy the Sheet ID from its URL:
   `https://docs.google.com/spreadsheets/d/SHEET_ID_IS_HERE/edit`.
6. Make sure the first sheet/tab has 13 columns (in this order) so appended
   rows land correctly: `Timestamp, Full Name, Phone Number, Email Address,
   City, Suburb, Preferred Contact Method, Vehicle Access, Storage Capacity,
   Sending Method, Availability, Updates Opt-in (Y/N), WhatsApp Group
   Assigned`.

## 2. Environment variables

Copy `.env.local.example` to `.env.local` and fill in the values from the
downloaded JSON key:

```
GOOGLE_SERVICE_ACCOUNT_EMAIL=name@project-id.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
GOOGLE_SHEET_ID=your-google-sheet-id
```

`GOOGLE_PRIVATE_KEY` must keep its `\n` sequences and be wrapped in quotes —
copy the `private_key` value from the JSON file as-is.

Run locally:

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## 3. Deploy

1. Push this repo to GitHub.
2. In [Vercel](https://vercel.com), click **Add New → Project** and import
   the GitHub repo.
3. In the project's **Settings → Environment Variables**, add the same three
   variables (`GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`,
   `GOOGLE_SHEET_ID`) with the same values as `.env.local`.
4. Deploy. Vercel builds and hosts the app; the `/api/submit` route runs as a
   serverless function.

## Notes

- The logo lives at `public/iim-logo.jpg` — replace that file to update it.
- Only the consent checkbox and Full Name are required, matching the spec;
  all other fields are optional but validated when filled in (e.g. email
  format).
