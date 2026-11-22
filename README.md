# Meemos

Professional network and opportunity board for theatre, cinema and performing arts.

- **App** (this folder): one Expo codebase for Android (Expo Go) and the browser.
- **API** (`server/`): Node.js + Express + MongoDB. Both the website and the Android app use it,
  so accounts and data are shared.

Requires Node 22.13 or newer.

## Why there is a server

A phone or browser must never connect to MongoDB directly, because that would put your database
password inside the app. The app talks to the API; the API checks who you are, enforces the rules,
and talks to MongoDB.

## 1. Start the API

1. Create a free cluster at https://www.mongodb.com/atlas. Create a database user, and under
   Network Access allow your IP address (while developing, "allow access from anywhere" is simplest).
   Copy the connection string.
2. ```bash
   cd server
   npm install
   copy .env.example .env      # on Mac/Linux: cp .env.example .env
   ```
3. Edit `server/.env`: paste `MONGODB_URI` and set `JWT_SECRET` to a long random string:
   ```bash
   node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
   ```
4. ```bash
   npm run dev
   ```
   You should see "Connected to MongoDB". Leave it running.

## 2. Start the app

1. Find your computer's Wi-Fi address: run `ipconfig` and note the IPv4 Address (for example 192.168.1.10).
2. In this folder, copy `.env.example` to `.env` and set
   `EXPO_PUBLIC_API_URL=http://192.168.1.10:4000` (your address). Do not use `localhost`: your phone
   cannot reach your computer through it.
3. ```bash
   npm install
   npx expo start -c
   ```
4. Scan the QR code with Expo Go (phone on the same Wi-Fi), or press `w` for the browser.

On Windows, if the phone cannot reach the API, allow Node.js through Windows Firewall for private
networks (a prompt usually appears the first time the server starts).

## 3. Create admin accounts

Artists sign up from the normal **Create an account** screen and always land in the artist app.
Admins use a separate door, **Admin sign in**, and always land in the admin portal.

Pick one way to create your first admin:

- **Invite code (recommended):** set `ADMIN_INVITE_CODE` in `server/.env` (at least 12 characters), restart the
  server, then on the login screen go to **Admin sign in, then Create an admin account** and enter the code.
  Share the code only with your team.
- **Promote an existing account:** sign up normally, then run `npm run make-admin -- you@example.com` in
  `server/`, and sign out and back in.

Later admins can also be promoted from **Members, then Make admin**.

## What it does

- **Artists and organisers:** sign up and sign in, reset a forgotten password, edit their profile, add
  projects and crew credits, browse live listings, save and apply, post opportunities (reviewed before
  they go live), and report problems.
- **Admins:** approve or reject listings, publish their own, verify or suspend members, grant admin
  access, and resolve reports.
- **Security:** passwords are hashed with bcrypt, logins use signed tokens, and every rule is enforced
  on the server, not just hidden in the screens. Suspensions and role changes apply immediately.

## Explore / What's Happening

The Explore tab is shared by the Expo Android app and browser build and reads the same live opportunity records from the Express API/MongoDB database. It includes category discovery, worldwide search across title/description/organiser/location/tags/eligibility, country filters, free-only filtering, deadline ordering, and source attribution.

Opportunity publishing has three provenance paths:

- **Admin published:** listings created by an admin are attributed to Meemos administration. Admins can publish directly.
- **Community published:** artist/organiser submissions are attributed to the community and remain pending until an admin approves them.
- **AI-assisted discovery:** an admin can paste a public announcement into the AI extraction panel, review the extracted fields, attach the original source URL, and submit it. It is marked as AI-assisted and still requires admin publication/review. AI extraction does not automatically crawl the public web or verify that an external listing is genuine; the reviewer must check the source and details.

Country is stored separately from city so listings can be discovered internationally. Existing records default to India when no country was saved. The Explore screen uses live records only; no demo opportunities are fabricated.

## Password reset emails

In development, set nothing: the reset link is printed in the API terminal. For real emails, fill in
the `SMTP_*` values in `server/.env` (any provider works: Brevo, Resend, Amazon SES, Gmail app password).
Reset links point to `APP_URL`, so set it to your website address in production.

## AI features

Create a free Gemini API key at https://aistudio.google.com/apikey, then set `GEMINI_API_KEY` in `server/.env` and restart the API. The key stays on the server and never reaches the app. The default model is `gemini-3.1-flash-lite`; you can change it with `GEMINI_MODEL`. Free-tier availability and quotas are controlled by Google and can change. Without a key the app still works, using simpler keyword matching.

- **Smart search:** type a request in your own words ("free workshop in Raipur this month"). AI turns it into
  filters, shows what it understood, and can also answer "how do I...?" questions with a button that takes you there.
- **For you:** AI ranks open listings against your roles, skills, interests and city, with a one-line reason for each.
  Results are cached for 30 minutes per member. Fill in your profile to get good matches.
- **Fill the form with AI:** when posting an opportunity, paste an announcement and AI extracts the title, dates,
  fee, eligibility and documents. The poster always reviews the fields before submitting.
- **Summaries:** the Summarise button on a listing writes a short plain-language summary, saved after the first time.

Safeguards: AI answers are validated on the server before use (unknown listing ids and cities are dropped),
listing text is treated as untrusted data, and each member has a request limit per 15 minutes. AI free-tier quotas are limited, so monitor usage and rate limits in Google AI Studio. Google states that free-tier prompts may be used to improve its products; do not send confidential or sensitive personal information through these features unless your privacy requirements allow it.

## Before launch

- Host the API (Render, Railway, Fly.io or a VPS) over HTTPS, set the same variables there, and point
  `EXPO_PUBLIC_API_URL` at it. Set `APP_URL` and `CORS_ORIGINS` to your website address.
- Use a strong `JWT_SECRET` that exists only on the server, and restrict MongoDB Atlas network access.
- Set up real SMTP, and write your privacy policy and terms.
- Website: `npx expo export -p web`, then host `dist/` on Vercel or Netlify.
- Android: `npm i -g eas-cli`, then `eas build -p android --profile preview`.

## Appearance and branding

- Light and dark appearance modes are available from **Profile → Appearance**.
- The selected appearance is persisted on the device (SecureStore on iOS/Android and local storage on web).
- Updated Meemos emblem assets are used for the in-app wordmark, launch intro, native app icon, Android adaptive icon, and web/PWA icons.
- The launch intro displays the Meemos mark and wordmark briefly before the app becomes interactive.
