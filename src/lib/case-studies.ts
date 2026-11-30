import { AtlassianMark, CampaignManagerMark } from "@/components/brand";
import { canonicalWorkSlug } from "@/lib/gated-work";

export type CaseStudySlug =
  | "strategic-intelligence"
  | "post-office"
  | "campaign-manager";

export type CaseStudyShot = {
  src: string;
  /** Written here rather than taken from the design, which carries no alt text. */
  alt: string;
  width?: number;
  height?: number;
  kind?: "image" | "video" | "placeholder";
  /** Live page this still can open, full screen. */
  live?: string;
  /** Small line under the shot. A href makes it a credit that opens in a new tab. */
  caption?: {
    label: string;
    href?: string;
  };
  /** Caps the inline frame; the photo is cover-cropped inside it. */
  maxHeight?: number;
  /** Cover crop origin. Defaults to center. Use `bottom` to take height off the top. */
  objectPosition?: string;
};

export type CaseStudyFact = {
  label: string;
  value: string;
};

export type CaseStudyParagraph =
  | string
  | {
      /** Bold line that sits above the rest of the paragraph. */
      lead: string;
      rest: string;
    };

export type CaseStudySection = {
  label?: string;
  body?: CaseStudyParagraph | CaseStudyParagraph[];
  /** Spec-sheet lines, used when a section is a brief rather than a paragraph. */
  facts?: CaseStudyFact[];
  /** Bullet list. Can sit on its own or under body. */
  list?: CaseStudyParagraph[];
  /** Copy that follows the list in the same section. */
  after?: CaseStudyParagraph | CaseStudyParagraph[];
  /** A second bullet list, after `after`. */
  afterList?: CaseStudyParagraph[];
  /** A grid of titled cards, used when a section is a set of notes rather than prose. */
  cards?: Array<{ title: string; points: string[] }>;
  /** Sit the copy between the hero still and the hero clip. Shots stay after. */
  beforeClip?: boolean;
  /** Screenshots below the copy. A nested array is a row of shots. */
  images?: Array<CaseStudyShot | CaseStudyShot[]>;
};

export type CaseStudyGuideBlock =
  | { kind: "heading"; text: string }
  | { kind: "copy"; lead?: string; rest: string }
  | {
      kind: "bullets";
      items: Array<string | { lead: string; rest: string }>;
    }
  | { kind: "caption"; text: string; shotIndex: number };

export type CaseStudyGuide = {
  title: string;
  meta: string;
  tags: string[];
  blocks: CaseStudyGuideBlock[];
};

