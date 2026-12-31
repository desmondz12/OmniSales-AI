export type AgentSlug =
  | "dan"
  | "watti"
  | "isla"
  | "fabi"
  | "tikka"
  | "xander"
  | "lynn";

export interface AgentProfile {
  slug: AgentSlug;
  name: string;
  nickname?: string;
  isLead?: boolean;
  platform: string;
  platformShort: string;
  role: string;
  catchphrase: string;
  shortDesc: string;
  heroHeadline: string;
  heroBullets: [string, string, string];
  image: string;
  accentColor: string;
  pastelBg: string;
  darkCardGradient: string;
  badgeTextColor: string;
  stats: Array<{ value: string; label: string }>;
  chatExample: {
    userMessage: string;
    agentReply: string;
    actionBadge: string;
  };
  automations: Array<{
    title: string;
    description: string;
  }>;
  contextCards: Array<{
    label: string;
    detail: string;
  }>;
  faq: Array<{
    q: string;
    a: string;
  }>;
}

export const KAIROZI_CREW: AgentProfile[] = [
  {
    slug: "dan",
    name: "Dan",
    isLead: true,
    platform: "All 6 Social Channels",
    platformShort: "Chief of Staff",
    role: "Chief of Staff & Morning Brief Lead",
    catchphrase: "Good morning — here's how the crew did overnight.",
    shortDesc:
      "Oversees all 6 social media agents, audits their performance, and sends you one crisp Morning Brief every day.",
    heroHeadline:
      "Your AI Chief of Staff who runs your entire social crew and briefs you every morning.",
    heroBullets: [
      "Checks how Watti, Isla, Fabi, Tikka, Xander & Lynn performed overnight",
      "Delivers one daily Morning Brief with wins, leads, and actions waiting",
      "Routes brand updates and campaign goals to every agent at once",
    ],
    image: "/agents/dan.png",
    accentColor: "#D97706",
    pastelBg: "#FEF3C7",
    darkCardGradient: "from-amber-500/30 via-slate-900 to-slate-950",
    badgeTextColor: "#B45309",
    stats: [
      { value: "7:00 AM", label: "Daily Morning Brief" },
      { value: "6", label: "Social Agents Managed" },
      { value: "100%", label: "Cross-Channel Visibility" },
      { value: "< 2 min", label: "Executive Daily Sync" },
    ],
    chatExample: {
      userMessage: "Dan, how did the crew do last night?",
      agentReply:
        "Good morning! Overnight Watti closed 4 WhatsApp orders, Isla published your carousel (2.4K saves), Tikka spotted a rising audio trend, and Lynn booked 2 B2B calls. Want me to approve today's 6 scheduled posts?",
      actionBadge: "Morning Brief Ready • 6/6 Agents Active",
    },
    automations: [
      {
        title: "Morning Brief every day at 7 AM",
        description:
          "Dan reviews every DM, comment, post, and lead across WhatsApp, Instagram, Facebook, TikTok, X, and LinkedIn and hands you a 60-second executive digest.",
      },
      {
        title: "Monitors agent health & response times",
        description:
          "Spots stalled threads, flags VIP buyers who need a human touch, and keeps every agent aligned with your brand tone.",
      },
      {
        title: "One instruction, six platforms updated",
        description:
          "Tell Dan about a new promo or product launch once—he briefs all six specialist agents with tailored angles for their platform.",
      },
      {
        title: "Weekly growth & revenue scorecards",
        description:
          "Tracks which social channels actually drive conversations and revenue so you double down on what works.",
      },
    ],
    contextCards: [
      { label: "Brand Voice", detail: "Tone, guardrails & offers synced to all 6 agents" },
      { label: "Campaign Calendar", detail: "Launches, promos & weekly goals" },
      { label: "Crew Telemetry", detail: "Live reply speed & conversion tracking" },
      { label: "VIP Escalations", detail: "High-value leads flagged immediately" },
    ],
    faq: [
      {
        q: "How does Dan coordinate with the other 6 agents?",
        a: "Dan sits above Watti, Isla, Fabi, Tikka, Xander, and Lynn in your shared Kairozi workspace. Whenever you update a goal or ask for status, Dan reads their live activity and syncs instructions across all six.",
      },
      {
        q: "What is inside Dan's Morning Brief?",
        a: "Overnight DMs handled, top-performing posts, hot leads waiting for follow-up, pending approvals, and one recommended focus for the day.",
      },
    ],
  },
  {
    slug: "watti",
    name: "Watti",
    platform: "WhatsApp",
    platformShort: "WhatsApp",
    role: "WhatsApp Sales & Chat Manager",
    catchphrase: "Every chat is a sale waiting to happen.",
    shortDesc:
      "Replies to WhatsApp buyers in seconds, answers product questions, follows up on quiet chats, and closes orders 24/7.",
    heroHeadline:
      "Your dedicated WhatsApp AI agent who turns incoming chats into closed sales 24/7.",
    heroBullets: [
      "Instant human-sounding replies to every WhatsApp inquiry day and night",
      "Qualifies buyers, shares pricing & product details, and sends payment links",
      "Follows up automatically with customers who went quiet before paying",
    ],
    image: "/agents/watti.png",
    accentColor: "#25D366",
    pastelBg: "#DCFCE7",
    darkCardGradient: "from-emerald-500/30 via-slate-900 to-slate-950",
    badgeTextColor: "#15803D",
    stats: [
      { value: "< 5s", label: "Average Reply Time" },
      { value: "24/7", label: "Always-On Chat Sales" },
      { value: "3.2x", label: "Faster Lead Conversion" },
      { value: "0", label: "Missed WhatsApp DMs" },
    ],
    chatExample: {
      userMessage: "Watti, follow up with everyone who asked for prices yesterday.",
      agentReply:
        "On it! I found 11 warm WhatsApp chats from yesterday without a confirmed order. I've drafted personalized check-ins with their exact requested items—ready to send?",
      actionBadge: "11 Warm Leads Queued • WhatsApp Business",
    },
    automations: [
      {
        title: "Instant WhatsApp DM replies",
        description:
          "Greets every new message naturally in your brand voice, answers FAQs, and shares catalog details without making customers wait.",
      },
      {
        title: "Smart cart & quote follow-ups",
        description:
          "Detects when a buyer stops replying mid-conversation and sends a friendly nudge at the exact right moment.",
      },
      {
        title: "Seamless human handoff",
        description:
          "Tags complex negotiations or custom bulk orders and alerts Dan and your team with a full chat summary.",
      },
      {
        title: "Broadcast & status campaign drafts",
        description:
          "Prepares high-converting WhatsApp Status updates and opt-in customer announcements for launches and restocks.",
      },
    ],
    contextCards: [
      { label: "Product Catalog", detail: "Prices, stock & delivery options" },
      { label: "Sales Playbook", detail: "Objection handling & closing scripts" },
      { label: "Customer History", detail: "Past orders & preferences remembered" },
      { label: "Escalation Rules", detail: "When to loop in a human closer" },
    ],
    faq: [
      {
        q: "Does Watti sound robotic on WhatsApp?",
        a: "No. Watti learns your real tone, greetings, and phrasing so customers feel like they are texting your best sales rep.",
      },
      {
        q: "Can I jump into a WhatsApp chat anytime?",
        a: "Yes—you can take over any thread in one click, and Watti pauses automatically on that conversation until you hand it back.",
      },
    ],
  },
  {
    slug: "isla",
    name: "Isla",
    platform: "Instagram",
    platformShort: "Instagram",
    role: "Instagram Content & DM Manager",
    catchphrase: "Make it scroll-stopping.",
    shortDesc:
      "Plans your Instagram grid, writes high-save captions, replies to DMs & story mentions, and converts comments into leads.",
    heroHeadline:
      "Your dedicated Instagram AI agent who plans posts, replies to DMs, and grows your brand.",
    heroBullets: [
      "Creates scroll-stopping carousels, Reel scripts, and on-brand captions",
      "Auto-replies to Instagram DMs, story replies, and comment triggers",
      "Schedules posts at peak engagement windows and tracks saves & reach",
    ],
    image: "/agents/isla.png",
    accentColor: "#A855F7",
    pastelBg: "#F3E8FF",
    darkCardGradient: "from-purple-500/35 via-fuchsia-950/60 to-slate-950",
    badgeTextColor: "#7E22CE",
    stats: [
      { value: "4x", label: "Consistent Weekly Posts" },
      { value: "100%", label: "Comments & DMs Replied" },
      { value: "2.8x", label: "Higher Story Engagement" },
      { value: "24/7", label: "DM Lead Capture" },
    ],
    chatExample: {
      userMessage: "Isla, plan 4 Instagram posts for this week's drop and answer new DMs.",
      agentReply:
        "Done! I queued 2 carousels, 1 Reel script, and 1 Story sequence tailored to your aesthetic, plus replied to 19 DMs asking for the launch link.",
      actionBadge: "4 Posts Scheduled • 19 DMs Answered",
    },
    automations: [
      {
        title: "Content calendar & carousel planning",
        description:
          "Maps out your weekly Instagram feed with hooks, slide-by-slide copy, hashtags, and optimal posting times.",
      },
      {
        title: "Comment-to-DM lead capture",
        description:
          "When followers comment a keyword like 'PRICE' or 'LINK', Isla replies publicly and slides into their DMs instantly.",
      },
      {
        title: "Story mention & DM inbox zero",
        description:
          "Thanks customers who tag you in Stories and answers product questions inside Instagram Direct automatically.",
      },
      {
        title: "Brand aesthetic memory",
        description:
          "Remembers your brand colors, visual style, and favorite call-to-actions so every post feels unmistakably yours.",
      },
    ],
    contextCards: [
      { label: "Brand Kit", detail: "Colors, tone & visual guidelines" },
      { label: "Top Performing Posts", detail: "Learns from your highest-save content" },
      { label: "DM Triggers", detail: "Keyword-to-DM flows for launches" },
      { label: "Content Pillars", detail: "Education, social proof & offers" },
    ],
    faq: [
      {
        q: "Does Isla post automatically or ask for approval?",
        a: "You choose per workflow—either review and approve Isla's weekly queue in one tap or let her publish on autopilot.",
      },
      {
        q: "Can Isla handle both Instagram comments and DMs?",
        a: "Yes. Isla replies to post comments, responds to Story replies, and manages full Instagram Direct conversations.",
      },
    ],
  },
  {
    slug: "fabi",
    name: "Fabi",
    platform: "Facebook",
    platformShort: "Facebook",
    role: "Facebook Community Manager",
    catchphrase: "Let's grow your community.",
    shortDesc:
      "Runs your Facebook Page, responds to Messenger inquiries and post comments, and turns page followers into loyal buyers.",
    heroHeadline:
      "Your dedicated Facebook AI agent who keeps your Page active and your Messenger inbox booming.",
    heroBullets: [
      "Publishes engaging Facebook Page updates, promos, and community polls",
      "Answers Messenger DMs and ad comments before prospects scroll away",
      "Hides spam comments and surfaces high-intent buyers to your pipeline",
    ],
    image: "/agents/fabi.png",
    accentColor: "#1877F2",
    pastelBg: "#DBEAFE",
    darkCardGradient: "from-blue-600/35 via-slate-900 to-slate-950",
    badgeTextColor: "#1D4ED8",
    stats: [
      { value: "< 10s", label: "Messenger Response" },
      { value: "100%", label: "Ad Comments Answered" },
      { value: "24/7", label: "Community Moderation" },
      { value: "3x", label: "More Page Interactions" },
    ],
    chatExample: {
      userMessage: "Fabi, check the comments on our boosted Facebook post.",
      agentReply:
        "Checked! I answered 14 pricing questions in the comments, sent Messenger checkout info to 9 interested buyers, and hid 3 spam links.",
      actionBadge: "14 Comments Replied • 9 Messenger Leads",
    },
    automations: [
      {
        title: "Facebook Messenger auto-replies",
        description:
          "Replies to every Messenger conversation with accurate product info, opening hours, and booking or payment links.",
      },
      {
        title: "Ad & organic comment management",
        description:
          "Turns 'How much?' and 'Info please' comments on your Facebook ads into instant Messenger sales conversations.",
      },
      {
        title: "Consistent Facebook Page publishing",
        description:
          "Drafts and schedules weekly Page posts, customer spotlights, and event announcements automatically.",
      },
      {
        title: "Spam & negative-comment triage",
        description:
          "Filters obvious spam links and alerts Dan immediately if an urgent customer complaint needs founder attention.",
      },
    ],
    contextCards: [
      { label: "Facebook Page Info", detail: "Offers, hours, locations & links" },
      { label: "Ad Campaigns", detail: "Context on active boosted posts" },
      { label: "Community Tone", detail: "Warm, helpful, spam-free replies" },
      { label: "Messenger Flows", detail: "FAQ answers & lead qualification" },
    ],
    faq: [
      {
        q: "Can Fabi reply to comments on Facebook Ads?",
        a: "Yes—Fabi monitors both organic Page posts and active ad posts so paid traffic never goes unanswered.",
      },
      {
        q: "How do I connect my Facebook Page?",
        a: "One click with official Meta Login inside your Kairozi dashboard—no webhooks or developer setup required.",
      },
    ],
  },
  {
    slug: "tikka",
    name: "Tikka",
    platform: "TikTok",
    platformShort: "TikTok",
    role: "TikTok Trend & Video Manager",
    catchphrase: "That trend? We're on it.",
    shortDesc:
      "Spots viral TikTok hooks early, writes punchy short-form scripts, replies to comments & DMs, and keeps your posting streak alive.",
    heroHeadline:
      "Your dedicated TikTok AI agent who spots trends early, scripts viral videos, and replies to every comment.",
    heroBullets: [
      "Hunts rising sounds, formats, and hooks tailored to your niche",
      "Writes 15–60s video scripts with shot lists, captions, and CTAs",
      "Replies to TikTok comments & DMs fast to boost video velocity",
    ],
    image: "/agents/tikka.png",
    accentColor: "#7C3AED",
    pastelBg: "#EDE9FE",
    darkCardGradient: "from-violet-600/35 via-cyan-950/50 to-slate-950",
    badgeTextColor: "#6D28D9",
    stats: [
      { value: "Daily", label: "Trend & Hook Radar" },
      { value: "30s", label: "Script-to-Shoot Briefs" },
      { value: "100%", label: "Comment Engagement" },
      { value: "5x", label: "Faster Content Output" },
    ],
    chatExample: {
      userMessage: "Tikka, give me 3 viral TikTok ideas for our product this week.",
      agentReply:
        "Got 3 bangers ready! Hook #1 uses the 'POV you finally stopped...' format trending right now—complete with a 3-shot filming guide and pinned comment CTA.",
      actionBadge: "3 Viral Scripts Ready • Trend Match 96%",
    },
    automations: [
      {
        title: "Daily TikTok trend scouting",
        description:
          "Surfaces trending formats and hooks in your industry before they peak, adapted directly to your product.",
      },
      {
        title: "Short-form script & hook generator",
        description:
          "Delivers tight opening 3-second hooks, talking points, on-screen text, and captions ready to film.",
      },
      {
        title: "Rapid comment & DM engagement",
        description:
          "Replies to viewer questions in the comments right after posting to trigger the algorithm and capture buyer DMs.",
      },
      {
        title: "Posting cadence & performance tracking",
        description:
          "Tracks watch-time hooks and reports top-performing video angles straight to Dan's Morning Brief.",
      },
    ],
    contextCards: [
      { label: "Niche Trends", detail: "Winning hooks & audio styles" },
      { label: "Creator Persona", detail: "Playful, authentic on-camera voice" },
      { label: "Product Angles", detail: "Demos, behind-the-scenes & testimonials" },
      { label: "Comment CTAs", detail: "Pinned replies that drive profile clicks" },
    ],
    faq: [
      {
        q: "Do I still film the TikTok videos myself?",
        a: "Tikka hands you the exact hook, 3-step shot list, caption, and hashtags so filming takes 5 minutes—and she handles scheduling, comments, and DMs.",
      },
      {
        q: "Does Tikka work with TikTok Business accounts?",
        a: "Yes, Tikka connects directly to your TikTok Business account via official TikTok OAuth.",
      },
    ],
  },
  {
    slug: "xander",
    name: "Xander",
    nickname: "Xan",
    platform: "X (Twitter)",
    platformShort: "X",
    role: "X Real-time & Engagement Manager",
    catchphrase: "First to the conversation.",
    shortDesc:
      "Writes sharp posts and threads, jumps into relevant industry conversations fast, and grows your authority on X.",
    heroHeadline:
      "Your dedicated X AI agent who writes sharp threads and keeps you first in every conversation.",
    heroBullets: [
      "Drafts punchy daily posts, high-bookmark threads, and quote-tweets",
      "Monitors key industry voices and prepares witty, on-brand replies",
      "Turns mentions and X DMs into warm conversations and leads",
    ],
    image: "/agents/xander.png",
    accentColor: "#EA580C",
    pastelBg: "#FFEDD5",
    darkCardGradient: "from-orange-500/30 via-slate-900 to-slate-950",
    badgeTextColor: "#C2410C",
    stats: [
      { value: "Daily", label: "Posts & Threads Queued" },
      { value: "Real-Time", label: "Conversation Radar" },
      { value: "24/7", label: "Mention & DM Replies" },
      { value: "0", label: "Generic AI Fluff" },
    ],
    chatExample: {
      userMessage: "Xan, turn our customer case study into a punchy 6-post X thread.",
      agentReply:
        "Done—tight hook, zero corporate jargon, real numbers in post 2, and a clean soft CTA at the end. Scheduled for 9:15 AM peak reach.",
      actionBadge: "6-Post Thread Drafted • Ready for 9:15 AM",
    },
    automations: [
      {
        title: "Daily X posts & viral threads",
        description:
          "Turns your rough notes, wins, and product updates into crisp posts and threads written in your real voice.",
      },
      {
        title: "High-signal reply queues",
        description:
          "Surfaces trending conversations in your niche and prepares smart, non-spammy replies you can approve in seconds.",
      },
      {
        title: "Mention & DM triage",
        description:
          "Answers product questions in replies and X DMs promptly while flagging press, partner, or investor outreach.",
      },
      {
        title: "Repurposing across the crew",
        description:
          "Shares your top-performing X takes with Dan so Lynn can expand them for LinkedIn and Isla can turn them into carousels.",
      },
    ],
    contextCards: [
      { label: "Founder Voice", detail: "Sharp, direct, zero buzzwords" },
      { label: "Watchlist Accounts", detail: "Niche leaders & keywords to track" },
      { label: "Thread Templates", detail: "Case studies, teardowns & hot takes" },
      { label: "DM Routing", detail: "Lead capture & partner alerts" },
    ],
    faq: [
      {
        q: "Will Xander post anything risky without my okay?",
        a: "Never. You can keep Xander in approval mode for replies and hot takes while letting scheduled evergreen posts publish automatically.",
      },
      {
        q: "Can Xander match my personal writing style?",
        a: "Yes—feed Xander a few of your favorite past posts and he mirrors your sentence length, humor, and point of view.",
      },
    ],
  },
  {
    slug: "lynn",
    name: "Lynn",
    platform: "LinkedIn",
    platformShort: "LinkedIn",
    role: "LinkedIn Brand & Networking Manager",
    catchphrase: "Your brand, boardroom-ready.",
    shortDesc:
      "Builds your executive presence on LinkedIn, drafts thought-leadership posts, nurtures B2B comments, and warms up decision-makers.",
    heroHeadline:
      "Your dedicated LinkedIn AI agent who turns your expertise into B2B authority and inbound pipeline.",
    heroBullets: [
      "Writes polished thought-leadership posts, case studies, and company updates",
      "Engages thoughtfully with comments and key B2B prospects",
      "Manages LinkedIn inbox follow-ups to book discovery calls",
    ],
    image: "/agents/lynn.png",
    accentColor: "#0D9488",
    pastelBg: "#CCFBF1",
    darkCardGradient: "from-teal-500/30 via-slate-900 to-slate-950",
    badgeTextColor: "#0F766E",
    stats: [
      { value: "3–5x", label: "Weekly Executive Posts" },
      { value: "B2B", label: "Decision-Maker Tone" },
      { value: "100%", label: "Comments Nurtured" },
      { value: "24/7", label: "Inbound DM Triage" },
    ],
    chatExample: {
      userMessage: "Lynn, draft a LinkedIn post about how our clients save 15 hours a week.",
      agentReply:
        "Drafted with a crisp executive hook, 3 concrete takeaways, and a subtle invitation to connect. Also replied to 7 comments on Tuesday's post—2 are VP-level leads.",
      actionBadge: "Post Ready • 2 VP Leads Flagged",
    },
    automations: [
      {
        title: "Executive ghostwriting & carousels",
        description:
          "Transforms quick voice notes or Dan's weekly wins into credible LinkedIn stories that attract clients and partners.",
      },
      {
        title: "Thoughtful comment engagement",
        description:
          "Replies to every comment on your LinkedIn posts promptly to extend reach and spark genuine B2B conversations.",
      },
      {
        title: "Inbound LinkedIn DM qualification",
        description:
          "Welcomes new connections, answers service inquiries, and shares your booking link with qualified decision-makers.",
      },
      {
        title: "Company Page & founder alignment",
        description:
          "Coordinates posts between your personal founder profile and company page so both reinforce the same narrative.",
      },
    ],
    contextCards: [
      { label: "Executive Positioning", detail: "Your expertise, stories & ICP" },
      { label: "Case Studies", detail: "Client outcomes & proof points" },
      { label: "B2B Offers", detail: "Services, pricing tiers & booking link" },
      { label: "Network Priorities", detail: "Target industries & decision-makers" },
    ],
    faq: [
      {
        q: "Can Lynn manage both my personal LinkedIn and Company Page?",
        a: "Yes. Lynn adapts her voice for your personal founder insights while keeping your Company Page polished and consistent.",
      },
      {
        q: "Does Lynn avoid cringey generic LinkedIn clichés?",
        a: "Absolutely—Lynn is trained to write clear, grounded, value-first posts based on your real business metrics and stories.",
      },
    ],
  },
];

export const PLATFORM_AGENTS = KAIROZI_CREW.filter((a) => !a.isLead);

export function getAgentBySlug(slug: string): AgentProfile | undefined {
  return KAIROZI_CREW.find((a) => a.slug === slug);
}
