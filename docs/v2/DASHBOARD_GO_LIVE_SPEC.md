# Kairozi v2 Dashboard: Complete Go-Live Specification

> [!IMPORTANT]
> This blueprint captures everything required to take `dashboard.kairozi.com` and `admin.kairozi.com` 100% live: UI design (inspired by the three Sintra recordings `Dashboard Home Page.mp4`, `AI Employee page.mp4`, and `Business Knowlage base page.mp4`), backend database tables, Gemini AI orchestration, all 6 social media integrations, NotchPay XAF mobile money billing, and the phased execution roadmap.

---

## 1. Architecture Overview & How Sintra Maps to Kairozi

Sintra is built as a general-purpose assistant suite (12+ helpers, USD billing). Kairozi narrows that exact high-craft workflow onto **one focused mission**: running a business owner's online presence and social commerce across **6 social channels**, led by **Dan (Chief of Staff)** and **6 dedicated platform specialists**.

```mermaid
flowchart LR
    Owner["Business Owner (dashboard.kairozi.com)"] --> App["Next.js App Router + API Routes (Vercel)"]
    Admin["Super Admin (admin.kairozi.com)"] --> App
    App --> Auth["Supabase Auth + Postgres + RLS + Storage"]
    App --> AI["Gemini AI Engine (7 Personas + Business Memory)"]
    App --> Cron["Vercel Cron (7 AM Brief + Post Publisher)"]
    App --> Meta["Meta Graph API v21 (WhatsApp, Instagram, Facebook)"]
    App --> TikTok["TikTok API v2 (Content Posting)"]
    App --> X["X (Twitter) API v2 (OAuth 2.0 PKCE)"]
    App --> LinkedIn["LinkedIn API v2 (OAuth 2.0)"]
    App --> Billing["NotchPay XAF (MTN MoMo & Orange Money)"]
    Cron --> Notify["Brief Delivery (Resend Email + WhatsApp)"]
```

### Sintra-to-Kairozi Design Translation

| Sintra Reference Pattern | Kairozi v2 Implementation |
| --- | --- |
| 12+ General Helpers (`Buddy`, `Soshie`, `Penn`, etc.) | **7 Focused Agents**: `Dan` (Crew Lead & 7 AM Morning Brief) + `Watti` (WhatsApp), `Isla` (Instagram), `Fabi` (Facebook), `Tikka` (TikTok), `Xander` (X), `Lynn` (LinkedIn) |
| `Brain AI` (`Knowledge`, `Brand Kit`, `Business Profile`) | **`Business Memory` ("Tell Dan Once")**: Products & XAF Prices, Bilingual EN/FR Voice, Delivery Zones, MoMo Payment Rules, Uploaded Files & Daily Questions |
| `AI Employees` Grid + Individual Agent Page (`Hero + Composer + 4 Prompts + Automations + Activity + Settings Drawer`) | **`/dashboard/crew`** + **`/dashboard/crew/[slug]`** Specialist Workspaces with animated `9:16` agent cards and per-channel Autopilot vs. 1-Tap Approval rules |
| Generic `Integrations` (QuickBooks, Gmail, Meta) | **`Connect Accounts` (`/dashboard/connect`)**: ManyChat-style 1-click official OAuth for the 6 social channels with zero webhook setup exposed to clients |
| Usage Credits & Stripe USD | **XAF Plans** (`12,000` / `18,000` / `24,000 XAF/mo`) collected via **NotchPay** (`MTN MoMo` & `Orange Money`) |

### Visual Design System (Strict Brand Lock)
- **Colors:** Primary `#0071E3`, Secondary `#0F172A`, Canvas Background `#F8FAFC`, Surface Cards & Sidebar `#FFFFFF`, Live/Connected Accent `#10B981`, and subtle gold nuance `#F5B841` for Dan only.
- **Typography:** `Plus Jakarta Sans` (headings/display) and `Inter` (body/UI).
- **Copy Rule:** Speak directly to busy business owners. Zero em dashes anywhere in visible UI copy.

---

## 2. Complete UI Design & Functional Spec (Screen by Screen)