const shots = {
  strategyTablet: {
    src: "/images/strategy-collection-tablet-1.mp4",
    alt: "A film of a tablet on a wooden desk showing a Strategic Intelligence briefing, with a keyboard and pencil beside it.",
    width: 2560,
    height: 1920,
    kind: "video",
    maxHeight: 900,
    caption: { label: "The briefing, as it would sit with a leader." },
  },
  strategyBriefingStand: {
    src: "/images/strategy-collection-briefing-stand.webp",
    alt: "A Strategic Intelligence briefing for Veronica, with a Rovo summary of lagging focus areas, insight cards, and stacked dashboards.",
    width: 3272,
    height: 4192,
    caption: {
      label: "Exploration 1: More AI summary centric",
    },
  },
  strategyBriefingHeadline: {
    src: "/images/strategy-collection-briefing-headline.webp",
    alt: "A briefing titled ARR on track, three areas behind, with insights, latest updates, and a What’s next list.",
    width: 3272,
    height: 3368,
    caption: { label: "Exploration 2: Tighten up the page content w/ stacked cards" },
  },
  strategyBriefingWeekly: {
    src: "/images/strategy-collection-briefing-weekly.webp",
    alt: "A weekly briefing with a yellow header, insight cards, dashboard tiles, and a What’s next timeline.",
    width: 3272,
    height: 4192,
    caption: {
      label:
        "Exploration 3: Inject more color from the brand + add more common components",
    },
  },
  strategyAgentSplit: {
    src: "/images/strategy-collection-agent-split.webp",
    alt: "An agent-first briefing with a large ARR on track headline, suggested prompts, and insight cards with charts.",
    width: 3272,
    height: 2256,
    caption: { label: "First exploration won — dual-panel layout" },
  },
  strategyAgentDark: {
    src: "/images/strategy-collection-agent-dark.webp",
    alt: "A dark briefing canvas with floating cards for new insights, items to pick back up, updated dashboards, and recent updates.",
    width: 3272,
    height: 2256,
    caption: {
      label: "Inject more brand expression — deep dive to each section",
    },
  },
  strategyAgentBoard: {
    src: "/images/strategy-collection-agent-board.webp",
    alt: "A light briefing board with cards for Insights, Updates, and Dashboards around the ARR on track headline.",
    width: 3272,
    height: 2256,
    caption: {
      label: "Stacked card + brand expression w/ Rovo",
    },
  },
  strategyBriefingStable: {
    src: "/images/strategy-collection-briefing-stable.mp4",
    alt: "A film of a curated briefing for Olivia, titled Fill 12 open positions to unblock two focus areas, with insight cards and a Rovo prompt.",
    width: 3840,
    height: 2160,
    kind: "video",
    caption: { label: "Rovo trust, discovery, and action" },
  },
  strategyMcp: {
    src: "/images/strategy-collection-mcp-1.mp4",
    alt: "A film of a Cursor session writing a weekly briefing prompt with Atlassian Rovo MCP tools.",
    width: 3840,
    height: 2160,
    kind: "video",
    caption: {
      label: "Headless expression of the briefing with our MCP",
    },
  },
  strategyMcpContinued: {
    src: "/images/strategy-collection-mcp-2.mp4",
    alt: "A film of a Cursor session writing a weekly briefing prompt with Atlassian Rovo MCP tools.",
    width: 3840,
    height: 2160,
    kind: "video",
    caption: {
      label: "Headless expression of the briefing with our MCP",
    },
  },
  strategyForYouLive: {
    src: "/images/strategy-collection-for-you-page.png",
    alt: "The Focus For you page, with a curated briefing across eight focus areas and insight cards.",
    width: 1808,
    height: 1031,
    live: "/prototypes/focus-for-you/index.html#/for-you",
    caption: { label: "The For you page." },
  },
  strategyCursor: {
    src: "/images/strategy-collection-cursor.png",
    alt: "A Cursor window with the Focus For you prototype open beside a chat.",
    width: 2103,
    height: 1156,
  },
  strategyForYou: {
    src: "/images/strategy-collection-for-you.webp",
    alt: "The Strategic Intelligence For you page, with focus-area status cards, an activity feed, and critique notes around the layout.",
    width: 3272,
    height: 1449,
    caption: {
      label: "V0’s For you page, showing the issues.",
    },
  },
  strategyPersonas: {
    src: "/images/strategy-collection-personas.webp",
    alt: "Three audience cards for Bradley the beneficiary, Brian the buyer, and Olivia the contributor, each with a sticky-note job statement.",
    width: 3272,
    height: 2130,
    caption: {
      label:
        "Three audiences: the executive who decides, the buyer who funds, the operator who delivers.",
    },
  },
  strategyJob: {
    src: "/images/strategy-collection-job.webp",
    alt: "A What’s the job to be done slide with Bradley’s card: capture an accurate pulse of execution so he can make high-confidence decisions.",
    width: 3272,
    height: 1390,
    caption: {
      label: "Bradley’s job to be done: an accurate pulse of execution.",
    },
  },
  strategyMoodboard: {
    src: "/images/strategy-collection-moodboard.webp",
    alt: "A moodboard of dashboards, product launches, sleep tracking, JARVIS-style overlays, and other interfaces that informed the early direction.",
    width: 3272,
    height: 1756,
    caption: { label: "The moodboard that informed the early direction." },
  },
  strategyPhones: {
    src: "/images/strategy-collection-phones.webp",
    alt: "Four phone screens for an AI Experience portfolio: a score of 54, a weekly trend, a Rovo chat, and a generated briefing.",
    width: 3272,
    height: 1686,
    caption: {
      label:
        "An AI Experience prototype: score, trend, chat, and a generated briefing.",
    },
  },
  strategySnapshot: {
    src: "/images/strategy-collection-snapshot.webp",
    alt: "A strategic snapshot for Olivia, with 29 of 40 focus areas needing attention, status bars, and latest updates on Model Lifecycle and AI Platform.",
    width: 3272,
    height: 2990,
    caption: {
      label: "V1’s snapshot: 29 of 40 focus areas needing attention.",
    },
  },
  postOfficeHero: {
    src: "/images/post-office-hero.png",
    alt: "A laptop on a wooden cabinet showing Atlassian Home, with Getting started cards, Frequently visited, and a vase beside it.",
    width: 6000,
    height: 4500,
    maxHeight: 900,
    caption: { label: "A friendly spotlight welcoming you home." },
  },
  postOfficeNoise: {
    src: "/images/post-office-noise.webp",
    alt: "A Confluence page crowded with overlapping purple onboarding boxes, flags, and spotlights competing for attention.",
    width: 3272,
    height: 1664,
    caption: { label: "The purple-box pile-up: too many messages, no system." },
  },
  postOfficeCourier: {
    src: "/images/post-office-courier.webp",
    alt: "Courier’s messaging principles, four intensity levels from Subtle to Notable, and Confluence pages for Message Maker Guidance and the pattern library.",
    width: 3272,
    height: 3342,
    caption: {
      label: "Courier: principles, intensity levels, and the pattern library.",
    },
  },
  postOfficeSpotlight: {
    src: "/images/post-office-spotlight.webp",
    alt: "Spotlight in Confluence on a Strategy Planning page, with an inline comment prompt and a notifications panel of comments and requests.",
    width: 3272,
    height: 1788,
    caption: { label: "Experiment: Drive comment replies on docs with flags." },
  },
  postOfficeOnboarding: {
    src: "/images/post-office-onboarding.webp",
    alt: "Confluence Home with the old purple Welcome box versus Atlassian Home with Spotlight’s dark Welcome Home tooltip.",
    width: 3272,
    height: 1396,
    caption: { label: "The old purple box versus Spotlight on Home." },
  },
  postOfficeHome: {
    src: "/images/post-office-home.mp4",
    alt: "Atlassian Home with a Connect your work across Atlassian banner, Getting started cards for Jira, Confluence, Loom, and Rovo, and Frequently visited.",
    width: 2880,
    height: 1800,
    kind: "video",
    caption: { label: "Spotlight solution in action with motion." },
  },
  postOfficeFlags: {
    src: "/images/post-office-flags.webp",
    alt: "A set of composable in-product messages: comments, reactions, published-page flags, replies, and a first-project tour.",
    width: 3272,
    height: 1760,
    caption: {
      label: "Experiments: Flag replies, flag reacts, and next best actions.",
    },
  },
  postOfficeChannels: {
    src: "/images/post-office-channels.webp",
    alt: "The same messaging system across channels: in-product flags, a Confluence page, and an email digest of what the team is reading.",
    width: 3272,
    height: 1788,
    caption: { label: "Experiments: Side panel banners, media flags, and email." },
  },
  postOfficeAttention: {
    src: "/images/post-office-attention.webp",
    alt: "The level of attention framework on a Jira Product Discovery overlay: notable attention, overlay with blanket, major brand moment, and rare frequency.",
    width: 3272,
    height: 1872,
    caption: {
      label: "Level of attention: notable, overlay, major brand moment, rare.",
    },
  },
  postOfficeMoments: {
    src: "/images/post-office-moments.webp",
    alt: "A grid of branded moment overlays across Confluence, Teams, Jira Product Discovery, and Jira Service Management.",
    width: 3272,
    height: 1886,
    caption: {
      label: "Courier example: Modals as a system",
    },
  },
  postOfficeAcrossApps: {
    src: "/images/post-office-across-apps.webp",
    alt: "Spotlight across Atlassian surfaces—Home, Teamwork, Focus, Bitbucket, Jira Service Management, and Discovery—around a Coherent across apps & collections title.",
    width: 3272,
    height: 1883,
    caption: { label: "Extensible spotlight across collections." },
  },
  postOfficeFigma: {
    src: "/images/post-office-figma.webp",
    alt: "The Spotlight Figma kit: ready-made examples in light and dark, component variants by caret position, and purple code parts.",
    width: 3272,
    height: 2454,
    caption: {
      label: "The Spotlight Figma kit: examples, variants, and code parts.",
    },
  },
  postOfficeUsage: {
    src: "/images/post-office-usage.webp",
    alt: "The Atlassian Design System Spotlight usage page, with guidance for a single-step spotlight on a Jira board.",
    width: 3272,
    height: 1696,
    caption: {
      label: "Spotlight design guidance + usage rules.",
      href: "https://atlassian.design/components/spotlight/usage",
    },
  },
  campaignHero: {
    src: "/images/campaign-manager-hero.png",
    alt: "A laptop on a wooden cabinet showing Instacart Brand overview, with spend and sales performance over the last 90 days.",
    width: 6000,
    height: 4500,
    maxHeight: 900,
    caption: { label: "Brand overview, as a retailer would see it." },
  },
  campaignOffers: {
    src: "/images/campaign-manager-offers.webp",
    alt: "The old Unata offers admin: a table of draft offers above a form for a free-delivery offer, with dates, conditions, and a customer list.",
    width: 3272,
    height: 1670,
    caption: {
      label: "Every campaign went through an ops team, and no one could see the results.",
    },
  },
  campaignModel: {
    src: "/images/campaign-manager-model.webp",
    alt: "A system diagram of campaign inputs on the retailer side and campaign outputs on the consumer side, connected by data, action, and experience.",
    width: 3272,
    height: 1897,
    caption: { label: "Campaign inputs on one side, outputs on the other." },
  },
  campaignFramework: {
    src: "/images/campaign-manager-framework.webp",
    alt: "A campaign framework stacked as objective, setup, targeting, offer, and promote, with the questions each step has to answer.",
    width: 3272,
    height: 1430,
    caption: { label: "Objective, setup, targeting, offer, promote." },
  },
  campaignTablet: {
    src: "/images/campaign-manager-create.webp",
    alt: "The Instacart campaign builder on the create step, with cards for acquire, grow basket, and win-back objectives, and a phone preview of the storefront.",
    width: 3272,
    height: 1732,
    caption: { label: "Create: acquire, grow basket, or win-back." },
  },
  campaignMvp: {
    src: "/images/campaign-manager-capabilities.webp",
    alt: "Three cards on merchandising versus ads, different outcomes, and overlapping capabilities, with a recommendation for a custom frontend on the ads backend.",
    width: 3272,
    height: 1460,
    caption: {
      label: "Different users up front, shared capabilities underneath.",
    },
  },
  campaignVision: {
    src: "/images/campaign-manager-vision.webp",
    alt: "A Mother’s Day campaign in the storefront builder, with a mobile Preview Overview of load screen, home, landing page, search results, and product detail.",
    width: 3272,
    height: 1684,
    caption: {
      label: "Vision sprint: a merchandising manager building a Mother’s Day campaign.",
    },
  },
  campaignName: {
    src: "/images/campaign-manager-name.webp",
    alt: "The Instacart campaign builder naming a draft campaign and setting its goal, schedule, targeting, and offer.",
    width: 3272,
    height: 3026,
    caption: { label: "Naming a campaign and setting the goal." },
  },
  campaignTargeting: {
    src: "/images/campaign-manager-targeting.webp",
    alt: "The Instacart campaign builder with targeting open, showing a non-loyalty customer segment covering 50% of shoppers.",
    width: 3272,
    height: 2774,
    caption: {
      label: "Targeting a non-loyalty segment covering 50% of shoppers.",
    },
  },
  campaignStorefront: {
    src: "/images/campaign-manager-storefront.webp",
    alt: "A live storefront editor with the mobile preview open and an Add Section menu for categories, collection, banner, and display unit.",
    width: 3272,
    height: 1788,
    caption: { label: "Retailers see the result of every decision." },
  },
  campaignBanner: {
    src: "/images/campaign-manager-banner.webp",
    alt: "The storefront editor with a banner selected on the mobile preview and its image, type, and lookup settings in the side panel.",
    width: 3272,
    height: 1788,
    caption: { label: "A banner on the storefront, edited in place." },
  },
  campaignPromote: {
    src: "/images/campaign-manager-promote.webp",
    alt: "A collage of campaign promotion placements, grocery ads, offer setup, targeting rules, and customer-match summaries.",
    width: 3272,
    height: 3476,
    caption: { label: "Promotion placements, ads, offers, and targeting." },
  },
  campaignOffer: {
    src: "/images/campaign-manager-offer.webp",
    alt: "The campaign builder Offer step, with shortcut rewards, earning conditions, and redemption rules for a loyalty campaign.",
    width: 3272,
    height: 3602,
    caption: { label: "Start simple, go deep when you need to." },
  },
  campaignInsights: {
    src: "/images/campaign-manager-insights.webp",
    alt: "Brand overview insights showing Instacart performance, category mix, products in active campaigns, and page metrics.",
    width: 3272,
    height: 4510,
    caption: {
      label: "Closing the loop on every campaign.",
    },
  },
} satisfies Record<string, CaseStudyShot>;

