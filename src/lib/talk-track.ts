export type TalkCue = {
  /** Gallery image this beat is read against. */
  src: string;
  title: string;
  onScreen: string;
  paragraphs: string[];
};

const campaignManager: TalkCue[] = [
  {
    src: "/images/campaign-manager-hero.png",
    title: "Brand overview on the laptop",
    onScreen: "the hero shot, a laptop showing the retailer's brand overview.",
    paragraphs: [
      "This one’s from Instacart. The hardest call: our org leader wanted retailer marketing folded into Ads Manager. Research with 20 merchandisers told me retailers weren’t advertisers, so I made the case for their own front end on the shared ads backend, with two weeks of design time to ship it. This is where it ended up: a retailer looking at their own results, in a product that drove $192 million in GMV against a $136 million goal.",
    ],
  },
  {
    src: "/images/campaign-manager-offers.webp",
    title: "The old Unata offers admin",
    onScreen: "the legacy offers admin, a table of draft offers above a free-delivery form.",
    paragraphs: [
      "This is what we replaced. Most retailers never saw it, because our ops team ran it for them. And with no reporting, they had no idea whether their spend worked. If they didn’t trust promotions, they weren’t going to fund them.",
    ],
  },
  {
    src: "/images/campaign-manager-capabilities.webp",
    title: "Research on merchandising vs. ads",
    onScreen: "three cards on merchandising vs. ads, different outcomes, and overlapping capabilities, with the recommendation.",
    paragraphs: [
      "The biggest fight was where this should live. The ads team and our org leader wanted to fold it into Ads Manager. That’s a fair instinct, since one tool is cheaper than two. So my researcher and I talked to about 20 merchandisers across five retailers. Merchandising isn’t advertising, but the plumbing overlaps. So retailers got their own front end on the ads backend. We kept the efficiency and won the debate on user needs.",
    ],
  },
  {
    src: "/images/campaign-manager-create.webp",
    title: "The create step",
    onScreen: "the campaign builder's create step, with acquire, grow basket, and win-back cards and a phone preview.",
    paragraphs: [
      "Two weeks meant scoping hard: three templates and no live previews. Then, weeks before launch, the build came back and it wasn’t what we designed. The easy call was to ship it and fix it later. Instead I flagged it as not shippable and paired with our best front-end engineers, down to the CSS. We didn’t slip.",
    ],
  },
  {
    src: "/images/campaign-manager-vision.webp",
    title: "The vision sprint",
    onScreen: "a Mother's Day campaign in the storefront builder, with a mobile preview of every page it touches.",
    paragraphs: [
      "But a pilot isn’t a platform. While engineering built the MVP, I ran a two-week vision sprint, told as a story: a merchandiser building a Mother’s Day campaign and seeing every page it touches. It became the team’s backlog.",
    ],
  },
  {
    src: "/images/campaign-manager-storefront.webp",
    title: "The storefront builder",
    onScreen: "the live storefront editor, with the mobile preview open and an Add Section menu.",
    paragraphs: [
      "And it became this, the piece I’m proudest of. Retailers edit their storefront visually and see exactly what shoppers will see. I set the vision and mentored Karol, the senior designer who executed it.",
    ],
  },
  {
    src: "/images/campaign-manager-insights.webp",
    title: "Brand overview insights",
    onScreen: "insights showing performance, category mix, products in active campaigns, and page metrics.",
    paragraphs: [
      "The loop closes here. Retailers finally see whether their spend works. A four-retailer pilot became the self-serve tier of Instacart Marketing Solutions: $192 million in GMV against a $136 million goal, and $24 million saved by shoppers. Ads Manager even adopted our patterns.",
      "What I took from it: when the org argues efficiency, let users break the tie. The research didn’t just win the debate. It kept the efficiency anyway.",
    ],
  },
];