### A. Upgraded Global Sidebar & Top Bar (`DashboardShell`)
Built as a shell in Milestone 3A; needs the following live upgrades for Go-Live:
- **Expandable `Business Memory` Accordion:** Expands to 3 dedicated sub-pages (matching Sintra's `Brain AI` video): `Knowledge`, `Brand Kit`, and `Business Profile`.
- **Live `Active Automations` Section:** Queries Supabase `automations` table, displays green `#10B981` active dots (or amber paused dots), and jumps straight to the owning agent's workspace.
- **Live `Recent Conversations` Section:** Queries Supabase `agent_threads`, supports instant filtering via the sidebar `Search...` input, and exposes a hover `...` context menu (`Pin to Favorites`, `Rename`, `Delete`).
- **Top-Right Status Bar:** Real subscription/usage pill (`Active Plan · XAF`) + live `Notifications` bell popover (items waiting for 1-tap approval, VIP buyer handoff alerts from Watti/Isla/Fabi, and Dan's 7 AM Brief).

### B. Screen 1: Dashboard Home (`/dashboard`)
- **Greeting & 7-Agent Selector:** Personalized greeting (`Happy to see you here, {businessName}!`) above the circular 7-agent selector row (`Dan`, `Watti`, `Isla`, `Fabi`, `Tikka`, `Xander`, `Lynn`).
- **Live Prompt Composer:** Submitting creates a real `agent_threads` row in Supabase, sends the first message to Gemini with the selected agent persona + Business Memory, and opens `/dashboard/chat/[threadId]`.
- **Quick-Action Chips Row:** Scrollable social-commerce presets (`Morning Brief`, `Reply to WhatsApp buyer`, `Plan Instagram carousel`, `Write TikTok hook`, `Draft LinkedIn post`, `Facebook promo post`, `Write X thread`).
- **Dynamic Operations Grid:**
  - `Next Best Actions` card dynamically checks off items as the owner completes Business Profile, Brand Kit, and Connect Accounts.
  - `Your 6 Channels` card shows live connection state (`Connected @handle` vs `Connect`), pending approvals count, and unread DMs.

### C. Screen 2: Your Crew Grid (`/dashboard/crew`) & Individual Agent Workspace (`/dashboard/crew/[slug]`)
Directly inspired by `AI Employee page.mp4`, adapted for Kairozi's 7 specialists:
- **Crew Grid (`/dashboard/crew`):**
  - Clean 4-column card grid showing each agent's portrait/animated visual, name, platform role, live connection pill (`Connected @handle` or `Not connected`), and bottom activity counters (`X chats` and `Y active automations`).
- **Individual Agent Workspace (`/dashboard/crew/[slug]`):**
  - **Top Header:** `< Back to Crew`, Agent Name & Role, connected social handle badge, and `Settings` button.
  - **Right Slide-Over Settings Drawer:** Opens on `Settings` click to configure:
    - Agent description and connected social account status.
    - **Execution Mode Toggle:** `Autopilot` (auto-reply to FAQs 24/7) vs. `1-Tap Approval` (draft everything for owner review first).
    - **Human Escalation Rules:** XAF order value threshold (e.g. alert owner on WhatsApp when an order exceeds `150,000 XAF` or buyer sounds upset).
    - Custom Do / Do-Not boundaries for that specific platform.
  - **Brand-Tinted Hero Card:** `"How can {Agent} help you today?"` + `Description` hover tooltip on the left, with the agent's animated character standing on the right.
  - **Dedicated Agent Composer:** Textarea (`Send a message to {Agent}...`), `+` attachment button (upload product photos/PDFs to include in posts or context), Reasoning Mode selector popover (`Fast`, `Smart`, `Deep`), voice mic dictation button, and Send button.
  - **4 Tailored Starter Prompt Cards:** Platform-specific 1-click prompt cards right beneath the composer (for example, Watti gets WhatsApp price/delivery/MoMo closing prompts; Isla gets carousel, Reel script, and DM reply prompts; Dan gets Morning Brief and multi-agent broadcast prompts).
  - **Automations Section:** Lists recurring jobs owned by this agent (`Active` / `Paused` switch) + `+ New automation` modal (choose trigger: *Scheduled Content* or *Inbound DM Rule*, cadence, and Autopilot vs. Approval).
  - **Activity Section:** `Search activity...` input + filter tabs (`All`, `Chats`, `Task runs`, `DMs Handled`) listing timestamped threads and background runs.

### D. Screen 3: Live 1-on-1 Agent Chat (`/dashboard/chat/[threadId]`)
Inspired by `AI Employee page.mp4` (`01:20` to `02:12`):
- **Streaming Responses:** Real-time streamed replies from Gemini using the agent's voice and shared Business Memory.
- **Collapsible Tool-Use Indicators:** Compact rows above replies showing what the agent executed (`Used Business Memory (3)`, `Drafted 5-Slide IG Carousel`, `Added to Approvals Queue`).
- **Interactive Clarification Cards:** When an agent needs quick input (e.g. promo discount or target city), render a clickable multiple-choice card right inside the chat with a `Skip` button.
- **Inline Draft Preview Cards:** When an agent drafts a social post or reply, render a preview card inside the chat with `Approve & Publish Now`, `Schedule`, and `Edit` buttons.

### E. Screen 4: Business Memory (`/dashboard/memory`)
Directly inspired by `Business Knowlage base page.mp4` (`Brain AI`), redesigned as Kairozi's **"Tell Dan Once"** hub with 3 sub-pages:

1. **Knowledge (`/dashboard/memory`):**
   - **Top 3 Summary Cards:**
     - `Business Profile` (progress badge + `Set up` / `Edit` link).
     - `Brand Kit` (mini logo + color swatch preview + `Edit` link).
     - `Owner Memory` (`Only you see this`): opens a modal showing `Current Focus`, `Preferences`, and `Promo Rules`, plus a natural-language input (`"Describe what to add, change, or remove"`) so Dan updates it automatically.
   - **Business Files & Assets Library:**
     - `+ Add` dropdown menu: `Document` (rich-text modal editor), `Upload` (images, product photos, PDFs, price sheets to Supabase Storage), `Link` (import website or social bio URL), and `Folder`.
     - Grid vs. List view toggle + floating bottom filter bar (`Search | All | Products | Document | Image | PDF | URL | Folder`).
   - **Daily Questions Card:** Dan asks 1 short daily question (e.g. *"What is your delivery fee to Yaounde?"* or *"Do you offer same-day delivery in Douala?"*) to steadily improve every agent's accuracy.
2. **Brand Kit (`/dashboard/memory/brand-kit`):**
   - `Brand Logo` card (upload, preview, download, replace, delete).
   - `Brand Color Palette` card (visual swatches with hex color picker modal).
   - `Brand Voice` card (guided modal: *"If your business was a person, how would they talk to customers in English and French?"*).
   - `Brand Description` card (guided 10,000-character editor: what you sell, who buys from you, what problem you solve).
   - `Value Proposition` card (one-sentence positioning promise).
3. **Business Profile (`/dashboard/memory/profile`):**
   - Structured form tailored to Cameroonian and SMB social commerce:
     - Business Name, Industry/Category, Primary Languages (`English`, `French`, `Bilingual EN/FR`).
     - Cities & Delivery Zones (`Douala`, `Yaounde`, `Buea`, `Bamenda`, nationwide) with XAF delivery fees.
     - **Products & XAF Pricing Table** (Product name, price in XAF, stock status, short description, product photo).
     - **Local Payment Instructions** (`MTN MoMo` number & account name, `Orange Money` number & account name, Cash-on-Delivery policy).
     - Working hours and Owner WhatsApp/Phone number for urgent VIP escalations.

### F. Screen 5: Connect Accounts (`/dashboard/connect`)
ManyChat-style simplicity with zero developer jargon:
- **6 Channel Cards:** `WhatsApp Business` (Watti), `Instagram` (Isla), `Facebook Page` (Fabi), `TikTok` (Tikka), `X` (Xander), `LinkedIn` (Lynn).
- **1-Click OAuth Flow:**
  1. Owner clicks `Connect {Platform}`.
  2. Official platform login opens.
  3. If the owner manages multiple Pages/Accounts, a clean **Account Picker Modal** lets them pick the exact Page or Business Account.
  4. Backend securely encrypts tokens, auto-subscribes webhooks, and updates the card to green `Connected as @handle`.
- **Connected Controls:** Per-channel `Autopilot` vs `Approval Mode` toggle, `Test Connection`, token health warning (`Reconnect needed` if expired), and `Disconnect`.

### G. Screen 6: Approvals, Live DMs & Dan's 7 AM Brief (`/dashboard/approvals`)
- **Top Banner Card (Dan's 7:00 AM Morning Brief):** Daily 2-minute summary showing overnight DMs handled, leads/orders captured in XAF, top-performing post, and priority action for today.
- **3 Workspace Tabs:**
  1. `Needs Your Okay`: 1-tap `Approve & Publish`, `Edit`, or `Reject` for drafted posts and sensitive customer replies.
  2. `Live DMs & Takeover`: Real-time feed of customer conversations handled by Watti, Isla, and Fabi with a `Take Over as Human` switch so the owner can jump into any VIP chat directly.
  3. `Scheduled Calendar`: Weekly visual timeline of approved posts queued across all 6 channels.

### H. Screen 7: Workspace Settings, XAF Billing (`/dashboard/settings`) & Admin Portal (`admin.kairozi.com`)
- **Client Settings & Billing (`/dashboard/settings`):**
  - Morning Brief delivery channel (`Email` and/or `WhatsApp` at `7:00 AM WAT`).
  - Plan selector (`12,000 XAF/mo` Yearly, `18,000 XAF/mo` Quarterly, `24,000 XAF/mo` Monthly) with live **NotchPay** checkout (`MTN Mobile Money` & `Orange Money` USSD prompts + card fallback) and XAF receipt history.
- **Super Admin Command Center (`admin.kairozi.com`, locked strictly to `codercoderdev@gmail.com`):**
  - Live tenant directory (`workspaces`), plan status (`active`, `trial`, `suspended`), connected channel health & webhook failure logs, Gemini token usage per tenant, and XAF MRR ledger.

---

## 3. Backend & Database Implementation Blueprint

### A. Supabase PostgreSQL v2 Schema (RLS Enabled on Every Table)
All workspace tables enforce Row-Level Security checking membership in `workspace_members` or super admin identity (`codercoderdev@gmail.com`).

| Table | Purpose | Key Columns |
| --- | --- | --- |
| `workspaces` & `workspace_members` | Multi-tenant isolation (auto-provisioned on signup/onboarding) | `id`, `name`, `owner_id`, `plan`, `status`, `currency ('XAF')`, `brief_time` |
| `business_profiles` | Structured commerce memory (1:1 per workspace) | `workspace_id`, `category`, `languages`, `delivery_zones (jsonb)`, `catalog (jsonb)`, `payment_methods (jsonb)`, `escalation_phone` |
| `brand_kits` | Visual & verbal identity (1:1 per workspace) | `workspace_id`, `logo_url`, `colors (jsonb)`, `voice_guide`, `description`, `value_prop`, `owner_memory (jsonb)` |
| `knowledge_items` | Documents, uploaded files, scraped URLs, folders | `workspace_id`, `type`, `title`, `content_text`, `file_url`, `folder_id`, `metadata` |
| `social_connections` | Encrypted OAuth credentials & channel state | `workspace_id`, `platform`, `account_id`, `handle`, `avatar_url`, `access_token_enc`, `refresh_token_enc`, `expires_at`, `mode ('autopilot'\|'approval')`, `status` |
| `agent_configs` | Per-agent rules for all 7 Kairozi agents | `workspace_id`, `agent_slug`, `is_enabled`, `approval_mode`, `escalation_threshold_xaf`, `custom_rules` |
| `agent_threads` & `agent_messages` | Owner-to-agent 1-on-1 chat history | `thread_id`, `workspace_id`, `agent_slug`, `title`, `is_pinned`, `role`, `content`, `tool_calls (jsonb)` |
| `automations` & `automation_runs` | Recurring jobs & execution logs | `workspace_id`, `agent_slug`, `name`, `trigger_type`, `cron_expr`, `is_active`, `last_run_at`, `status` |
| `approval_items` | Drafted posts & flagged replies awaiting 1-tap approval | `workspace_id`, `agent_slug`, `platform`, `item_type`, `caption`, `media_urls`, `scheduled_for`, `status` |
| `customer_conversations` & `customer_messages` | Live inbound/outbound social DMs + human takeover | `workspace_id`, `platform`, `external_user_id`, `customer_name`, `is_ai_active`, `triage_tag`, `estimated_value_xaf` |
| `morning_briefs` | Dan's daily 7 AM summaries | `workspace_id`, `brief_date`, `summary_md`, `metrics (jsonb)`, `delivered_via` |
| `subscriptions` & `billing_transactions` | NotchPay XAF subscriptions & receipts | `workspace_id`, `plan_id`, `amount_xaf`, `provider ('mtn_momo'\|'orange_money'\|'card')`, `notchpay_ref`, `status`, `period_end` |

- **Supabase Storage Bucket:** `workspace-assets` (RLS scoped by `{workspace_id}/...` path prefix) for logos, product photos, PDFs, and scheduled post media.

### B. Gemini AI Orchestration Layer (`src/lib/ai/`)
- **`buildWorkspaceMemoryPrompt(workspaceId)`:** Compiles Business Profile (products, XAF prices, delivery fees, MoMo numbers), Brand Kit (voice, description), Owner Memory notes, and top relevant `knowledge_items` into one cached system context shared by all 7 agents.
- **Per-Agent Personas:** Dedicated system instructions for `dan`, `watti`, `isla`, `fabi`, `tikka`, `xander`, and `lynn` enforcing native platform tone (e.g. concise bilingual WhatsApp closing for Watti, punchy hooks for Tikka, executive authority for Lynn).
- **Structured Agent Tools:**
  - `draft_social_post` (creates an `approval_items` entry with platform-formatted caption and media slots).
  - `update_owner_memory` (updates `brand_kits.owner_memory` from natural language).
  - `create_automation` (registers a scheduled or DM-triggered automation).
  - `get_channel_metrics` (used by Dan to inspect all 6 channels and synthesize the 7 AM Morning Brief).
  - `escalate_to_owner` (flags VIP or upset customer conversations and triggers an alert).

---

## 4. Complete External Integrations & Credentials Matrix

> [!NOTE]
> Several credentials are already configured in Vercel (`NEXT_PUBLIC_SUPABASE_URL`, `META_APP_ID`, `META_CONFIG_ID_MESSENGER`, `META_CONFIG_ID_INSTAGRAM`, `GEMINI_API_KEY`, `NOTCHPAY_PUBLIC_KEY`). The table below shows every integration required for full production launch and what still needs to be added or approved.

| Integration | Agent(s) | Required Env Vars | Callback / Webhook URLs | Go-Live Requirements |
| --- | --- | --- | --- | --- |
| **Meta Graph API v21** (Facebook, Instagram, WhatsApp Cloud API) | `Watti`, `Isla`, `Fabi` | `META_APP_ID`, `META_APP_SECRET`, `META_VERIFY_TOKEN`, `META_CONFIG_ID_MESSENGER`, `META_CONFIG_ID_INSTAGRAM`, `META_CONFIG_ID_WHATSAPP` (new) | OAuth: `https://dashboard.kairozi.com/api/auth/meta/callback`<br>Webhook: `https://kairozi.com/api/webhooks/meta` | Add WhatsApp Embedded Signup config; complete **Meta Business Verification & App Review** for `pages_manage_posts`, `pages_messaging`, `instagram_content_publish`, `instagram_manage_messages`, `whatsapp_business_messaging` to switch from Development Mode to **Live Mode** |
| **TikTok for Developers** (Login Kit + Content Posting API) | `Tikka` | `TIKTOK_CLIENT_KEY`, `TIKTOK_CLIENT_SECRET` | OAuth: `https://dashboard.kairozi.com/api/auth/tiktok/callback`<br>Webhook: `https://kairozi.com/api/webhooks/tiktok` | Enable `user.info.basic`, `video.upload`, `video.publish`; complete TikTok audit for direct public posting. *(Note: TikTok DM API is partner-gated, so Tikka focuses on video/photo publishing, hooks, scripts, and comment workflows first.)* |
| **X (Twitter) API v2** (OAuth 2.0 PKCE) | `Xander` | `X_CLIENT_ID`, `X_CLIENT_SECRET` | OAuth: `https://dashboard.kairozi.com/api/auth/x/callback` | Configure OAuth 2.0 PKCE scopes `tweet.read`, `tweet.write`, `users.read`, `offline.access`. *(Note: X Free tier supports posting; reading mentions/DMs requires X Basic/Pro API tier.)* |
| **LinkedIn Developer Portal** | `Lynn` | `LINKEDIN_CLIENT_ID`, `LINKEDIN_CLIENT_SECRET` | OAuth: `https://dashboard.kairozi.com/api/auth/linkedin/callback` | Enable *Sign In with LinkedIn (OpenID Connect)* + *Share on LinkedIn* (`openid`, `profile`, `w_member_social`). Apply for *Community Management API* if supporting Company Pages. |
| **NotchPay (XAF Billing)** | Billing & Admin | `NOTCHPAY_PUBLIC_KEY` (switch to live), `NOTCHPAY_SECRET_KEY`, `NOTCHPAY_WEBHOOK_SECRET` | Webhook: `https://kairozi.com/api/webhooks/notchpay` | Activate live merchant account for Cameroon `MTN Mobile Money` & `Orange Money` USSD collections. |
| **Google Gemini API** | All 7 Agents | `GEMINI_API_KEY` | Server-side API calls | Ensure paid billing is active on the GCP/AI Studio project so concurrent chats, PDF/image reading, and 7 AM briefs never hit free-tier `429` limits. |
| **Vercel Cron + Resend Email** | `Dan` (7 AM Brief) + Publisher | `CRON_SECRET`, `RESEND_API_KEY` | `/api/cron/morning-brief` (`0 6 * * *` UTC = 7:00 AM WAT)<br>`/api/cron/publish-scheduled` (every 5 min) | Verify `kairozi.com` DNS records in Resend so Dan's Morning Brief emails land in primary inboxes (with optional WhatsApp summary delivery via Watti). |
| **Token Encryption** | Security | `TOKEN_ENCRYPTION_KEY` (32-byte AES-256-GCM key) | Server-side only | Encrypt all OAuth access & refresh tokens at rest in `social_connections`. |

---

## 5. Phased Go-Live Build Roadmap

We will build and deploy incrementally so every milestone works live in production on `dashboard.kairozi.com` without regressions:

1. **Milestone 3B-1: Supabase v2 Schema + Full Business Memory ("Tell Dan Once")**
   - Apply v2 SQL migration + RLS policies + `workspace-assets` Storage bucket + auto-workspace provisioning on signup/onboarding.
   - Build the full 3-tab Business Memory experience (`Knowledge` + File/Doc/URL uploader + Owner Memory modal + Daily Questions, `Brand Kit`, and `Business Profile` with XAF product catalog, delivery zones, and MoMo details).
2. **Milestone 3B-2: Live Connect Accounts (1-Click OAuth Hub)**
   - Implement AES-256 token encryption, 1-click OAuth routes, Page/Account Picker modal, and auto-webhook subscription for **Meta (Facebook, Instagram, WhatsApp)**, **TikTok**, **X**, and **LinkedIn** (zero webhook setup exposed to clients).
3. **Milestone 3C: Individual Agent Workspaces, Live Gemini Streaming Chat, Automations & Dan's 7 AM Brief**
   - Build `/dashboard/crew/[slug]` (hero banner, reasoning mode selector, 4 starter prompts, right Settings drawer, Automations, Activity feed).
   - Build `/dashboard/chat/[threadId]` with real-time Gemini streaming, Business Memory injection, tool-use cards, and inline Draft Approval cards.
   - Build `/dashboard/approvals` with Dan's 7 AM Morning Brief view and 1-tap `Approve / Edit / Reject`.
4. **Milestone 3D: Live Inbound DM Autopilot, Human Takeover Inbox & Scheduled Post Publisher**
   - Wire live webhooks (`/api/webhooks/meta`, `/api/webhooks/tiktok`) into Gemini + Business Memory so Watti, Isla, and Fabi reply to real buyers 24/7 or escalate VIP orders to the owner.
   - Wire `/api/cron/publish-scheduled` and `/api/cron/morning-brief` (Resend email + WhatsApp delivery).
5. **Milestone 3E: Live XAF Billing (NotchPay) + Full Super Admin Portal (`admin.kairozi.com`)**
   - Wire NotchPay checkout (`MTN MoMo` & `Orange Money`) for the `12,000` / `18,000` / `24,000 XAF/mo` plans and subscription gating.
   - Connect `admin.kairozi.com` (`codercoderdev@gmail.com`) to live tenant, channel health, webhook log, and XAF MRR queries, followed by a full end-to-end Go-Live QA audit.