export type CaseStudy = {
  slug: CaseStudySlug;
  title: string;
  /** Company, role, and year, on the line under the title. */
  meta: string;
  /** Ghost chips on the home card and under the case-study meta line. */
  tags: string[];
  /** The mark on the home card. Hovering it names the company. */
  company: string;
  /** For the page description. Not in the design file. */
  summary: string;
  /** Portrait card art for the home page grid. */
  image: string;
  mark: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  /** Sits behind the photo, so a slow image load still reads as designed. */
  tint: string;
  /** Rebinds the color slots to this project's palette, for the card leading here. */
  palette: string;
  sections: CaseStudySection[];
  /** Full-width shot above the first section, when the story opens on a photo. */
  hero?: CaseStudyShot;
  /** Optional clip under the hero, in the same rounded frame as the stills. */
  heroClip?: CaseStudyShot;
  /** Neighbors in `caseStudies` order, wrapping around. */
  previous: CaseStudySlug;
  next: CaseStudySlug;
};

/** Home page, carousel arrows, and project nav all walk this order. */
export const caseStudies: CaseStudy[] = [
  {
    slug: "strategic-intelligence",
    title: "Strategic Intelligence",
    meta: "Turning founder doubt into the direction for Atlassian’s Strategy Collection",
    tags: ["Pre-PMF", "AI-native", "Leadership vision"],
    company: "Atlassian",
    summary:
      "Setting design direction on Strategic Intelligence at Atlassian: an agent-first decision partner grounded in the teamwork graph.",
    image: "/images/strategy-collection-tablet-1.mp4",
    mark: AtlassianMark,
    tint: "bg-tile-strategy",
    palette: "palette-strategy-collection",
    previous: "campaign-manager",
    next: "post-office",
    hero: shots.strategyTablet,
    heroClip: {
      src: "/images/strategy-collection-clip.mp4",
      alt: "A Strategic Intelligence film, opening on a chess pawn and rook.",
      width: 1920,
      height: 1080,
      kind: "video",
      caption: {
        label: "What is Strategy Collection?",
      },
    },
    sections: [
      {
        beforeClip: true,
        body: [
          "Leaders told us V1 was too much, and they didn’t trust its data. I had to decide how an AI briefing could say less while proving more. I bet a week on a full pivot: one clear story first, the evidence beside it. That direction won over a skeptical founder and now leads the Strategy Collection.",
        ],
      },
      {
        label: "At a glance",
        beforeClip: true,
        facts: [
          { label: "My role", value: "Lead Product Designer, the only designer on the core product, January to October 2026" },
          { label: "Outcome", value: "The direction for the Strategy Collection, with CEO sign-off and two founder keynotes" },
        ],
      },
      {
        label: "The product and its users",
        body: [
          "Strategic Intelligence is part of Atlassian’s Strategy Collection: a daily AI briefing on how the business is executing, built on the work already happening in Jira and Confluence. It serves three people: the executive who makes the call, the buyer who signs the check, and the operations leader who works in it every day. We designed for the executive first. His job is to keep an accurate pulse on execution, so he can change course without waiting on stale slide decks.",
        ],
        images: [shots.strategyPersonas, shots.strategyJob],
      },
      {
        label: "Without a breakthrough, the collection was on life support",
        body: [
          "Executives steer on slide decks that are stale by the time they arrive, while the real signal sits in Jira and Confluence. Atlassian owns that layer. The bet was turning it into a briefing a leader would actually read.",
          "When I started, we were pre-PMF, with a skeptical founder, a brittle backend, and no access to the Teamwork Graph, Atlassian’s map of how work connects. Without a breakthrough, the collection was on life support.",
        ],
        images: [shots.strategyMoodboard, shots.strategyForYou],
      },
      {
        label: "V1 made the keynote, and it wasn’t working",
        body: [
          "V1, a landing page led by an AI summary, made the founder’s keynote at TEAM ’26. Then customers told us it was overwhelming and they doubted where the data came from. Polishing it wouldn’t fix either problem, and under CEO scrutiny, a second miss would cost far more than a week. Nobody asked me to change course. I took the case to the Head of Design and got a week to pivot fully.",
        ],
        images: [shots.strategyPhones, shots.strategySnapshot, [shots.strategyBriefingStand, shots.strategyBriefingHeadline, shots.strategyBriefingWeekly]],
      },
      {
        label: "Leaders wanted a briefing, not a dashboard",
        body: [
          "Two rounds of exploration and critique later, the answer was clear. The briefing leads on the left, and the evidence sits on the right. Leaders read one clear story first, which solved overload. When they doubt it, they check it against the source, which solved trust. We gave up density for clarity, and it was the direction that changed the founder’s mind.",
        ],
        images: [[shots.strategyAgentSplit, shots.strategyAgentDark, shots.strategyAgentBoard]],
      },
      {
        label: "An insight only matters if a leader acts on it",
        body: [
          "So every insight opens a thread with Rovo, Atlassian’s AI assistant, with actions like “Message [Name] about [topic].” Under usage-based pricing, more Rovo use means more revenue, which gave leadership a business reason to back the design. A headless version, shaped by a skill I wrote, brings the same briefing into the tools leaders already use.",
        ],
        images: [shots.strategyBriefingStable, shots.strategyMcp, shots.strategyMcpContinued],
      },
      {
        images: [shots.strategyForYouLive, shots.strategyCursor],
      },
      {
        label: "The founder got a direction to believe in",
        list: [
          { lead: "Reach:", rest: "It’s the direction for the whole Strategy Collection, covering insight patterns, data viz, updates, and skills. Design leadership is taking the format to other collections." },
          { lead: "Leadership:", rest: "CEO and Head of Product sign-off. Featured in the founder’s keynotes at TEAM ’26 and TEAM EU." },
          { lead: "Customers:", rest: "Six pilot customers, a deliberately small group at the pre-PMF stage." },
        ],
        after: "“Pure magic.” — Atlassian design leadership",
      },
      {
        label: "What I believe now",
        body: [
          "When the product isn’t right and the org wants speed, ask for time. A week felt expensive. A second miss would have cost the collection.",
        ],
      },
    ],
  },
  {
    slug: "post-office",
    title: "Post Office",
    meta: "Rewriting how Atlassian talks to its users, while being asked to grow MAU",
    tags: ["Platform", "Design system", "Adopted company-wide"],
    company: "Atlassian",
    summary:
      "Leading Courier, Post Office’s pattern library at Atlassian, and shipping @atlaskit/spotlight to unify in-product messaging.",
    image: "/images/post-office-hero.png",
    mark: AtlassianMark,
    tint: "bg-tile-post-office",
    palette: "palette-post-office",
    previous: "strategic-intelligence",
    next: "campaign-manager",
    hero: shots.postOfficeHero,
    sections: [
      {
        body: [
          "Atlassian’s ten-year-old onboarding spotlight blocked users in 1,100+ places, and its conversion looked great because of it. I chose to remove the blocking layer, knowing the metric would drop. It did, and we held the line. Sentiment rose, Spotlight reached 100% adoption, and 16 teams now build on the system.",
        ],
      },
      {
        label: "At a glance",
        facts: [
          { label: "My role:", value: "Lead Product Designer for Post Office, Atlassian’s messaging platform, May to September 2025" },
          { label: "Outcome:", value: "16 teams adopted the guidelines, and Spotlight replaced a ten-year-old component across 1,100+ usages" },
        ],
      },
      {
        label: "The product and its users",
        body: [
          "Post Office is the platform behind every message Atlassian sends: in-product, email, push, and chat. It has two sets of users. One is Atlassian’s customers, on the receiving end of every message. The other is the dozens of product and growth teams who build those messages to onboard, announce, and upsell. Every decision had to work for both.",
        ],
      },
      {
        label: "Every team built its own messages, and customers paid for it",
        body: [
          "Every team built its own messages. Customers got popovers fighting for the same screen, and so many messages that they opted out, and an opt-out is a channel you rarely get back. No one owned messaging end to end, so any fix had to work across dozens of teams without stalling their roadmaps.",
        ],
        images: [shots.postOfficeNoise],
      },
      {
        label: "Fix the system, not the messages",
        body: [
          "I audited messages across Atlassian and ran a workshop with designers from across the company. Out of that came guidelines built on four principles: target precisely, don’t derail users, give users control, and work together. A Level of Attention framework makes teams justify volume before they turn it up. Courier, our pattern library on the design system, has fatigue controls built in.",
        ],
        images: [shots.postOfficeCourier, shots.postOfficeAttention, shots.postOfficeMoments],
      },
      {
        label: "The rules came from a team chasing the same number",
        body: [
          "My own team was running MAU experiments in Confluence the whole time. Writing rules against the tactics we were measured on was uncomfortable, and it’s why the guidelines held up: they came from a team chasing the same number as everyone else. Jira and Confluence now check every experiment against them before it ships.",
        ],
        images: [shots.postOfficeSpotlight, shots.postOfficeFlags, shots.postOfficeChannels],
      },
      {
        label: "A ten-year-old purple box that three in four people dismissed",
        body: [
          "For ten years, Atlassian’s onboarding spotlight was a “purple box.” It ran in 1,100+ places, blocked users until they clicked through, and three in four dismissed it. We rebuilt it as a non-blocking Spotlight. Jenny Lou and I embedded with the design system team for a sprint so they would own it long term. We migrated in waves, and AI tooling from Sam, my engineering partner, handled 20–30% of migrations without touching owning teams.",
        ],
        images: [shots.postOfficeOnboarding, shots.postOfficeHome, shots.postOfficeAcrossApps, shots.postOfficeFigma],
      },
      {
        label: "Dismissals rose. We held the line.",
        body: [
          "Then dismissals went up. On a dashboard, it looked like we’d made it worse, and Trello asked to block dismissal again. But the old conversion rate had been trapping people, not measuring intent. We stayed flexible on form and firm on behavior: yes to Trello’s button color, no to the trap. Rolling research showed fewer, better-targeted spotlights, and sentiment improved.",
        ],
        images: [shots.postOfficeUsage],
      },
      {
        label: "Other teams build on it now",
        list: [
          { lead: "Reach:", rest: "16 teams adopted the guidelines and pattern library. Jira and Confluence check every experiment against them." },
          { lead: "Spotlight:", rest: "100% adoption across 1,100+ usages, owned long term by the design system team." },
          { lead: "Users:", rest: "Customer sentiment improved after the non-blocking launch." },
          { lead: "Business:", rest: "Email social proof and personalization experiments drove a statistically significant +1.16% lift in D28 MAU, about 15,900 annualized users." },
        ],
      },
      {
        label: "What I believe now",
        body: [
          "A metric that drops when you stop trapping people was never measuring intent. Pair the numbers with qualitative research from day one, so the team sees both sides of the trade-off as it happens.",
        ],
      },
    ],
  },
  {
    slug: "campaign-manager",
    title: "Campaign Manager",
    meta: "Turning retailer marketing into a $192M self-serve business",
    tags: ["0-to-1", "Marketplace platform", "$192M GMV"],
    company: "Instacart",
    summary:
      "A self-serve campaign builder for Instacart retailers that grew to $192M in gross merchandising value with 100% retailer adoption.",
    image: "/images/campaign-manager-hero.png",
    mark: CampaignManagerMark,
    tint: "bg-tile-campaign",
    palette: "palette-campaign-manager",
    previous: "post-office",
    next: "strategic-intelligence",
    hero: shots.campaignHero,
    sections: [
      {
        body: [
          "Our org leader wanted retailer marketing folded into Ads Manager. Research with 20 merchandisers showed they weren’t advertisers, so I made the case for their own front end on the shared ads backend. It shipped on a two-week design clock and grew to $192M in GMV against a $136M goal.",
        ],
      },
      {
        label: "At a glance",
        facts: [
          { label: "My role:", value: "Staff Product Designer and design lead, late 2022 to 2024" },
          { label: "Outcome:", value: "$192M in GMV against a $136M goal" },
        ],
      },
      {
        label: "The product and its users",
        body: [
          "Campaign Manager is the self-serve tool retailers on Instacart use to run offers and campaigns. Its users are retailers’ merchandisers, marketers, and eComm managers, whose job is to win shoppers and keep them coming back. Shoppers see the results on the retailer’s storefront and across Instacart. And Instacart needed retailers to fund those savings themselves.",
        ],
        images: [shots.campaignModel],
      },
      {
        label: "Retailers couldn’t tell whether their spend worked, so they didn’t fund it",
        body: [
          "Instacart needed retailers to fund shopper savings themselves. But an ops team set up every campaign by hand, and with no reporting, retailers couldn’t tell whether their spend worked, so they didn’t trust promotions. The real problem wasn’t old tools. Retailers were cut off from the results of their own decisions.",
        ],
        images: [shots.campaignOffers],
      },
      {
        label: "Merchandising isn’t advertising, even on the same plumbing",
        body: [
          "The ads team and our org leader wanted to fold it into Ads Manager, since one tool is more efficient than two. With my researcher, I interviewed about 20 merchandisers and marketers across 5 retailers. Merchandising isn’t advertising: different people run it, with different goals. But the plumbing underneath (targeting, budgeting, billing) overlapped heavily. So retailers got their own front end on the ads backend. That kept the efficiency the ads team wanted and turned the debate from efficiency to user needs.",
        ],
        images: [shots.campaignMvp],
      },
      {
        label: "Two weeks, three templates, and a build I wouldn’t ship",
        body: [
          "Two weeks meant three research-backed templates (acquire, grow basket, win back) and no live previews. Then, weeks before launch, the build came back and it didn’t match the design. Engineering was stretched, and the easy call was to ship and fix it later. I flagged it as not shippable, aligned partners on the bar, and paired with our best front-end engineers down to the CSS. We hit January with a pilot of 4 retailers.",
        ],
        images: [shots.campaignTablet, shots.campaignFramework, [shots.campaignName, shots.campaignTargeting], shots.campaignOffer],
      },
      {
        label: "Retailers should see what shoppers will see",
        body: [
          "While engineering built the MVP, I ran a two-week vision sprint told as a story: a merchandiser building a Mother’s Day campaign and seeing exactly what shoppers would see. It became the team’s backlog and the foundation for our white-label storefront builder. I set its vision and mentored Karol, a senior designer, who executed it.",
        ],
        images: [shots.campaignVision, shots.campaignStorefront, shots.campaignBanner, shots.campaignPromote],
      },
      {
        label: "From a four-retailer pilot to a product line",
        list: [
          { lead: "Business:", rest: "$192M in GMV against a $136M goal, with a 7.9x return on ad spend." },
          { lead: "Shoppers:", rest: "2.2M orders used offers, saving $24M." },
          { lead: "Org:", rest: "It became the self-serve tier of Instacart Marketing Solutions, and Ads Manager adopted our progressive disclosure patterns." },
        ],
        images: [shots.campaignInsights],
      },
      {
        label: "What I believe now",
        body: [
          "When the org argues efficiency, let users break the tie. The research didn’t just win the debate. It kept the efficiency anyway.",
        ],
      },
    ],
  },
];

