# OneAccount — frontend prototype

A React + TypeScript + Vite conversion of the uploaded OneAccount HTML prototype. One responsive codebase is intended to run in browsers and be packaged as an Android app with Capacitor.

## Included prototype journey

- Fayda identity entry (fictional demo input only)
- Six-digit simulated OTP
- Consent before sample account discovery
- Three fictional sample banks and masked sample accounts
- Bank handoff explanation
- Future-phase transfer preview with review and simulated completion
- Local consent revocation

## Important prototype boundaries

This is a **frontend-only demonstration**. It has no backend, database, real Fayda connection, real OTP, bank API, payment rail, or transaction capability. The sample banks and accounts are fictional. Never enter a real FIN, OTP, bank credential, or account number. The transfer screen explicitly simulates the flow and does not move money.

A production service would require formal Fayda integration approval, participating-bank agreements and sandbox/API access, security and privacy reviews, and the relevant regulatory approvals. Do not describe the current prototype as a live integration.

## Requirements

- Node.js 20.19+ or 22.12+
- npm
- For Android packaging: Android Studio, Android SDK, and a supported JDK (use the version required by the installed Android Gradle Plugin)

## Run locally (Windows PowerShell)

```powershell
cd path\to\oneaccount-frontend
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Production web build

```powershell
npm run build
npm run preview
```

The static production output is generated in `dist/`. Deploy this directory to a static hosting provider such as Vercel, Netlify, or Cloudflare Pages. For Vercel, use build command `npm run build` and output directory `dist`.

## Android app with Capacitor

After installing dependencies and confirming the web app runs:

```powershell
npm run build
npx cap add android
npx cap sync android
npx cap open android
```

Android Studio opens the native wrapper project. Run it on an emulator or a test device. After frontend changes, use:

```powershell
npm run android:sync
```

Then rebuild/run from Android Studio. The Android project is generated locally by Capacitor and is not checked into this starter archive.

## Project structure

```text
src/
  components/Brand.tsx
  data/banks.ts
  types/index.ts
  App.tsx
  main.tsx
  styles.css
index.html
vite.config.ts
capacitor.config.ts
```

## Next development milestones

1. Review the converted screens and confirm the visual design and user journey.
2. Add accessibility, input validation, and automated UI tests.
3. Add a backend only after the demo flow and institutional integration requirements are agreed.
4. Connect approved Fayda and bank sandboxes; replace fictional records with sandbox fixtures.
5. Complete security, privacy, regulatory, and operational reviews before any real-user or real-payment pilot.
