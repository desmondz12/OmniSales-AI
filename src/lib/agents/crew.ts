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
  animatedImage: string;
  accentColor: string;
  pastelBg: string;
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
    platform: "All 6 Channels",
    platformShort: "Crew Lead",
    role: "Chief of Staff & Morning Brief",
    catchphrase: "Good morning. Here is how your online presence performed overnight.",
    shortDesc:
      "Checks in on all six of your agents every morning and sends you one short brief. You see what sold, what got replies, and what needs your okay in two minutes.",
    heroHeadline:
      "One manager for your entire online presence. One Morning Brief for you.",
    heroBullets: [
      "Checks how Watti, Isla, Fabi, Tikka, Xander, and Lynn performed overnight",
      "Sends one clear daily Morning Brief showing leads, replies, and posts waiting",
      "Shares your promos and business updates across all six agents from one message",
    ],
    image: "/agents/dan.png",
    animatedImage: "/agents/animated/dan.gif",
    accentColor: "#F5B841",
    pastelBg: "#FEF3C7",
    badgeTextColor: "#B45309",
    stats: [
      { value: "7:00 AM", label: "Daily Morning Brief" },
      { value: "6", label: "Agents Managed for You" },
      { value: "2 min", label: "Daily Review Time" },
      { value: "100%", label: "Channel Visibility" },
    ],
    chatExample: {
      userMessage: "Dan, how did my accounts do last night?",
      agentReply:
        "Good morning! Watti closed 4 WhatsApp orders, Isla's carousel hit 2.4K saves, Tikka spotted a rising audio trend for your niche, and Lynn booked 2 B2B calls. Want me to approve today's 6 scheduled posts?",
      actionBadge: "Morning Brief Ready · 6/6 Agents Active",
    },
    automations: [
      {
        title: "Your daily 7 AM Morning Brief",
        description:
          "Dan reviews every DM, comment, post, and lead across WhatsApp, Instagram, Facebook, TikTok, X, and LinkedIn. You get one short summary over coffee.",
      },
      {
        title: "Watches response speed and quality",
        description:
          "Dan spots stalled chats, flags high-value buyers who need your personal reply, and keeps every agent aligned with your brand voice.",
      },
      {
        title: "Update one agent, update all six",
        description:
          "Tell Dan about a new offer or price change once. He briefs all six specialists with tailored angles for their own channel.",
      },
      {
        title: "Clear channel performance tracking",
        description:
          "Stop guessing which app brings customers. Dan shows you which channels actually drove inquiries and revenue this week.",
      },
    ],
    contextCards: [
      { label: "Your Brand Voice", detail: "Tone, guardrails, and offers shared with all 6 agents" },
      { label: "Weekly Goals", detail: "Launches, promos, and priority products" },
      { label: "Live Crew Status", detail: "Reply speed and pending approvals in one view" },
      { label: "VIP Buyer Alerts", detail: "High-value leads flagged to you immediately" },
    ],
    faq: [
      {
        q: "How does Dan work with the other 6 agents?",
        a: "Dan supervises Watti, Isla, Fabi, Tikka, Xander, and Lynn inside your Kairozi workspace. When you share a goal or ask for an update, Dan reads their live activity and keeps everyone aligned.",
      },
      {
        q: "What is inside Dan's Morning Brief?",
        a: "Overnight DMs answered, new leads captured, top-performing posts, items waiting for your approval, and one clear priority for your day.",
      },
    ],
  },
  {
    slug: "watti",
    name: "Watti",
    platform: "WhatsApp",
    platformShort: "WhatsApp",
    role: "WhatsApp Sales & Chat Manager",
    catchphrase: "Every chat is a customer waiting for a fast answer.",
    shortDesc:
      "Replies to your WhatsApp inquiries in seconds so you never lose a ready buyer while you are serving customers or asleep.",
    heroHeadline:
      "Stop losing WhatsApp buyers because you could not reply in five minutes.",
    heroBullets: [
      "Answers pricing, stock, and delivery questions on WhatsApp 24/7",
      "Follows up politely with customers who went quiet before paying",
      "Hands off complex or VIP orders to you with a quick summary",
    ],
    image: "/agents/watti.png",
    animatedImage: "/agents/animated/watti.gif",
    accentColor: "#10B981",
    pastelBg: "#DCFCE7",
    badgeTextColor: "#047857",
    stats: [
      { value: "< 5s", label: "Average Reply Time" },
      { value: "24/7", label: "Always-On Chat Sales" },
      { value: "3.2x", label: "Faster Lead Conversion" },
      { value: "0", label: "Missed WhatsApp DMs" },
    ],
    chatExample: {
      userMessage: "Watti, follow up with everyone who asked for prices yesterday.",
      agentReply:
        "Done! I found 11 warm WhatsApp chats from yesterday without a confirmed order. I drafted short, friendly check-ins referencing the exact item each person asked about. Ready for me to send?",
      actionBadge: "11 Warm Leads Ready · WhatsApp Business",
    },
    automations: [
      {
        title: "Instant replies in your real voice",
        description:
          "Watti greets new WhatsApp messages naturally, shares your catalog and prices, and answers common questions without making buyers wait.",
      },
      {
        title: "Polite follow-ups that recover sales",
        description:
          "When a buyer stops replying mid-conversation, Watti sends a timely nudge so warm leads turn into paid orders.",
      },
      {
        title: "One-click human takeover",
        description:
          "Jump into any WhatsApp thread whenever you want. Watti steps back automatically until you hand the chat back.",
      },
      {
        title: "Restock and promo broadcasts",
        description:
          "Drafts clear WhatsApp Status updates and customer announcements whenever you launch something new.",
      },
    ],
    contextCards: [
      { label: "Your Product Catalog", detail: "Prices, stock, and delivery details" },
      { label: "Your Sales Style", detail: "Warm replies that sound like your team" },
      { label: "Customer History", detail: "Past orders and questions remembered" },
      { label: "Handoff Rules", detail: "Exact triggers for looping you in" },
    ],
    faq: [
      {
        q: "Will Watti sound robotic to my WhatsApp customers?",
        a: "No. Watti learns your real greetings, tone, and common answers so customers feel like they are texting your best sales rep.",
      },
      {
        q: "Can I take over a WhatsApp chat myself?",
        a: "Yes. You can jump into any conversation in one click, and Watti pauses on that thread right away.",
      },
    ],
  },
  {
    slug: "isla",
    name: "Isla",
    platform: "Instagram",
    platformShort: "Instagram",
    role: "Instagram Content & DM Manager",
    catchphrase: "Keep your grid active and your DMs answered every day.",
    shortDesc:
      "Plans your Instagram posts, writes captions that sound like you, and replies to DMs and comments before interested followers scroll past.",
    heroHeadline:
      "Keep your Instagram active every week without staring at a blank screen at 9 PM.",
    heroBullets: [
      "Plans your carousels, Reel ideas, and on-brand captions ahead of time",
      "Replies to Instagram DMs, story tags, and 'How much?' comments fast",
      "Protects your reach during your busiest weeks with consistent posting",
    ],
    image: "/agents/isla.png",
    animatedImage: "/agents/animated/isla.gif",
    accentColor: "#0071E3",
    pastelBg: "#EFF6FF",
    badgeTextColor: "#0071E3",
    stats: [
      { value: "4x", label: "Weekly Posting Streak" },
      { value: "100%", label: "Comments & DMs Replied" },
      { value: "2.8x", label: "More Story Replies" },
      { value: "24/7", label: "DM Lead Capture" },
    ],
    chatExample: {
      userMessage: "Isla, plan 4 Instagram posts for this week's offer and answer new DMs.",
      agentReply:
        "All set! I queued 2 carousels, 1 Reel script, and 1 Story sequence matching your brand style, and I replied to 19 DMs asking for the link.",
      actionBadge: "4 Posts Queued · 19 DMs Answered",
    },
    automations: [
      {
        title: "Weekly content calendar ready to approve",
        description:
          "Isla maps out your Instagram posts with slide-by-slide copy, hooks, and posting times so your feed never goes quiet.",
      },
      {
        title: "Comment-to-DM lead capture",
        description:
          "When someone comments 'PRICE' or 'INFO' on your post, Isla replies publicly and messages them directly with the details.",
      },
      {
        title: "Story mentions and inbox zero",
        description:
          "Thanks customers who tag your brand and answers product questions inside Instagram Direct automatically.",
      },
      {
        title: "Remembers your visual and writing style",
        description:
          "Isla stores your brand colors, offers, and tone so every post looks and reads like it came straight from your team.",
      },
    ],
    contextCards: [
      { label: "Your Brand Kit", detail: "Colors, tone, and visual preferences" },
      { label: "Top Posts", detail: "Learns from content your audience saves" },
      { label: "DM Triggers", detail: "Keyword-to-DM flows for launches" },
      { label: "Content Pillars", detail: "Proof, offers, and behind-the-scenes" },
    ],
    faq: [
      {
        q: "Does Isla post automatically or let me approve first?",
        a: "Your choice. Review and approve Isla's weekly queue in one tap, or switch on autopilot whenever you are ready.",
      },
      {
        q: "Can Isla handle both comments and DMs?",
        a: "Yes. Isla replies to post comments, Story replies, and full Instagram Direct conversations.",
      },
    ],
  },
  {
    slug: "fabi",
    name: "Fabi",
    platform: "Facebook",
    platformShort: "Facebook",
    role: "Facebook Community Manager",
    catchphrase: "Turn every Facebook comment into a real conversation.",
    shortDesc:
      "Keeps your Facebook Page active, answers Messenger questions fast, and turns ad comments into buyers instead of letting them sit unanswered.",
    heroHeadline:
      "Turn Facebook Page followers and ad comments into paying customers.",
    heroBullets: [
      "Answers Messenger inquiries and boosted-post comments in seconds",
      "Publishes regular Page updates, customer spotlights, and promos",
      "Hides spam links and flags urgent customer issues to Dan",
    ],
    image: "/agents/fabi.png",
    animatedImage: "/agents/animated/fabi.gif",
    accentColor: "#0071E3",
    pastelBg: "#DBEAFE",
    badgeTextColor: "#1D4ED8",
    stats: [
      { value: "< 10s", label: "Messenger Response" },
      { value: "100%", label: "Ad Comments Answered" },
      { value: "24/7", label: "Page Moderation" },
      { value: "3x", label: "More Page Conversations" },
    ],
    chatExample: {
      userMessage: "Fabi, check the comments on our boosted Facebook post.",
      agentReply:
        "Checked! I answered 14 pricing questions in the comments, sent Messenger checkout details to 9 interested buyers, and hid 3 spam links.",
      actionBadge: "14 Comments Replied · 9 Messenger Leads",
    },
    automations: [
      {
        title: "Fast Facebook Messenger replies",
        description:
          "Fabi answers Messenger questions with your accurate pricing, hours, and booking or checkout links day and night.",
      },
      {
        title: "Paid and organic comment replies",
        description:
          "Stop wasting ad spend on unanswered 'How much?' comments. Fabi replies right away and invites buyers into Messenger.",
      },
      {
        title: "Steady Facebook Page publishing",
        description:
          "Drafts and schedules weekly Page posts, offers, and local community updates so your Page stays trusted and active.",
      },
      {
        title: "Clean spam filtering",
        description:
          "Removes obvious spam links automatically and alerts Dan right away if a real customer needs your personal attention.",
      },
    ],
    contextCards: [
      { label: "Your Page Details", detail: "Offers, hours, locations, and links" },
      { label: "Active Ads", detail: "Context on your current boosted posts" },
      { label: "Community Tone", detail: "Helpful, clear, spam-free replies" },
      { label: "Messenger Flows", detail: "FAQ answers and buyer qualification" },
    ],
    faq: [
      {
        q: "Can Fabi reply to comments on my Facebook Ads?",
        a: "Yes. Fabi watches both organic Page posts and active boosted posts so your ad traffic gets instant replies.",
      },
      {
        q: "How do I connect my Facebook Page?",
        a: "One click with official Meta Login inside Kairozi. No technical setup required.",
      },
    ],
  },
  {
    slug: "tikka",
    name: "Tikka",
    platform: "TikTok",
    platformShort: "TikTok",
    role: "TikTok Trend & Video Manager",
    catchphrase: "Catch the trend while it is still rising.",
    shortDesc:
      "Finds rising TikTok formats for your business, writes short filming scripts with strong opening hooks, and replies to comments fast.",
    heroHeadline:
      "Grow your business on TikTok without spending hours scrolling for ideas.",
    heroBullets: [
      "Brings you rising TikTok hooks and formats tailored to your product",
      "Writes simple 3-step filming scripts so you can shoot in five minutes",
      "Replies to TikTok comments and DMs quickly to drive profile clicks",
    ],
    image: "/agents/tikka.png",
    animatedImage: "/agents/animated/tikka.gif",
    accentColor: "#10B981",
    pastelBg: "#ECFDF5",
    badgeTextColor: "#047857",
    stats: [
      { value: "Daily", label: "Trend & Hook Ideas" },
      { value: "5 min", label: "Ready-to-Shoot Scripts" },
      { value: "100%", label: "Comments Answered" },
      { value: "5x", label: "Faster Video Output" },
    ],
    chatExample: {
      userMessage: "Tikka, give me 3 TikTok ideas for our product this week.",
      agentReply:
        "I have 3 ready! Idea #1 uses a rising POV hook tailored to your best-seller, complete with a 3-shot filming guide, caption, and pinned comment CTA.",
      actionBadge: "3 Video Scripts Ready · High Trend Fit",
    },
    automations: [
      {
        title: "Daily trend scouting for your niche",
        description:
          "Tikka filters out the noise and brings you formats that actually fit your business and buyers.",
      },
      {
        title: "Short scripts with 3-second hooks",
        description:
          "Get clear opening lines, shot lists, captions, and calls to action so filming feels effortless.",
      },
      {
        title: "Fast comment and DM replies",
        description:
          "Replies to viewer questions right after you post to keep momentum high and turn curiosity into leads.",
      },
      {
        title: "Performance feedback to Dan",
        description:
          "Tracks which video hooks bring real profile clicks and reports the winners in Dan's Morning Brief.",
      },
    ],
    contextCards: [
      { label: "Your Niche Trends", detail: "Winning hooks and short-form angles" },
      { label: "Your On-Camera Style", detail: "Natural, human, never awkward" },
      { label: "Product Demos", detail: "Before/afters, proof, and stories" },
      { label: "Pinned Comment CTAs", detail: "Directs viewers to your link or DM" },
    ],
    faq: [
      {
        q: "Do I still need to film the videos myself?",
        a: "Tikka gives you the exact hook, 3-step shot list, and caption so filming takes minutes. She handles scheduling, comments, and DMs.",
      },
      {
        q: "Does Tikka work with TikTok Business accounts?",
        a: "Yes. Tikka connects directly to your TikTok Business account via official TikTok Login.",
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
    catchphrase: "Show up sharp in every conversation that matters.",
    shortDesc:
      "Turns your quick thoughts into sharp X posts and threads, keeps you active in industry discussions, and answers mentions and DMs fast.",
    heroHeadline:
      "Stay sharp and visible on X every day without living on your phone.",
    heroBullets: [
      "Turns rough voice notes or wins into punchy posts and threads",
      "Surfaces relevant niche conversations with smart reply drafts",
      "Answers mentions and X DMs promptly while flagging key leads",
    ],
    image: "/agents/xander.png",
    animatedImage: "/agents/animated/xander.gif",
    accentColor: "#0F172A",
    pastelBg: "#F1F5F9",
    badgeTextColor: "#0F172A",
    stats: [
      { value: "Daily", label: "Posts & Threads Ready" },
      { value: "Real-Time", label: "Conversation Radar" },
      { value: "24/7", label: "Mention & DM Replies" },
      { value: "0", label: "Robotic Buzzwords" },
    ],
    chatExample: {
      userMessage: "Xan, turn our customer result into a crisp 5-post X thread.",
      agentReply:
        "Done. Strong opening hook, real numbers in post 2, zero fluff, and a clean link at the end. Scheduled for 9:15 AM.",
      actionBadge: "5-Post Thread Ready · 9:15 AM Slot",
    },
    automations: [
      {
        title: "Daily posts and threads in your voice",
        description:
          "Drop a two-line note and Xander turns it into crisp X posts that sound like you, not a generic bot.",
      },
      {
        title: "Smart reply queue",
        description:
          "Spots active conversations in your space and prepares concise, value-first replies you can approve in seconds.",
      },
      {
        title: "Mention and DM triage",
        description:
          "Answers product questions right away and alerts Dan whenever a partner, press contact, or VIP buyer reaches out.",
      },
      {
        title: "Cross-channel repurposing",
        description:
          "Passes your top-performing X posts to Dan so Lynn can expand them for LinkedIn and Isla can turn them into carousels.",
      },
    ],
    contextCards: [
      { label: "Your Writing Style", detail: "Direct, sharp, zero corporate jargon" },
      { label: "Key Topics", detail: "Accounts and keywords worth joining" },
      { label: "Proof Points", detail: "Customer wins and real numbers" },
      { label: "DM Alerts", detail: "Flags high-value outreach immediately" },
    ],
    faq: [
      {
        q: "Will Xander post replies without my approval?",
        a: "Never unless you turn autopilot on. Keep replies in 1-tap approval mode while letting approved posts publish on schedule.",
      },
      {
        q: "Can Xander match my real tone on X?",
        a: "Yes. Share a few posts you like and Xander mirrors your sentence length, humor, and perspective.",
      },
    ],
  },
  {
    slug: "lynn",
    name: "Lynn",
    platform: "LinkedIn",
    platformShort: "LinkedIn",
    role: "LinkedIn Brand & Networking Manager",
    catchphrase: "Turn your real expertise into inbound B2B leads.",
    shortDesc:
      "Writes grounded LinkedIn posts that build trust with decision-makers, replies to every comment, and follows up with warm inbound DMs.",
    heroHeadline:
      "Build real authority on LinkedIn and turn readers into booked calls.",
    heroBullets: [
      "Turns your client wins and lessons into credible LinkedIn posts",
      "Engages thoughtfully with every comment to extend your reach",
      "Follows up with inbound LinkedIn messages to book discovery calls",
    ],
    image: "/agents/lynn.png",
    animatedImage: "/agents/animated/lynn.gif",
    accentColor: "#0071E3",
    pastelBg: "#E0F2FE",
    badgeTextColor: "#0369A1",
    stats: [
      { value: "3-5x", label: "Weekly Executive Posts" },
      { value: "B2B", label: "Decision-Maker Tone" },
      { value: "100%", label: "Comments Nurtured" },
      { value: "24/7", label: "Inbound DM Follow-Up" },
    ],
    chatExample: {
      userMessage: "Lynn, write a LinkedIn post about how our clients save 12 hours a week.",
      agentReply:
        "Drafted with a clear story hook, 3 practical takeaways, and a natural call to connect. I also replied to 7 comments on Tuesday's post. Two are decision-makers asking for a demo.",
      actionBadge: "Post Ready · 2 Decision-Maker Leads",
    },
    automations: [
      {
        title: "Grounded founder and company posts",
        description:
          "Lynn turns your real customer outcomes into clear LinkedIn posts without generic corporate clichés.",
      },
      {
        title: "Thoughtful comment replies",
        description:
          "Responds to every comment promptly to keep discussions active and spark genuine business relationships.",
      },
      {
        title: "Inbound LinkedIn DM follow-up",
        description:
          "Welcomes new connections, answers service questions, and shares your booking link with qualified prospects.",
      },
      {
        title: "Personal profile and Company Page sync",
        description:
          "Keeps your founder profile and Company Page working together so buyers trust your brand at first glance.",
      },
    ],
    contextCards: [
      { label: "Your Positioning", detail: "Your expertise, stories, and ideal buyers" },
      { label: "Client Outcomes", detail: "Case studies and concrete results" },
      { label: "Your Offers", detail: "Services, pricing tiers, and booking link" },
      { label: "Target Audience", detail: "Industries and roles you want to reach" },
    ],
    faq: [
      {
        q: "Can Lynn manage both my personal profile and Company Page?",
        a: "Yes. Lynn adapts her voice for your personal founder insights while keeping your Company Page polished and consistent.",
      },
      {
        q: "Does Lynn avoid cringey generic LinkedIn posts?",
        a: "Yes. Lynn writes in plain, grounded business language based on your real stories and numbers.",
      },
    ],
  },
];

export const PLATFORM_AGENTS = KAIROZI_CREW.filter((a) => !a.isLead);

export function getAgentBySlug(slug: string): AgentProfile | undefined {
  return KAIROZI_CREW.find((a) => a.slug === slug);
}
