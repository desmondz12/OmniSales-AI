# Kairozi v2 Dashboard & Admin Architecture

This document records the architecture, routing rules, security boundaries, and roadmap for Kairozi v2 (`dashboard.kairozi.com` and `admin.kairozi.com`).

## 1. Subdomain Routing Matrix

Handled by `src/middleware.ts` calling `updateSession()` in `src/lib/supabase/middleware.ts`:

| Hostname | Purpose | Unauthenticated | Authenticated (Client) | Authenticated (Super Admin) |
| --- | --- | --- | --- | --- |
| `kairozi.com` | Public marketing website | Serves `/`, `/agents/[slug]`, `/privacy` | `/dashboard` allowed; `/admin` redirects to `/dashboard` | Both `/dashboard` and `/admin` allowed |
| `dashboard.kairozi.com` | Client workspace | Redirects to `/login?redirectTo=...` | Rewrites `/` -> `/dashboard`, `/{path}` -> `/dashboard/{path}` | Same client access |
| `admin.kairozi.com` | Admin Command Center | Redirects to `/login?redirectTo=...` (`/signup` -> `/login`) | Redirected to `https://dashboard.kairozi.com/` | Rewrites `/` -> `/admin`, `/{path}` -> `/admin/{path}` |

Passthrough paths excluded from subdomain rewrites: `/api/`, `/auth/`, `/privacy`.

## 2. Authentication & Security Boundaries

- **Live Supabase Auth only** via `@supabase/ssr` (`src/lib/supabase/client.ts`, `src/lib/supabase/server.ts`, `src/lib/supabase/middleware.ts`). No demo login cookies or mock auth bypasses exist.
- **PKCE / OAuth Callback:** `src/app/auth/callback/route.ts` exchanges `code` via `exchangeCodeForSession(code)` and redirects cleanly using `x-forwarded-host`.
- **Sign Out:** `POST /api/auth/logout` signs out via Supabase server client.
- **Strict Admin Lock:** `isSuperAdminUser()` in `src/lib/constants/index.ts` restricts `/admin` and `admin.kairozi.com` strictly to `codercoderdev@gmail.com` (plus optional `ADMIN_EMAILS` env var). Enforced in both middleware and server-side inside `src/app/admin/page.tsx`.
- **Split-Screen Auth UI:** `src/components/auth/auth-split-layout.tsx` provides Sintra-inspired auth screens (`/login`, `/signup`) using the strict Kairozi 5-color palette and transparent 7-agent lineup.

## 3. Dashboard Shell & Home (Inspired by Sintra, Built for Kairozi)

- **Shell:** `src/components/dashboard/dashboard-shell.tsx`
  - Collapsible desktop sidebar (`252px` -> `70px`) and mobile slide-over drawer.
  - Workspace switcher dropdown, Notifications bell popover, Search filter input.
  - Navigation: `Home`, `Your Crew`, `Business Memory`, `Connect Accounts`, `Approvals`, and `Admin Portal` (only visible to super admin).
  - Collapsible `Active Automations` and `Recent Conversations` groups, Dan Morning Brief promo card, user profile footer with sign-out button.
- **Home:** `src/components/dashboard/dashboard-home.tsx`
  - Personalized greeting (`Happy to see you here, {businessName}!`).
  - Top-right `7/7 Agents Ready` pill popover showing XAF plans (`12,000` / `18,000` / `24,000 XAF/mo`).
  - Circular 7-agent selector row (`Dan`, `Watti`, `Isla`, `Fabi`, `Tikka`, `Xander`, `Lynn`) synced with the message composer.
  - Message composer card with quick-action chips, agent picker dropdown, and interactive starter reply preview.
  - Dismissible 3-slide Quick Start carousel with undo toast.
  - Below-the-fold operations grid (`Next best actions` + `Your 6 channels`).
- **Working Sub-Route Shells:**
  - `/dashboard/crew` (animated GIF cards for all 7 agents)
  - `/dashboard/memory` (Milestone 3B Business Memory landing)
  - `/dashboard/connect` (Milestone 3B Connect Accounts hub)
  - `/dashboard/approvals` (Milestone 3C Approvals & 7 AM Brief landing)

## 4. Brand Constraints

- Strict 5-color palette: Primary `#0071E3`, Secondary `#0F172A`, Background `#F8FAFC`, Surface `#FFFFFF`, Emerald-Teal accent `#10B981` (subtle gold `#F5B841` for Dan only).
- Zero em dashes in visible UI copy.
- Legacy v1 code remains preserved untouched in `/legacy`.

## 5. Next Milestones

- **3B:** Live Business Memory ("Tell Dan Once") Supabase persistence + real One-Click OAuth Connect Accounts (`Meta`, `WhatsApp`, `TikTok`, `X`, `LinkedIn`).
- **3C:** Live Gemini-powered 1-on-1 agent chat, persistent conversations, 1-tap approval queue, and automated 7 AM Morning Brief from Dan.
- **3D:** NotchPay live XAF checkout (MTN MoMo & Orange Money) + full Admin Portal tenant/subscription management.
