import { LucideIcon, Bot, Mic, QrCode, Images, PenSquare, BookOpenCheck, Building2, ShieldCheck, Rocket, Gem, Handshake, HeartHandshake, Users, Newspaper, Briefcase, Gift } from "lucide-react";

export type NavItem = { label: string; href: string };

export type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
  imageAlt: string;
};

export type UseCase = {
  title: string;
  description: string;
  icon: LucideIcon;
  detail: string;
};

export const siteConfig = {
  companyName: "StoryKeeper White Label",
  ctaLabel: "Book a Partner Demo",
  secondaryCtaLabel: "See How It Works",
  demoHref: "/contact",
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "Use Cases", href: "/use-cases" },
    { label: "Contact", href: "/contact" }
  ] satisfies NavItem[],
  assets: {
    heroBookInHand: "https://eadn-wc05-16378574.nxedge.io/uk/wp-content/uploads/sites/14/2025/11/2E0A6687-scaled.webp",
    qrOpenBook: "https://eadn-wc05-16378574.nxedge.io/uk/wp-content/uploads/sites/14/2025/06/qr-book-1024x683.png",
    speakYourStoryComposite: "https://eadn-wc05-16378574.nxedge.io/uk/wp-content/uploads/sites/14/2025/06/img.webp",
    writeItYourselfComposite: "https://eadn-wc05-16378574.nxedge.io/uk/wp-content/uploads/sites/14/2025/06/img-1.webp",
    readHearComposite: "https://eadn-wc05-16378574.nxedge.io/uk/wp-content/uploads/sites/14/2025/06/read-hero-img-opt-1024x666.png",
    promptsPhoneUI: "https://eadn-wc05-16378574.nxedge.io/uk/wp-content/uploads/sites/14/2025/06/why-img-1.jpg",
    recordPhoneUI: "https://eadn-wc05-16378574.nxedge.io/uk/wp-content/uploads/sites/14/2025/06/why-img-3.jpg",
    reviewTabletUI: "https://eadn-wc05-16378574.nxedge.io/uk/wp-content/uploads/sites/14/2025/06/why-img-4.jpg",
    archiveLaptopUI: "https://eadn-wc05-16378574.nxedge.io/uk/wp-content/uploads/sites/14/2025/06/why-img-6.jpg",
    coverFamilyKeepsakes: "https://eadn-wc05-16378574.nxedge.io/uk/wp-content/uploads/sites/14/2025/06/33-1-scaled-e1731069830924.webp",
    coverMomGuidingLight: "https://eadn-wc05-16378574.nxedge.io/uk/wp-content/uploads/sites/14/2025/06/29-1-scaled-e1731069961485.webp",
    coverTheTwoOfUs: "https://eadn-wc05-16378574.nxedge.io/uk/wp-content/uploads/sites/14/2025/06/20_2-2.webp",
    coverLoveStory: "https://eadn-wc05-16378574.nxedge.io/uk/wp-content/uploads/sites/14/2025/06/book-5.webp"
  },
  homepage: {
    hero: {
      title: "Offer a Premium Storytelling Experience Under Your Brand",
      subtitle:
        "White-label StoryKeeper so your customers see your brand while StoryKeeper handles service, support, production, printing, and fulfillment behind the scenes.",
      supportLine:
        "Two flexible storytelling modes. Premium printed outcomes. Minimal operational lift for your team."
    },
    valueStrip: [
      { title: "Your Brand in Front", body: "Present a branded storytelling offer that fits your positioning." },
      { title: "StoryKeeper Behind It", body: "We run the service stack from intake through fulfillment." },
      { title: "Fast to Launch", body: "Start with a focused pilot, then expand at your pace." },
      { title: "Premium End-Customer Experience", body: "Deliver meaningful digital and printed outcomes with quality controls." }
    ],
    launchSteps: [
      "Align the partner brand",
      "Configure the experience",
      "Launch a pilot",
      "Scale with confidence"
    ],
    faq: [
      {
        question: "Will this feel truly on-brand?",
        answer:
          "Yes. The customer-facing experience can be presented under your brand identity while StoryKeeper powers delivery in the background."
      },
      {
        question: "How much internal work is required?",
        answer:
          "Most teams keep internal effort focused on brand, approvals, and distribution strategy. StoryKeeper handles core operations and execution."
      },
      {
        question: "Who handles customer support?",
        answer:
          "StoryKeeper handles customer support, production support, and fulfillment-related service behind the scenes."
      },
      {
        question: "How is quality maintained?",
        answer:
          "Quality is maintained through structured workflows, professional editing options, and consistent production standards for print and delivery."
      },
      {
        question: "Can partners offer both service modes?",
        answer:
          "Absolutely. Partners can offer Speak Your Story and Write It Yourself together so customers can choose the format that suits them best."
      },
      {
        question: "How much control does the partner keep?",
        answer:
          "You keep control of brand presentation, strategic fit, and go-to-market decisions while StoryKeeper handles operational delivery."
      }
    ]
  }
};

