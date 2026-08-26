# MATCHD — functional prototype

React + Vite + Tailwind CSS hiring-app prototype (candidate + employer sides), originally scaffolded by Figma Make and since hand-built to match the Figma design.

## Development Server

Run `pnpm install` then `pnpm run dev` (serves on port 8443 by default; override with the `PORT` env var).

## Project Structure

- `src/main.tsx` - React entrypoint; imports `src/index.css` and mounts `src/App.tsx` into the `#root` element
- `src/App.tsx` - Pre-login flow: splash, welcome, sign up/log in, OTP, onboarding (employer + candidate variants). Mounts `EmployerApp` or `CandidateApp` once onboarding completes, based on the `role` picked on the Welcome screen.
- `src/EmployerApp.tsx` - The full employer-side app (Discover/swipe, Shortlist, Dashboard, Roles, Profile, messaging, plan tiers). Self-contained: its own chrome (StatusBar/HomeIndicator/Sheet), icons, and state.
- `src/CandidateApp.tsx` - The full candidate-side app (Discover/swipe, Dashboard/Applications, Messages, Profile). Same self-contained convention as `EmployerApp.tsx`.
- `src/assets/` - All real, in-use images and icons, organized by area:
  - `brand/` - logo mark (`logo.svg`) and the MATCHD wordmark path data (`wordmark-paths.ts`, used by `App.tsx`'s `Wordmark` component)
  - `discover/` - candidate Discover-screen icons (swipe actions, filter/sort, pin/clock/match) and the shared job-card stock photo
  - `messages/` - employer company logos shown in the candidate Messages list/chat header
  - `profile/` - the candidate profile photo and its camera-edit badge
  - `candidates/` - employer-side candidate photos (Layla, Omar, Noor, Yousef, Huda, Rami, Fatima, Khalid) used across Discover/Shortlist/Dashboard/Profile
  - Every file here is imported by at least one of the three app files above — there's no unused/reference-only asset debris. If you add a new image, drop it in the folder matching where it's used and import it directly; there's no image CDN or asset pipeline beyond Vite's default (bundled + hashed at build time).
- `src/imports/` - Raw, unedited Figma Make screen exports kept only as **design reference** (not imported by any app code — safe to ignore, safe to delete if you never need to cross-check a screen against its original Figma export again).
- `src/index.css` - Global CSS entrypoint and Tailwind CSS v4 import
- `index.html` - Vite HTML shell containing the `#root` element and loading `src/main.tsx`
- `package.json` - Project dependencies and the Vite build, development, preview, and formatting scripts
- `vite.config.ts` - Vite configuration with React, Tailwind CSS v4, and the `@` alias for `src`
- `.mise.toml` - Toolchain versions for Node.js and pnpm

## Deployment (Vercel)

This is a plain static Vite SPA — no server-side code, no API routes. On Vercel: import the repo, framework preset **Vite** (auto-detected from `package.json`), build command `pnpm run build` (or leave default), output directory `dist` (Vite's default, auto-detected). No environment variables or `vercel.json` are required. There is deliberately no Git LFS config (see `.gitattributes`) — every asset is a normal git blob, small enough (whole repo is a few MB) that LFS would only add a setup step that can silently break a deploy if it isn't enabled on the remote/CI.

## Dependencies

- Runtime: React 19 and React DOM 19
- Styling: Tailwind CSS v4 with the `@tailwindcss/vite` plugin
- Build tooling: Vite 8, TypeScript 5.7, and `@vitejs/plugin-react`
- Formatting: oxfmt

## Styling

This project uses **Tailwind CSS v4** through the `@tailwindcss/vite` plugin configured in `vite.config.ts`. `src/index.css` imports Tailwind with `@import 'tailwindcss';`. Use Tailwind utility classes directly in JSX and put global CSS or Tailwind v4 theme customization in `src/index.css`. This scaffold does not need a Tailwind config file or PostCSS config.

`src/main.tsx` imports `src/index.css`, so global font wiring belongs in `src/index.css`. Keep CSS `@import` statements first, then add any `@font-face` rules and font-family defaults there.

## Code quality

- Use double quotes for strings containing apostrophes (`"We're here to help"`), or escape them in single-quoted strings. An unescaped apostrophe in a single-quoted string breaks the build.
- Ensure JSX tags are closed and braces are balanced.
- Export components as default exports.