export function caseStudyHref(slug: CaseStudySlug) {
  return `/work/${slug}` as const;
}

export function getCaseStudy(slug: string) {
  const canonical = canonicalWorkSlug(slug);
  return caseStudies.find((study) => study.slug === canonical);
}

/** Document order, including repeats, so the lightbox walks the page. */
function flattenImages(images: CaseStudySection["images"]) {
  return (images ?? []).flatMap((item) =>
    Array.isArray(item) ? item : [item],
  );
}

export function caseStudyShots(study: CaseStudy) {
  return [
    ...(study.hero ? [study.hero] : []),
    ...(study.heroClip ? [study.heroClip] : []),
    ...study.sections.flatMap((section) => flattenImages(section.images)),
  ];
}

function appendSectionCopy(
  blocks: CaseStudyGuideBlock[],
  section: CaseStudySection,
) {
  if (section.label) {
    blocks.push({ kind: "heading", text: section.label });
  }
  if (section.facts) {
    blocks.push({
      kind: "bullets",
      items: section.facts.map((fact) => ({
        lead: fact.label,
        rest: fact.value,
      })),
    });
  }
  const paragraphs = Array.isArray(section.body)
    ? section.body
    : section.body
      ? [section.body]
      : [];
  for (const paragraph of paragraphs) {
    if (typeof paragraph === "string") {
      blocks.push({ kind: "copy", rest: paragraph });
    } else {
      blocks.push({ kind: "copy", lead: paragraph.lead, rest: paragraph.rest });
    }
  }
  if (section.list) {
    blocks.push({ kind: "bullets", items: section.list });
  }
  const after = Array.isArray(section.after)
    ? section.after
    : section.after
      ? [section.after]
      : [];
  for (const paragraph of after) {
    if (typeof paragraph === "string") {
      blocks.push({ kind: "copy", rest: paragraph });
    } else {
      blocks.push({ kind: "copy", lead: paragraph.lead, rest: paragraph.rest });
    }
  }
  if (section.afterList) {
    blocks.push({ kind: "bullets", items: section.afterList });
  }
  for (const card of section.cards ?? []) {
    blocks.push({ kind: "copy", lead: card.title, rest: "" });
    blocks.push({ kind: "bullets", items: card.points });
  }
}