const postOffice: TalkCue[] = [
  {
    src: "/images/post-office-hero.png",
    title: "A spotlight on Atlassian Home",
    onScreen: "a laptop showing Atlassian Home, with a spotlight welcoming you in.",
    paragraphs: [
      "This is from Post Office at Atlassian, the platform behind every message the company sends. The hardest call: our ten-year-old onboarding spotlight blocked users in over 1,100 places, and its conversion looked great because of it. I chose to remove the trap, knowing the number would drop. It did, and we held the line. Here’s why, and what it took.",
    ],
  },
  {
    src: "/images/post-office-noise.webp",
    title: "The purple-box pile-up",
    onScreen: "a Confluence page crowded with overlapping purple boxes, flags, and spotlights.",
    paragraphs: [
      "Here’s where we started. Every team built its own messages, and nobody coordinated, so a single Confluence page could look like this. Customers opted out, and an opt-out is a channel you rarely get back. And no one owned messaging, so any fix had to work across dozens of teams without slowing them down.",
    ],
  },
  {
    src: "/images/post-office-courier.webp",
    title: "Courier’s principles and intensity levels",
    onScreen: "Courier's messaging principles, four intensity levels from subtle to notable, and the guidance pages in Confluence.",
    paragraphs: [
      "So instead of fixing messages one at a time, I went after the system that makes them. I audited messages across the company and ran a cross-company workshop. That produced four principles, a framework that makes teams justify how loud a message is, and Courier, a pattern library with fatigue controls built in.",
    ],
  },
  {
    src: "/images/post-office-channels.webp",
    title: "Experiment: side panel banners, media flags, and email",
    onScreen: "the same messaging system across channels, with in-product flags, a Confluence page, and an email digest.",
    paragraphs: [
      "Here’s the uncomfortable part. While I wrote those rules, my team was running MAU experiments like these, because the whole org was chasing monthly actives. I was writing rules against the tactics we were measured on. That’s exactly why the guidelines held up: they came from a team chasing the same number. Jira and Confluence now check every experiment against them before it ships.",
    ],
  },
  {
    src: "/images/post-office-onboarding.webp",
    title: "The purple box vs. Spotlight",
    onScreen: "Confluence Home with the old purple Welcome box, next to Atlassian Home with Spotlight's dark Welcome Home tooltip.",
    paragraphs: [
      "Then came the hardest test. On the left is the purple box: ten years old, in 1,100 places, blocking you until you clicked. Three in four people dismissed it. On the right is the new Spotlight. It points at one thing and gets out of your way.",
    ],
  },
  {
    src: "/images/post-office-across-apps.webp",
    title: "Spotlight across apps and collections",
    onScreen: "Spotlight across Home, Teamwork, Focus, Bitbucket, Jira Service Management, and Discovery.",
    paragraphs: [
      "To get there, Jenny Lou and I embedded with the design system team for a sprint, so they’d own the component long term and we’d drive design and adoption. We migrated in waves, and Sam’s AI tooling handled up to 30 percent of migrations on its own.",
    ],
  },
  {
    src: "/images/post-office-usage.webp",
    title: "Spotlight usage guidance",
    onScreen: "the ADS Spotlight usage page, with guidance for a single-step spotlight on a Jira board.",
    paragraphs: [
      "Then the numbers dropped. Once people could scroll past, dismissals went up. On a dashboard, it looked like we’d made it worse, and Trello asked to block dismissal again. We held the line: flexible on form, firm on behavior. Sentiment went up, Spotlight hit 100 percent adoption, and 16 teams now build on the system.",
      "What I took from it: a metric that drops when you stop trapping people was never measuring intent.",
    ],
  },
];

