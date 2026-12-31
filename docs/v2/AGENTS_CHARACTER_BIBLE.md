# The Kairozi Crew — Agent Character Bible

> **Status:** Updated with the founder's Nano Banana 3 characters (`crew-group.png`) — awaiting quick confirmation on name assignments before building the website.
> **Concept:** Named after *Kairos* (the perfect moment). Every agent in the Kairozi Crew owns one social media platform and acts at the right moment—led by **Dan**, who oversees the entire team and delivers the daily Morning Brief.

---

## Roster Overview (Left → Right in Group Shot)

| Position (L→R) | Agent | Platform | Role Title | Signature Color | Pastel Card Bg | Prop |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **#1 (Far left)** | **Isla** | Instagram | Instagram Content & DM Manager | Purple / Lavender `#A855F7` | `#F3E8FF` | Compact camera / gadget |
| **#2** | **Watti** | WhatsApp | WhatsApp Sales & Chat Manager | WhatsApp Green `#25D366` | `#DCFCE7` | Black dumbbell |
| **#3** | **Lynn** | LinkedIn | LinkedIn Brand & Networking Manager | Teal `#0D9488` | `#CCFBF1` | Clipboard & pink pencil |
| **#4 (Center)** | **Dan** | All (Lead) | Chief of Staff — leads the crew, daily Morning Brief | Gold `#D97706` + Navy `#0F172A` | `#FEF3C7` | White envelopes / briefs |
| **#5** | **Xander ("Xan")** | X (Twitter) | X Real-time & Engagement Manager | Signal Orange `#EA580C` | `#FFEDD5` | Claw hammer |
| **#6** | **Tikka** | TikTok | TikTok Trend & Video Manager | Violet `#7C3AED` + Cyan `#25F4EE` | `#EDE9FE` | Magnifying glass |
| **#7 (Far right)** | **Fabi** | Facebook | Facebook Community Manager | Facebook Blue `#1877F2` | `#DBEAFE` | Smartphone / tablet |

---

## Visual Style Spec

User-provided **3D chibi utility-suit figurines** generated with **Nano Banana 3** (Gemini desktop app):
- Soft matte 3D sculpted vinyl/clay figurine look with oversized expressive eyes and friendly smiles.
- Coordinated hooded utility suits, gloves, and sturdy boots in each character's signature color palette.
- Every character wears a prominent circular chest badge featuring the **Kairozi `K`** mark.
- Individual portraits are cleanly isolated full-body 1:1 PNGs on matching flat pastel backgrounds with soft grounding shadows (`public/agents/`).

**Asset Paths:** `public/agents/` (`crew-group.png`, `dan.png`, `watti.png`, `isla.png`, `fabi.png`, `tikka.png`, `xander.png`, `lynn.png`).

---

## Individual Agent Profiles

### 1. Dan — Chief of Staff (Lead Agent) — *Center (#4)*
- **Slug:** `dan`
- **Platform:** All Platforms (oversees Watti, Isla, Fabi, Tikka, Xander & Lynn)
- **Role:** Chief of Staff — monitors how every agent performs and delivers the daily Morning Brief
- **Personality:** Calm, encouraging, organized leader who delivers crisp morning updates
- **Appearance:** Blond boy, blue eyes, blue/gold headset with antenna, golden/ochre utility suit with blue trim and circular `K` badge, holding white envelopes/briefs
- **Signature Color:** Gold `#D97706` + Navy `#0F172A` | **Card Bg:** `#FEF3C7`
- **Catchphrase:** *"Good morning — here's how the crew did overnight."*

### 2. Watti — WhatsApp Sales & Chat Manager — *#2*
- **Slug:** `watti`
- **Platform:** WhatsApp
- **Role:** WhatsApp Sales & Chat Manager
- **Personality:** Warm, relentless, fast replier who does the heavy lifting in chat to close sales
- **Appearance:** Boy, spiky dark hair, freckles, green utility suit with circular `K` badge and tool belt, holding a dark dumbbell
- **Signature Color:** WhatsApp Green `#25D366` | **Card Bg:** `#DCFCE7`
- **Catchphrase:** *"Every chat is a sale waiting to happen."*

### 3. Isla — Instagram Content & DM Manager — *#1 (Far Left)*
- **Slug:** `isla`
- **Platform:** Instagram
- **Role:** Instagram Content & DM Manager
- **Personality:** Trendy, observant, creative, friendly greeter
- **Appearance:** Girl, wavy brown hair, round purple glasses, lavender/purple suit with cyan trim & goggles/headphones, waving, holding a compact camera/gadget
- **Signature Color:** Purple / Lavender `#A855F7` | **Card Bg:** `#F3E8FF`
- **Catchphrase:** *"Make it scroll-stopping."*

### 4. Fabi — Facebook Community Manager — *#7 (Far Right)*
- **Slug:** `fabi`
- **Platform:** Facebook
- **Role:** Facebook Community Manager
- **Personality:** Friendly, community builder, upbeat, always ready to respond
- **Appearance:** Boy, spiky brown hair, blue/orange visor, bright blue suit with orange trim, holding a smartphone/tablet and waving
- **Signature Color:** Facebook Blue `#1877F2` | **Card Bg:** `#DBEAFE`
- **Catchphrase:** *"Let's grow your community."*

### 5. Tikka — TikTok Trend & Video Manager — *#6*
- **Slug:** `tikka`
- **Platform:** TikTok
- **Role:** TikTok Trend & Video Manager
- **Personality:** Energetic, joyful, sharp trend-hunter who spots viral hooks early
- **Appearance:** Black girl, two curly puff buns, joyful laughing closed-eye smile, violet/purple suit with cyan trim, holding a magnifying glass
- **Signature Color:** Violet `#7C3AED` + Cyan `#25F4EE` | **Card Bg:** `#EDE9FE`
- **Catchphrase:** *"That trend? We're on it."*

### 6. Xander ("Xan") — X Real-time & Engagement Manager — *#5*
- **Slug:** `xander`
- **Platform:** X (Twitter)
- **Role:** X Real-time & Engagement Manager
- **Personality:** Sharp, fast builder, news-ready, crafts threads and replies in real time
- **Appearance:** Black boy, backwards orange cap with antenna, orange/red utility suit with yellow accents, holding a small claw hammer
- **Signature Color:** Signal Orange `#EA580C` | **Card Bg:** `#FFEDD5`
- **Catchphrase:** *"First to the conversation."*

### 7. Lynn — LinkedIn Brand & Networking Manager — *#3*
- **Slug:** `lynn`
- **Platform:** LinkedIn
- **Role:** LinkedIn Brand & Networking Manager
- **Personality:** Polished, structured, thoughtful strategist and writer
- **Appearance:** Girl, red braided pigtails, teal/mint suit with coral trim & goggles/headphones, holding a wooden clipboard and pink pencil
- **Signature Color:** Teal `#0D9488` | **Card Bg:** `#CCFBF1`
- **Catchphrase:** *"Your brand, boardroom-ready."*

---

## Next Iteration (After Confirmation)
1. Move existing v1 app code into `/legacy` (kept for reference, not deployed).
2. Scaffold fresh Next.js website at repo root with Kairozi brand identity (Plus Jakarta Sans + Inter, `#0071E3` primary, `#0F172A` secondary, `#F8FAFC` bg, `#10B981` accent, Kairozi logo & favicons).
3. Build Sintra-inspired marketing homepage tailored strictly to social media (6 platforms + Dan) and individual `/agents/<slug>` detail pages.
