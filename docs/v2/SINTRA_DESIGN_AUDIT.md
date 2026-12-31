# Sintra.ai Design Audit (Reference Only)

> **Reference only — inspiration, do not copy assets.**
> Captured from `https://sintra.ai/` and `https://sintra.ai/ai-employees/social-media-manager` at 1440px desktop width on 2026-12-31.

---

SINTRA.AI HOMEPAGE DESIGN AUDIT (1440px Desktop)
Audited URL: https://sintra.ai/ (and helper detail page https://sintra.ai/ai-employees/social-media-manager)

================================================================
1. NAVBAR (.headera)
================================================================
- Layout & Items (72px height, full-width horizontal flex bar):
  - Left: Brand wordmark "Sintra AI" (clean geometric sans-serif logo linking to /).
  - Center navigation links:
    - "Product" (dropdown trigger with downward chevron)
    - "Features" (dropdown trigger with downward chevron)
    - "Resources" (dropdown trigger with downward chevron)
    - "Pricing" (standalone link -> /pricing)
    - "Talk to sales" (standalone link -> /book-a-demo)
  - Right actions:
    - "Log in" (text link -> https://app.sintra.ai/login)
    - "Get Sintra AI" (primary dark pill CTA button -> /pricing, class .navbara__link.cta)
- Sticky / Scroll Behavior & Colors:
  - Fixed/sticky at top of viewport (`height: 72px`).
  - At `y = 0` over the light hero, sits transparent over the hero gradient with dark ink text (`#0f172a` / `#000`) and a dark navy/black pill CTA with white text.
  - On scroll down, hides off-screen upward (`.headera.is-hidden`, `y` translates to `-68.7px`).
  - On scroll up anywhere on the page, reappears as a solid white bar (`.headera.is-filled`) with dark text and dark pill CTA so it remains legible over the black sections below.
  - Dropdown Architecture: All three dropdown layers (`.navbara__drawer_dropdown`) share a single persistent morphing card container (`.navbara__rail_panel` inside `.navbara__navigation_rail_dropdown.is-open`) that animates width/height/x position with a spring curve (`200ms cubic-bezier(.34,1.35,.64,1)`) and features a gliding hover highlight (`.navbara__glide`, `160ms`, `#f0f3f7` background on light / `#ffffff0d` on dark). Each of the 12 helpers in the Product drawer has a tinted pastel square/rounded thumbnail (`.helper_drawer__item_visual`).

================================================================
2. HERO (.hero_content)
================================================================
- Left Column (~496px wide text stack, centered vertically within the 900px-tall viewport):
  - Eyebrow label: "AI EMPLOYEES FOR BUSINESS OWNERS" (uppercase, small tracked sans-serif, muted rose/slate accent).
  - H1 Headline (`width: 496px`, `height: 144px`, `font-weight: 550`): "Finally, AI that knows you and your business. Now you really can do it all."
  - Subheadline: "Your Sintra AI Employees support you in the day-to-day of running a business. So you can spend more time doing the work you enjoy the most. Not the admin you didn't sign up for."
  - Primary CTA Button: Full-width-of-column (`496px x 49px`) dark navy/ink pill button (`background: #0f172a` / `#0f172a linear-gradient(#0f172a 50%, #100c52)`), white text, label: "Get started" (with `.shine` glass-sweep hover/idle animation).
- Background:
  - Soft vertical pastel blush-pink to cool off-white/slate-gray gradient (transitioning from pale rose-pink at the top down into `#e9eef3` / neutral-150 at the bottom edge).
- AI Helper Characters Display:
  - Positioned on the right half of the hero: 4 stylized 3D astronaut-suited AI employee characters standing side-by-side as a tight horizontal group facing forward, cropped slightly on the right edge:
    1. Pink/purple suit with round glasses, pointing finger up (Milli).
    2. Bright green suit holding a dark dumbbell (Gigi).
    3. Mint/teal-green suit with orange hair, antenna helmet, holding a clipboard and pencil (Penn).
    4. Warm yellow/ochre suit peeking on the far right holding an envelope (Emmie).
  - No static card boxes behind them in the hero—they stand directly against the soft pastel gradient with subtle grounding shadows. Interactive `.hero_content_control` triggers exist on the hero media.
- Bottom of Hero (Press Logo Marquee, `.hero_marquee`):
  - Full-width horizontal auto-scrolling marquee strip of monochrome slate-gray press logos: Forbes, Business Insider, cybernews, crunchbase, FORTUNE, Rakuten, Revolut.
  - Masked on left and right edges with `5rem` linear-gradient fadeouts matching `rgba(233, 238, 243, 1)` to transparent.

================================================================
3. EVERY SUBSEQUENT SECTION IN ORDER
================================================================
Note on Visual Pacing: After the light hero and light-gray problem split, the entire main body transitions abruptly to pure black (`#000000`) for 13 consecutive dark sections (broken only by dark-slate cards, colored bento cards, and purple gradient stat banners) before ending in a dark footer.

[Hero Sub-section A] Stats Trust Banner (.ae-hero_banner, height ~474px)
- Background: Pure white (`#FFFFFF`).
- Title: "50,000 Business owners trust Sintra's AI Employees" (centered, medium weight, black/muted slate two-tone text).
- Layout: 5-column horizontal stat strip separated by subtle vertical dashed/dotted dividers (`1px` dashed `rgba(0,0,0,0.1)`).
- Content per column (line icon above large bold metric + 2-line caption):
  - Megaphone icon | `3.6M` | "Social posts published"
  - Refresh/loop icon | `4.4M` | "Tasks automated"
  - Globe icon | `1M` | "Websites edits done"
  - Envelope icon | `2.5M` | "Emails drafted"
  - Document icon | `1.9M` | "Documents created"

[Hero Sub-section B] Problem / Solution Split (.hero_tired, height 780px)
- Background: Soft cool light gray (`#E9EEF3` / `--neutral-150`).
- Layout: 2-column split.
  - Left column: Large headline "Aren't you tired of holding the whole business in your head?" + subcopy ("Sintra AI Employees are trained in their area of expertise so you don't have to be a prompt genius. Now, what used to take you 3 days gets done in 3 minutes.").
  - Right column (`.sintra-flow`): Vertical stack of white rounded interactive/animated task-flow cards (`aspect-ratio: 433 / 620`). Top state shows stressful unchecked radio-style human thoughts ("Everybody's waiting on me to get this done", "I needed to update prices on the website last week", "I can't forget about school pickup again.", "Do newsletters even work these days?", "SEO. I need to do the SEO.") transitioning into completed AI-handled green-checked action cards ("Summarized your 3 overdue tasks", "Scheduled 4 posts on Facebook", "Drafted Friday's project update", "Prepared new pricing for 5 product pages").

[Main Section 1] Section Intro Header (.section_home-lore, height ~321px)
- Background: Pure black (`#000000`).
- Layout: Centered single-column text intro.
- Title: "Find The Right AI Employee for Any Business" + centered muted white/gray paragraph explaining role-based delegation.

[Main Section 2] AI Employee 3D Card Carousel (.section_home-helpers, height 1198px)
- Background: Pure black (`#000000`).
- Layout: Horizontal centered multi-card carousel with circular dark translucent left/right navigation arrows (`<` / `>`) on the sides and edge fade curtains (`.slider_curtains`). Shows 3 prominent vertical portrait cards in the center (previous, active, next) with adjacent cards peeking from left/right (`32px` gap).
- Card Structure:
  - Tall rounded portrait card (`border-radius` ~20–24px) showing the full-body 3D astronaut character standing inside a photorealistic/stylized themed workplace scene (e.g., city skyline office for Milli, trading/strategy room for Buddy, bedroom/support desk for Cassie).
  - Below each card: Large white helper Name + Role subtitle + short 2–3 line description (clicking opens `/ai-employees/<slug>`).
- All 12 AI Employees (Names, Roles, and Pastel Swatch Colors from navbar/drawer CSS):
  1. **Soshie** — Social Media Manager (`/ai-employees/social-media-manager`, pastel pink `#FCE7F3`)
  2. **Cassie** — Customer Support Specialist (`/ai-employees/customer-service`, pastel periwinkle `#E0E8FB`)
  3. **Commet** — eCommerce Manager (`/ai-employees/website-builder`, pastel peach `#FEE4C7`)
  4. **Buddy** — Business Development Manager (`/ai-employees/business-assistant`, pastel sky blue `#DFEAF7`)
  5. **Dexter** — Data Analyst (`/ai-employees/data-analyst`, pastel warm peach `#FEE1C7`)
  6. **Emmie** — Email Marketing Specialist (`/ai-employees/email-assistant`, pastel soft yellow `#F8EDC9`)
  7. **Gigi** — Personal Growth Coach (`/ai-employees/personal-assistant`, pastel lime `#ECFCCB`)
  8. **Penn** — Copywriter (`/ai-employees/copywriter`, pastel mint `#D8F2E9`)
  9. **Scouty** — Recruiter (`/ai-employees/recruiter`, pastel aqua `#D4F5EC`)
  10. **Milli** — Sales Manager (`/ai-employees/sales-agent`, pastel rose `#FFE4E6`)
  11. **Seomi** — SEO Specialist (`/ai-employees/seo-agent`, pastel chartreuse `#EDF3C8`)
  12. **Vizzy** — Virtual Assistant (`/ai-employees/virtual-assistant`, pastel amber cream `#FBEED0`)

[Main Section 3] Automation Bento Showcase (.section_home-automations, height ~2347px)
- Background: Pure black (`#000000`) with a top atmospheric wide-angle photo of a real wooden desk and human hands typing alongside miniature 3D Sintra figurines (Buddy, Commet, Gigi) fading smoothly into black.
- Title: "Employ AI staff to automate work. Even while you sleep." + centered muted gray paragraph.
- Layout: 2-row Asymmetric Bento Grid (`.home-automations_grid`):
  - Row 1 (Full-width purple/violet gradient card, `.is-soshie`): Left text ("Soshie, schedule social media posts for me" + description); Right visual showing an iPhone "Review posts" social-feed preview mockup with 3D Soshie standing beside it holding a phone.
  - Row 2 Left (Vibrant royal blue card, `.is-cassie`): "Cassie, check my Facebook comments" + description + embedded comment-reply UI visual.
  - Row 2 Right (Warm golden amber/orange card, `.is-vizzy`): "Vizzy, help me prepare for today's meetings" + description + daily summary/calendar UI visual.

[Main Section 4] Interactive 4-Step Setup (.section_home-how-it-works, height 4040px)
- Background: Pure black (`#000000`).
- Title: "From setup to value in minutes" + subcopy.
- Layout: Tall sticky scroll / click-driven 2-column split:
  - Left column: Centered iPhone mockup displaying contextual UI screens (e.g., onboarding profile cards, "Connect Facebook & Instagram to Sintra" on Step 2, proactive idea cards from Penn & Cassie on Step 4).
  - Right column: 4 numbered vertical step items (`.how-it-works-phone_dropdown`) separated by thin horizontal dividers. Active step expands with smooth `max-height`/`opacity`/`font-size` transition to reveal body copy; inactive steps dim to `opacity: 0.75` and collapse their paragraph:
    1. "1 Share how your business works" (expanded default: "Add your brand context, workflows, and goals once...")
    2. "2 Connect your tools and systems"
    3. "3 Define rules and success criteria"
    4. "4 Sit back while AI employees do the work"

[Main Section 5] Global / Multilingual Showcase (.section_home-present, height ~1125px)
- Background: Pure black (`#000000`) with subtle dark-purple ambient glow behind the phone.
- Layout: 2-column split.
  - Left: Angled iPhone mockup showing Soshie (purple avatar badge, "Your Social Media Manager") chatting inside a multilingual workspace.
  - Right: "Work globally with no extra effort." + subcopy highlighting "Speaks in 100+ languages" across Italian, German, Spanish, and French workflows.

[Main Section 6] Brain AI / Mindmap Section (.section_home-brain, height ~1045px)
- Background: Pure black (`#000000`).
- Title: "They learn your business. Just like real workers." + 2-paragraph centered description.
- Visual: Large central interactive-style MindMap / node-graph UI diagram on dark/glowing surface showing business context nodes (documents, tone of voice, brand guidelines, values) feeding into AI employees.

[Main Section 7] Integrations Hub (.section_home-integrations, height ~1018px)
- Background: Pure black (`#000000`).
- Title: "Integrates with your favorite tools." + subcopy.
- Layout: Centered iPhone app mockup flanked symmetrically by floating dark rounded-square app icon tiles (Facebook, Instagram, Google Calendar, Gmail, Notion, LinkedIn, etc.) connected via faint lines/orbital layout.

[Main Section 8] Multiple Workspaces (.section_home-workspaces, height ~1234px)
- Background: Pure black (`#000000`).
- Title: "Multiple workspaces. One team with different AI agents as employees."
- Layout: Large centered dark laptop mockup displaying the Sintra workspace switcher/dashboard UI, followed below by a 2-column feature breakdown:
  - Left: "Unlimited profiles"
  - Right: "Share workspace with the team"

[Main Section 9] Benefits Bento Grid (.section_home-benefits, height ~1488px)
- Background: Pure black (`#000000`).
- Title: "The benefits of hiring AI helpers" + 2-line intro copy.
- Layout: 5 dark charcoal cards (`#141414` / `#18181b` with subtle `1px` dark border and rounded corners ~20px) arranged in a 3-over-2 grid:
  - Top row (3 equal columns, each with title, body copy, and an embedded mini light-UI widget illustration at the bottom):
    1. "Consistent execution, every time" (file-upload dropzone + brand logo chips widget)
    2. "Faster decisions, less friction" (stacked Q&A preference prompt card widget)
    3. "Predictable output without management overhead" (activity log pills: Created/Scheduled/Published with Approve/View buttons)
  - Bottom row (2 equal wider columns):
    4. "More room for creative and strategic thinking" (mini metric/chart UI pill)
    5. "Objective decisions without personal bias" (Brand tone Memory item + Created a custom post card)

[Main Section 10] Scale & Proof Banner (.section_comparison-data, height ~753px)
- Background: Full-width rounded dark purple radial-gradient container (`radial-gradient(69.43% 136.03% at 50% 0%, #5D2985 0%, #10061A 100%)`).
- Title: "Built on real work, proven at scale." + 1-line subtitle.
- Layout: 4 translucent purple glass cards (`rgba(255,255,255,0.06)`-style fill, thin light-purple border, ~16px radius) in a single row:
  - "More than" / `100M+` / "prompts processed in 2025"
  - "More than" / `600K+` / "accounts managed overall"
  - "Active across" / `50+` / "countries in 2025"
  - "Available" / `24/7` / "on web and mobile"
- Bottom CTA: Centered bright blue pill button (`#3B82F6` style) reading "Automate your business!".

[Main Section 11] Testimonials Masonry (.section_home-testimonials, height ~2620px)
- Background: Pure black (`#000000`).
- Title: "AI workers of the month, every month." + subcopy ("Trusted by 40,000+ entrepreneurs across 100+ countries...").
- Layout: 3-column masonry grid containing 45 dark charcoal review cards (`~#121212`).
  - Each card shows: bold white review title, colored circular user-initials avatar badge in top-right (e.g., `C`, `OZ`, `B`, `NA`), 5 golden-yellow star icons, multi-line body quote, and muted footer metadata (`Date • Reviewer Name • Country`).
  - Bottom control: Floating dark pill bar centered below the masonry grid containing 3 overlapping user headshots + "40,000+ business owners use Sintra" | "View more (+)" | "View less (-)" toggles.

[Main Section 12] Competitor Comparison Matrix (.section_home-comparison, height ~1339px)
- Background: Pure black (`#000000`).
- Title: "How we compare" (centered white H2).
- Layout: 5-column dark comparison table across 11 horizontal feature rows (`border-radius: 12–16px` subtle dark row bars):
  - Columns: Feature Label | **Sintra** (highlighted vibrant blue `#3B82F6` vertical column extending above and below the rows, with a 3D mascot waving on top of the column header and a white pill "Get Sintra" CTA button at the bottom) | **ChatGPT** | **Claude** | **Lindy** | **MARBLISM**.
  - Checkmarks: White checkmarks inside Sintra's blue column (11/11); green checkmarks / red X icons in competitor columns across:
    1. Highly trained on top profiles (Sintra only)
    2. Posts automatically to platforms (Sintra only)
    3. Personalized to your brand (Sintra only)
    4. Built for teams (Sintra, Lindy, Marblism)
    5. Meeting Note-Taking (Sintra, Lindy, Marblism)
    6. SEO Optimization (Sintra, ChatGPT, Claude)
    7. Marketing Plan Creation (Sintra, ChatGPT, Claude)
    8. Automated Copywriting (Sintra, ChatGPT, Claude, Marblism)
    9. Business Analysis (Sintra, ChatGPT, Claude)
    10. Sales Script Creation (Sintra, ChatGPT, Claude, Marblism)
    11. Image Generation (Sintra, ChatGPT, Claude)

[Main Section 13] Partner / Press Logos Strip (.section_home-logos, height ~281px)
- Background: Pure black (`#000000`).
- Title: "Trusted by leading teams worldwide" (small centered white/gray label).
- Layout: Single horizontal row of 6 monochrome white/gray logos: Forbes, Business Insider, crunchbase, Rakuten, Revolut, FORTUNE.

[Main Section 14] Pricing Teaser (.section_pr4-hero, height ~633px)
- Background: Pure black (`#000000`).
- Title: "Get Sintra Today" (centered large white H2).
- Layout: 3 interactive selectable radio-card columns side-by-side (`width ~283.5px` each at container scale):
  1. **Monthly plan** ("For steady monthly growth") — strikethrough `$97`, bold `$48.50 /mo`, "Total: $97 $48.50 for 1 month", red pill `Save 50%`.
  2. **Yearly plan** (default `.is-selected` — taller highlighted card with bright blue `#3B82F6` top tab badge reading "Most Popular", `#3B82F6` border, and glowing blue radio circle) ("For achieving long-term business goals") — strikethrough `$52`, bold `$15.60 /mo`, "Total: $468 $187.20 for 12 months", red pill `Save 70%`.
  3. **Quarterly plan** ("For hitting your quarter goals") — strikethrough `$59`, bold `$23.60 /mo`, "Total: $177 $70.8 for 3 months", red pill `Save 60%`.
- Card styling: Dark slate gradient (`linear-gradient(180deg, rgba(59, 130, 246, 0.25) 0%, rgba(59, 130, 246, 0) 100%), #303030`), white text.
- Below cards: Centered bright blue pill CTA "Get Sintra" + blue shield micro-line "14-day money-back guarantee".

[Main Section 15] Final CTA (.section_home-cta, height ~860px)
- Background: Pure black (`#000000`).
- Layout: Asymmetric 2-column split.
  - Left column: Oversized white display headline "Your new AI digital workers team with infinite knowledge." + subcopy "AI for business has never been this personal. Hire your new team - work less, but do more." + "Get Sintra" pill CTA.
  - Right column: Realistic photo/mockup of a hand holding an iPhone displaying the Sintra mobile app ("Swipe through new daily ideas", "Improve results with Brain AI", "Stay on track" with 3D Buddy mascot).

[Main Section 16] FAQ Accordion (.section_home-faq, height ~1579px)
- Background: Pure black (`#000000`).
- Layout: 2-column split.
  - Left column: Heading "AI Employee FAQs. Let's clear things up." + 2 short paragraphs mentioning Cassie is available 24/7.
  - Right column: 6 vertical accordion items separated by subtle `1px` dark horizontal lines with chevron icons (`v` / `^`). Item 1 ("What is AI employee?") starts expanded; answers use `rgba(255, 255, 255, 0.6)` text with underlined white links:
    1. "What is AI employee?"
    2. "Is there a money-back guarantee?"
    3. "Can I invite my team to use Sintra?"
    4. "What can I use Sintra's AI employees for?"
    5. "How to use Sintra's AI employees?"
    6. "Can AI employees replace human employees?"

[Footer] (.footera, height ~1314px)
- Top Welcome Gift Banner (`.footera_email-wrap`, `width: 920px` inside container, `height: 122px`, rounded ~20px):
  - Vibrant purple gradient (`linear-gradient(180deg, rgba(109, 68, 204, 0.00) 55.78%, #6D44CC 100%), radial-gradient(3417.04% 301.78% at 38.24% -119.83%, #9B70FF 0%, #6D44CC 100%)`) with decorative star/sparkle masks.
  - 3D helper (Soshie) holding a purple gift box peeking above the top edge.
  - White title "Want a welcome gift?" + inline dark translucent email input ("Email address") + light-slate square submit button (`.footera_email-submit`, `rgb(248, 250, 252)`, `border-radius: 0.75rem`, arrow icon).
- Main Footer Grid (`.footera_content`, dark black background):
  - Left intro column: White "Sintra AI" wordmark + "Download on the App Store" and "GET IT ON Google Play" dark outlined badges.
  - 8 Link Columns (`.footera_menu` -> `.footera_column` items):
    1. **Product**: Pricing, Log in, Talk to sales
    2. **AI employees**: What is an AI employee?, Social media manager, Sales manager, Website builder, Data analyst, Executive assistant, Email marketer, SEO specialist, Growth coach, Copywriter, Recruiter, Business stategist, Customer support
    3. **Resources**: Blog, Case studies, Help & guides, Summer edition 2026, Aesthetic bio maker, Comment generator, Discord bio maker
    4. **Solutions**: AI agents, AI chatbots, All-in-one AI platform, AI for small business, AI teammates, AI marketing team, AI sales team, AI workflow automation, No-code AI agent builder
    5. **Features**: Brain AI, Integrations
    6. **Company**: About, Founder Bio, Reviews, Careers, Affiliate program, AI Information
    7. **Legal**: Terms & conditions, Privacy policy, Refund policy, Money-back guarantee, Fair use policy, Other policies, Consent Preferences
    8. **Compare**: Sintra AI alternatives, Sintra AI vs ChatGPT Dots, Sintra AI vs Grok Bot
- Bottom Row: Social icon links (including TikTok `#808081`), full-width decorative squiggle image (`edition_squiggle`), and monospace uppercase legal line (`Copyright © 2026 PlayOS, Inc. All rights reserved`, `opa-30 mono`).

================================================================
4. GLOBAL STYLE & DESIGN TOKENS
================================================================
- Background Colors:
  - Hero top: Soft blush-pink to cool neutral gradient (`--neutral-150` / `#E9EEF3` at bottom).
  - Stats banner: Pure white `#FFFFFF`.
  - Problem split: Cool light slate-gray `#E9EEF3`.
  - Main body & footer: Pure black `#000000`.
  - Elevated dark cards: Dark charcoal `#121212`–`#18181B` and pricing slate `#303030`.
  - Purple accents/banners: Radial gradient `#5D2985` -> `#10061A` (scale stats) and `#9B70FF` -> `#6D44CC` (welcome gift banner).
- Primary Accent & Ink Colors (extracted from inline CSS tokens):
  - Primary Ink (light surfaces): `#0F172A` (`--st-ink`) and `#000000`
  - Slate Text / Muted: `#334155` (`--st-text`), `#64748B` (`--st-muted`), `#737373`, `#8A8A8A`, `#9A9797`
  - Dark-surface Muted White: `rgba(255, 255, 255, 0.6)` / `0.7`
  - Primary Navy CTA Fill: `#0F172A` with `linear-gradient(#0F172A 50%, #100C52)` (`--st-primary-bg`), hover `#1E293B` (`#1D1873` bottom)
  - Electric Blue Accent (Pricing selected state, Compare column, Secondary CTAs): `#3B82F6`
  - Indigo Focus / Accent: `#6B6EF2` (`--st-focus`) / `#4D65FF`
  - Helper Accent Card Fills: Purple (Soshie), Royal Blue (Cassie), Warm Amber/Orange (Vizzy), plus 12 pastel drawer tints (`#FCE7F3`, `#E0E8FB`, `#FEE4C7`, `#DFEAF7`, `#FEE1C7`, `#F8EDC9`, `#ECFCCB`, `#D8F2E9`, `#D4F5EC`, `#FFE4E6`, `#EDF3C8`, `#FBEED0`).
- Font Families (extracted from inline style blocks):
  - Primary UI & Hero (`h1`, `h2`, `h3`, `body`): `"DMSans Variable", DMSans, Arial, sans-serif` (with `font-feature-settings: "salt" on`, `font-weight: 550` on hero headings, `16px` base `html` font-size, `1.2` heading / `1.5` body `line-height`).
  - Additional loaded brand/display fonts in `<style>` tags: `GTWalsheim` (300/400/500/700), `Montserrat`, `Noto Sans`, `Wonder Kids` (`.font--wonder`), and `Dmmono` / `"DM Mono", monospace` (footer copyright).
- Border Radii:
  - Buttons / Pills: `9999px` (full pill on main CTAs like "Get started", "Get Sintra AI", "Get Sintra") and `14px` / `0.75rem` (`12px`) on square/compact action buttons and form controls.
  - Cards & Banners: `16px`–`24px` (carousel portraits, bento cards, testimonials, pricing options, consent/promo cards).
  - Dropdown glide highlight: `8px`.
- Shadows & Borders:
  - Subtle elevation shadow `.shadow-md`: `0 4px 8px 0 rgba(15, 23, 42, 0.10)`.
  - Tactile 3D-ish light input/tile button (`.todo_button`, `.footera_email-submit`): `box-shadow: rgb(255, 255, 255) 0px 1.5px inset, rgb(233, 238, 243) 0px -1.5px inset, rgba(51, 65, 85, 0.25) 0px 0px 1.5px` / `rgba(0, 36, 123, 0.15) 0px -0.1875rem inset` with `1px solid #D0D8EC`.
  - Dark cards rely on subtle `1px solid rgba(255,255,255,0.08–0.12)` borders rather than heavy drop shadows.
- Typical Spacing:
  - Centered container widths: ~`1000px` (`--` `.container-large`) and ~`898.5px` (`.container-medium`, `50.75px` side margin on 1000px inner canvas / centered with generous side gutters on 1440px).
  - Generous vertical section rhythm: `80px`–`140px+` section padding (`padding-section-large`), `32px` grid/carousel gaps (`margin-right: 32px` on slider items).

================================================================
5. CHARACTER / AVATAR STYLE
================================================================
- Medium & Aesthetic: Pixar-like stylized 3D clay/matte-plastic rendered mascots with oversized expressive heads, big glossy eyes, clean rounded proportions, and friendly human-like expressions.
- Wardrobe: Every AI employee wears a signature retro-futuristic astronaut/space-suit jumpsuit and open-visor helmet in their dedicated signature color palette, featuring a circular chest badge with the Sintra `"in"` monogram mark.
- Props & Pose: Characters hold role-specific props (e.g., Penn holds a clipboard & pencil, Gigi holds a dumbbell, Emmie holds an envelope, Soshie holds a smartphone, Dexter holds charts/tablets).
- Framing & Backgrounds:
  - Hero: Full-body characters standing side-by-side directly on the pastel gradient (no box behind them).
  - Helper Carousel: Full-body 3D renders placed inside realistic/atmospheric 3D workplace rooms (city office, server/data room, studio) framed in tall vertical rounded cards.
  - Teammate / Drawer Thumbnails: Bust-up portraits centered inside soft solid pastel square/rounded backgrounds (`#FCE7F3`, `#DFEAF7`, `#FEE1C7`, etc.).
  - Comparison / Gift Banner: Half-body/bust 3D characters overlapping and peeking over the top edges of UI containers to break card boundaries.

================================================================
6. NOTABLE INTERACTIONS & ANIMATIONS
================================================================
- Navbar Smart Hide/Reveal & Morphing Rail: Hides on downward scroll (`.is-hidden`), reveals with solid white background on upward scroll (`.is-filled`). Hovering `Product`/`Features`/`Resources` opens a single shared morphing dropdown card with bounce easing (`200ms cubic-bezier(.34,1.35,.64,1)`) and a sliding row-highlight pill (`.navbara__glide`, `160ms`).
- Button Shine & Micro-interactions: `.shine` sweeps a skewed translucent white highlight (`linear-gradient(105deg, ...)`) across primary CTA buttons every `6s`; `.aff_button` shifts its arrow SVG `translateX(2px)` over `300ms` on hover.
- Hero Press Logo Marquee: Continuous horizontal auto-scroll with `5rem` edge gradient masks.
- Interactive "How It Works" Phone Stepper: Clicking (or scrolling through) Steps 1–4 toggles `.active` class on `.how-it-works-phone_dropdown`, smoothly animating `max-height`, `opacity` (`0.75` -> `1`), and heading `font-size`, while syncing the adjacent iPhone screen state (verified clicking Step 2 switched the screen to "Connect Facebook & Instagram to Sintra").
- Helper Carousel: Multi-card horizontal slider with `.slider_item--prev` / `--active` / `--next` / `--second_next` state classes, left/right circular arrows, and edge fade curtains.
- Pricing Plan Radio Cards: 3 mutually exclusive dark cards (`.pr4-hero_plan-option`) toggling `.is-selected` with a bright `#3B82F6` radio ring and border highlight.
- Testimonials Expansion & FAQ Accordions: Pill control ("View more +" / "View less -") controls visible masonry cards; FAQ rows expand/collapse smoothly in place.

================================================================
7. HELPER DETAIL PAGE AUDIT: SOSHIE (/ai-employees/social-media-manager)
================================================================
Unlike the dark-mode homepage body, Soshie's dedicated page uses a crisp light editorial theme (white, soft rose-pink, and cool light gray `#E9EEF3` alternating sections) with the exact same sticky `.headera` and dark `.footera`:
1. Hero (`.ae-hero`, 900px): Soft white-to-pink radial glow at bottom-right. Left column has pink eyebrow "Meet Soshie:", bold H1 ("This AI Employee manages social media for 50K business owners"), 3 pink-checkmark benefit bullets, dark pill "See pricing" CTA, and a mini horizontal overlapping cluster of all 12 helper circular avatars ("Soshie is part of an AI team and is included in all Sintra AI Plans."). Right side shows bust-up 3D Soshie waving beside floating 3D social app icons (Facebook, YouTube, TikTok, Instagram) and dotted halftone graphics. Bottom strip displays a 4-stat marquee (`253K Accounts`, `3.6M Posts`, `786M Views`, `11.1M Interactions`).
2. Direction / Chat Split (`.ae-handle`, 770px): Light cool-gray background; left headline "You handle the direction, Soshie handles the posting" + copy, right clean iPhone chat mockup fading into the bottom edge.
3. Brain AI Context Grid (`.ae-remember`, 1135px): "Powered by [Brain AI] — No need to explain, Soshie remembers you." showcasing connected context cards (Business website, Services, Pricing, Facebook insights, Trustpilot, Photos).
4. Automation Feature Accordion (`.ae-automates`, 1031px): Light gray 2-column split. Left 4-item accordion ("Learns your business" expanded by default with `-` icon, plus "Schedules social posts", "Writes quality content", "Generates images and videos", "Improves with feedback"); right pastel lavender-pink card showing a floating "Your Brand Kit" UI widget (Logo, color swatches, Brand Voice card).
5. Mid-page Risk-Free CTA (`.ae-cta`, 556px): Centered "Try Soshie risk-free for 2 weeks" + money-back copy + "See pricing" CTA.
6. Testimonial Quote (`.pricing-words`, 1126px): "In their own words — It's like adding 12 extra people to your team." with featured quote card + "Show more" control.
7. Teammates 3-Card Grid (`.ae-teammates`, 791px): Light gray section titled "Meet Soshie's AI marketing teammates" with 3 white rounded cards side-by-side (`Penn` on pastel mint, `Buddy` on pastel blue, `Dexter` on pastel peach), each showing a bust-up 3D portrait inside a rounded pastel square + name, colored role label, and 2-line description.
8. Interactions Showcase (`.ae-interactions`, 773px) & Light FAQ (`.ae-faq`, 1207px): Soft gray 7-item FAQ card ("Answers to FAQs about Soshie and Sintra AI") with `+` expand icons, followed by a closing `.ae-cta` banner and the standard dark `.footera`.