const strategicIntelligence: TalkCue[] = [
  {
    src: "/images/strategy-collection-tablet-1.mp4",
    title: "The briefing on a tablet",
    onScreen: "a film of a tablet on a desk showing a Strategic Intelligence briefing.",
    paragraphs: [
      "This is Strategic Intelligence, what I’m leading at Atlassian right now. V1 made the founder’s keynote, and then leaders told us it was too much and they didn’t trust its data. So I had to decide how an AI briefing could say less while proving more. I bet a week on a full pivot: one clear story first, the evidence beside it. That’s the direction that won over a skeptical founder, and here’s how we got there.",
    ],
  },
  {
    src: "/images/strategy-collection-clip.mp4",
    title: "What is the Strategy Collection?",
    onScreen: "the Strategy Collection film, opening on a chess pawn and rook.",
    paragraphs: [
      "Some context on why that mattered. Strategic Intelligence is part of the Strategy Collection, Atlassian’s move from the tools teams use to the decisions leaders make. When I started in January, we were pre-product-market fit, the founder doubted the direction, and the backend was brittle. The collection was on life support.",
    ],
  },
  {
    src: "/images/strategy-collection-job.webp",
    title: "Bradley’s job to be done",
    onScreen: "Bradley’s card with his job to be done.",
    paragraphs: [
      "We designed for the executive first. He needs an accurate pulse on execution so he can change course with confidence. Today he gets it from slide decks that take analysts weeks to build, while the real signal sits in Jira and Confluence.",
    ],
  },
  {
    src: "/images/strategy-collection-snapshot.webp",
    title: "V1’s snapshot",
    onScreen: "a strategic snapshot for Olivia, with 29 of 40 focus areas needing attention.",
    paragraphs: [
      "V1 led with an AI summary, and it made the keynote. Then we listened. Customers found it overwhelming and doubted the data. Look at this screen: 29 of 40 focus areas need attention, and nothing tells a leader which ones matter. Nobody was asking me to change course. But I didn’t think polishing this would fix either problem, and a second miss in front of the CEO would cost far more than a week. So I took it to our Head of Design and got the week.",
    ],
  },
  {
    src: "/images/strategy-collection-agent-split.webp",
    title: "Round two: the dual-panel layout",
    onScreen: "an agent-first briefing with a large ARR on track headline, suggested prompts, and insight cards with charts.",
    paragraphs: [
      "Two rounds of exploration and critique later, this is what won. The briefing leads on the left, and the evidence sits on the right. Leaders read one clear story first, so no overload. When they doubt it, the source is right there, so they can trust it. We traded density for clarity, and this is the direction that changed the founder’s mind.",
    ],
  },
  {
    src: "/images/strategy-collection-briefing-stable.mp4",
    title: "Where we landed",
    onScreen: "a film of a curated briefing for Olivia, titled “Fill 12 open positions to unblock two focus areas,” with insight cards and a Rovo prompt.",
    paragraphs: [
      "But a briefing only matters if leaders act on it. So every insight opens a conversation with Rovo, with actions like “Message [Name] about [topic].” Atlassian charges by usage now, so more Rovo use means more revenue. That gave leadership a business reason to back the design, not just a UX one.",
    ],
  },
  {
    src: "/images/strategy-collection-mcp-1.mp4",
    title: "The briefing without our interface",
    onScreen: "a film of a Cursor session writing a weekly briefing prompt with Atlassian Rovo MCP tools.",
    paragraphs: [
      "We also took it headless. This is the same briefing running through our MCP inside Cursor, shaped by a skill I wrote. A leader gets the same story wherever they already work.",
    ],
  },
  {
    src: "/images/strategy-collection-for-you-page.png",
    title: "Inside the For you page",
    onScreen: "the Focus For you page, with a curated briefing across eight focus areas and insight cards.",
    paragraphs: [
      "Where it landed: the CEO signed off, both versions were in the founder’s keynotes, and we have six pilot customers. More importantly, it’s now the direction for the whole collection, and design leadership is taking it to other collections. They called it “pure magic.”",
      "What I took from it: when the product isn’t right and the org wants speed, ask for time. A week felt expensive. A second miss would have cost the collection.",
    ],
  },
];

const tracks: Record<string, TalkCue[]> = {
  "campaign-manager": campaignManager,
  "post-office": postOffice,
  "strategic-intelligence": strategicIntelligence,
};

export function hasTalkTrack(slug: string) {
  return Object.prototype.hasOwnProperty.call(tracks, slug);
}

export function talkCueFor(slug: string, src: string) {
  return tracks[slug]?.find((cue) => cue.src === src) ?? null;
}