export const serviceModes = [
  {
    slug: "speak",
    title: "Speak Your Story",
    summary: "A guided, voice-first or video-first storytelling mode for natural memory capture.",
    bullets: [
      "Speak memories naturally by voice or video",
      "Turn recordings into polished written stories",
      "Preserve original recordings with QR-linked playback"
    ],
    image: siteConfig.assets.speakYourStoryComposite,
    imageAlt: "Speak your story interface and audio-first capture experience"
  },
  {
    slug: "write",
    title: "Write It Yourself",
    summary: "A flexible writing mode for customers who prefer typing with optional voice support.",
    bullets: [
      "Type at your own pace",
      "Use voice-to-text when helpful",
      "Refine drafts with rewrite tools"
    ],
    image: siteConfig.assets.writeItYourselfComposite,
    imageAlt: "Write it yourself interface with editing workflow"
  }
];

export const modelOwnership = {
  partnerOwns: ["Brand positioning", "Customer-facing presentation", "Distribution", "Approvals", "Strategic fit"],
  storyKeeperHandles: ["Customer service", "Production workflow", "Printing", "Fulfillment", "Delivery operations"]
};

export const features: Feature[] = [
  { title: "AI Interviewer", description: "Offer guided prompts that help customers unlock meaningful memories and stories.", icon: Bot, image: siteConfig.assets.promptsPhoneUI, imageAlt: "Phone showing guided prompts" },
  { title: "Voice-to-Text", description: "Let customers dictate naturally, then convert speech into editable story drafts.", icon: Mic, image: siteConfig.assets.recordPhoneUI, imageAlt: "Phone showing recording and dictation" },
  { title: "QR Playback", description: "Embed QR-enabled playback so readers can hear or watch original memories.", icon: QrCode, image: siteConfig.assets.qrOpenBook, imageAlt: "Open book with QR playback support" },
  { title: "Photo-Rich Storytelling", description: "Combine words and images for richer narratives and more personal keepsakes.", icon: Images, image: siteConfig.assets.archiveLaptopUI, imageAlt: "Laptop showing photo storytelling archive" },
  { title: "Professional Editing", description: "Use editorial support to raise readability while keeping authentic voice intact.", icon: PenSquare, image: siteConfig.assets.reviewTabletUI, imageAlt: "Tablet showing story review and editing" },
  { title: "Printed Book Delivery", description: "Deliver premium, full-colour hardcover books through managed production and fulfillment.", icon: BookOpenCheck, image: siteConfig.assets.coverLoveStory, imageAlt: "Printed hardcover storytelling book" }
];

export const useCases: UseCase[] = [
  { title: "Membership Organizations", description: "Add a high-value storytelling benefit to member programs and engagement initiatives.", icon: Building2, detail: "Useful for organizations that want deeper member connection through meaningful, branded storytelling offerings." },
  { title: "Senior Living & Care", description: "Support legacy storytelling and family connection through structured memory capture.", icon: HeartHandshake, detail: "Helpful when teams want a dignified, premium service without building internal content operations." },
  { title: "Family & Heritage Brands", description: "Extend heritage-focused offerings with long-form stories and premium printed outcomes.", icon: ShieldCheck, detail: "Works well for brands that already center identity, tradition, and personal history." },
  { title: "Publishers & Media Brands", description: "Launch branded storytelling formats that complement editorial or audience offerings.", icon: Newspaper, detail: "A practical fit for media teams exploring premium narrative products beyond standard content formats." },
  { title: "Employers & Employee Experience", description: "Create milestone and recognition storytelling programs that feel thoughtful and personal.", icon: Briefcase, detail: "A good option for organizations investing in culture, retention, and long-term employee appreciation." },
  { title: "Gifting / Milestone Businesses", description: "Offer story-based premium products for life events, anniversaries, and major milestones.", icon: Gift, detail: "Strong for brands that want to enrich milestone offerings with emotional depth and lasting physical outcomes." }
];

export const valueIcons = [Handshake, ShieldCheck, Rocket, Gem];
export const printedGallery = [
  siteConfig.assets.coverFamilyKeepsakes,
  siteConfig.assets.coverMomGuidingLight,
  siteConfig.assets.coverTheTwoOfUs,
  siteConfig.assets.coverLoveStory
];