function appendImageCaptions(
  blocks: CaseStudyGuideBlock[],
  images: CaseStudySection["images"],
  shotIndex: number,
) {
  for (const shot of flattenImages(images)) {
    if (shot.caption?.label) {
      blocks.push({
        kind: "caption",
        text: shot.caption.label,
        shotIndex,
      });
    }
    shotIndex += 1;
  }
  return shotIndex;
}

/** Page copy in reading order, so the lightbox notes panel can follow along. */
export function caseStudyGuide(study: CaseStudy): CaseStudyGuide {
  const blocks: CaseStudyGuideBlock[] = [];
  let shotIndex = 0;

  if (study.hero) {
    if (study.hero.caption?.label) {
      blocks.push({
        kind: "caption",
        text: study.hero.caption.label,
        shotIndex,
      });
    }
    shotIndex += 1;
  }

  for (const section of study.sections) {
    if (section.beforeClip) appendSectionCopy(blocks, section);
  }

  if (study.heroClip) {
    if (study.heroClip.caption?.label) {
      blocks.push({
        kind: "caption",
        text: study.heroClip.caption.label,
        shotIndex,
      });
    }
    shotIndex += 1;
  }

  for (const section of study.sections) {
    if (!section.beforeClip) appendSectionCopy(blocks, section);
    shotIndex = appendImageCaptions(blocks, section.images, shotIndex);
  }

  return {
    title: study.title,
    meta: study.meta,
    tags: study.tags,
    blocks,
  };
}
