"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type ResourceCategory =
  | "Directories"
  | "Communities"
  | "Events"
  | "Digital Prospecting"
  | "Partnerships"
  | "Government";

interface Resource {
  name: string;
  category: ResourceCategory;
  url: string;
  effort: "Low" | "Medium" | "High";
  outcome: string;
  play: string;
}

const resources: Resource[] = [
  {
    name: "Enterprise Singapore Franchise Directory",
    category: "Government",
    url: "https://www.enterprisesg.gov.sg/industries/type/franchising",
    effort: "Low",
    outcome: "Official list of brands expanding in Singapore with franchise info.",
    play: "Filter by sector then reach out via listed contact email/phone.",
  },
  {
    name: "Franchising & Licensing Association Singapore",
    category: "Communities",
    url: "https://www.flasingapore.org",
    effort: "Medium",
    outcome: "Network of franchise owners, consultants and investors.",
    play: "Join as an associate, attend monthly pitch nights, DM presenters.",
  },
  {
    name: "LinkedIn Advanced Search",
    category: "Digital Prospecting",
    url: "https://www.linkedin.com/search/results/people/",
    effort: "Low",
    outcome: "Find franchise development leads by job title and location.",
    play: "Search “franchise development” + “Singapore”, filter by 2nd degree, send value-led connect message.",
  },
  {
    name: "SME Portal Business Matching",
    category: "Government",
    url: "https://www.enterprisesg.gov.sg/financial-assistance/business-matching",
    effort: "Medium",
    outcome: "Government-supported matching program for local SME partnerships.",
    play: "Submit franchisor profile, leverage free advisory sessions for curated introductions.",
  },
  {
    name: "Singapore Entrepreneurs Network Meetup",
    category: "Events",
    url: "https://www.meetup.com/entrepreneurs-singapore/",
    effort: "Medium",
    outcome: "Offline events with SME owners exploring growth avenues.",
    play: "Volunteer to share mini-talk on franchising, collect interest via QR form.",
  },
  {
    name: "Seedly & HardwareZone Forums",
    category: "Communities",
    url: "https://forums.hardwarezone.com.sg/forums/entrepreneurship.24/",
    effort: "Medium",
    outcome: "Active Singapore forums with retail investor and SME traffic.",
    play: "Publish AMA-style post about franchise ROI, invite DMs for discovery call.",
  },
  {
    name: "AngelCentral Syndicate Mailing List",
    category: "Partnerships",
    url: "https://www.angelcentral.co/join-us",
    effort: "Low",
    outcome: "Investors backing F&B and service concepts looking for expansion partners.",
    play: "Offer co-hosted webinar on franchising economics, collect leads from registrants.",
  },
  {
    name: "Carousell Business Section",
    category: "Digital Prospecting",
    url: "https://www.carousell.sg/categories/businesses-for-sale-1506/",
    effort: "High",
    outcome: "Users listing franchise resale and business opportunities.",
    play: "Reach out to listers with franchise upgrade offer and request introductions.",
  },
  {
    name: "Startup Grind Singapore",
    category: "Events",
    url: "https://www.startupgrind.com/singapore/",
    effort: "Low",
    outcome: "Monthly events featuring founders exploring regional expansion.",
    play: "Sponsor pizza (in-kind) for speaking slot, capture attendees via QR.",
  },
  {
    name: "Reddit r/singapore + r/askSingapore",
    category: "Communities",
    url: "https://www.reddit.com/r/singapore/",
    effort: "Low",
    outcome: "Crowdsourced discussions from aspiring business owners.",
    play: "Post free franchise readiness checklist, link to notion form for follow-up.",
  },
  {
    name: "SG Biz Mart Facebook Groups",
    category: "Digital Prospecting",
    url: "https://www.facebook.com/groups/sgbizmart",
    effort: "Medium",
    outcome: "Local SMEs sourcing new opportunities and partnerships.",
    play: "Share success story carousel, invite interested owners to free audit call.",
  },
  {
    name: "Polytechnic Entrepreneur Clubs",
    category: "Partnerships",
    url: "https://www.sp.edu.sg/sp/cec/student-life/clubs-and-societies",
    effort: "High",
    outcome: "Ambitious students seeking small-ticket ventures.",
    play: "Offer campus challenge with franchise concept canvas + mentorship for winners.",
  },
];

const quickWins = [
  {
    title: "Launch a niche lead magnet landing page",
    detail:
      "Offer a free “Singapore Franchise Readiness Checklist” on Notion. Promote it across LinkedIn and local forums to collect emails.",
  },
  {
    title: "Schedule 6 virtual coffees with franchisors",
    detail:
      "Identify 15 brands via EnterpriseSG directory, send personalised invites for a 15-minute insight call, track in a simple CRM sheet.",
  },
  {
    title: "Host a zero-cost webinar with an ecosystem partner",
    detail:
      "Co-host with FLA Singapore or AngelCentral. Use Zoom free plan, promote via Eventbrite and LinkedIn events for inbound sign-ups.",
  },
  {
    title: "Mine community threads for hidden leads",
    detail:
      "Monitor Reddit, HardwareZone and Facebook group posts weekly. Reply thoughtfully and DM posters requesting franchise guidance.",
  },
];

const weeklyPlan = [
  {
    week: "Week 1 · Discovery",
    focus: [
      "Validate top 3 franchise buyer personas (corporate exec, SME owner, investor).",
      "Build Notion-based lead tracker and outreach scripts.",
      "Publish checklist landing page; seed with 5 LinkedIn posts.",
    ],
  },
  {
    week: "Week 2 · Outreach",
    focus: [
      "Send 40 personalised LinkedIn invites using advanced search filters.",
      "DM 10 EnterpriseSG directory contacts with a 3-step nurture sequence.",
      "Secure speaking slot or AMA within FLA/AngelCentral communities.",
    ],
  },
  {
    week: "Week 3 · Events & Partnerships",
    focus: [
      "Host a 30-minute live webinar with Q&A (Zoom/LinkedIn Live).",
      "Attend 2 local meetups; collect warm intros via QR form (Typeform/Google Forms).",
      "Collaborate with a consultant or broker to cross-share databases.",
    ],
  },
  {
    week: "Week 4 · Conversion",
    focus: [
      "Book follow-up strategy sessions with engaged leads and present case studies.",
      "Share testimonial snippets on LinkedIn, tag engaged prospects.",
      "Analyse conversion metrics; double down on the best-performing channel.",
    ],
  },
];

const outreachTemplates = [
  {
    label: "LinkedIn DM (after connection)",
    body: `Hi {{firstName}}, noticed you're leading growth at {{company}}. I'm building a free resource that maps how Singapore brands scale via franchising without heavy upfront capital. Happy to share a tailored checklist for {{company}}—keen for a 15-min chat next week?`,
  },
  {
    label: "Reddit / Forum Reply",
    body: `If you're exploring franchising in Singapore, I put together a free Notion checklist covering legal, finance, and marketing steps. Drop me a DM and I'll send it over together with a few case studies from local brands.`,
  },
  {
    label: "Partnership Email",
    body: `Subject: Co-create a franchise growth clinic for your community\n\nHi {{partnerName}},\n\nI'm hosting a zero-cost franchise readiness clinic for Singapore SMEs. Your members get a private audit + Q&A, and we handle the playbook. We can co-brand the session and share attendee leads. Up for a quick sync to explore this?`,
  },
];

const leadMagnets = [
  {
    name: "Franchise Readiness Scorecard",
    format: "Google Sheet + auto scoring",
    hook: "Immediate score with personalised next steps so prospects opt-in.",
  },
  {
    name: "Unit Economics Calculator",
    format: "Interactive Airtable or Causal model",
    hook: "Helps investors forecast payback period, encouraging consult requests.",
  },
  {
    name: "Singapore Franchise Playbook PDF",
    format: "10-page Canva document",
    hook: "Summarise case studies, local regulations, grants cheat sheet.",
  },
];

const personas = [
  {
    title: "Corporate Career Switcher",
    trigger: "Looking to exit corporate life but wants proven model.",
    channels: "LinkedIn groups, Meetup founders circles, angel investor newsletters.",
  },
  {
    title: "Existing SME Owner",
    trigger: "Wants to add a new revenue stream with minimal setup risk.",
    channels: "EnterpriseSG programs, HardwareZone, SG Biz Mart groups.",
  },
  {
    title: "Investor Syndicate Lead",
    trigger: "Searching for scalable concepts for their portfolio.",
    channels: "AngelCentral, BANSEA, Startup Grind events.",
  },
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] =
    useState<ResourceCategory | "All">("All");
  const [copiedTemplate, setCopiedTemplate] = useState<string | null>(null);

  const categories = useMemo(
    () => ["All", ...new Set(resources.map((item) => item.category))],
    []
  );

  const filteredResources = useMemo(() => {
    if (selectedCategory === "All") return resources;
    return resources.filter((resource) => resource.category === selectedCategory);
  }, [selectedCategory]);

  const handleCopy = (text: string) => {
    if (typeof navigator === "undefined" || !navigator.clipboard) {
      return;
    }
    navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopiedTemplate(text);
        window.setTimeout(() => setCopiedTemplate(null), 1800);
      })
      .catch(() => setCopiedTemplate(null));
  };

  return (
    <div className="min-h-screen bg-neutral-50 pb-24 text-neutral-900">
      <header className="relative overflow-hidden border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-col gap-10 px-6 pb-20 pt-16 md:px-10">
          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase text-neutral-500">
                Singapore Franchise Growth Playbook
              </span>
              <h1 className="text-3xl font-semibold leading-tight text-neutral-900 sm:text-4xl">
                Find high-intent franchisee leads in Singapore without buying
                lists.
              </h1>
            </div>
            <div className="hidden shrink-0 rounded-full border border-neutral-200 bg-neutral-100 px-4 py-2 text-xs font-medium uppercase tracking-wide text-neutral-700 md:block">
              Actionable · Free Channels Only · Verified 2024
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-[1.4fr_1fr] md:items-start">
            <p className="text-base leading-relaxed text-neutral-700">
              Launch a zero-dollar acquisition engine tailored to the local
              ecosystem. The guide below curates the best government resources,
              communities, and partnership plays that founders in Singapore use
              to recruit franchisees. Start with the quick wins, then execute the
              weekly operating cadence.
            </p>
            <div className="rounded-xl border border-neutral-200 bg-neutral-900 p-[1px]">
              <div className="flex h-full flex-col gap-3 rounded-[14px] bg-white p-5">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
                  3 Signals You’re Ready
                </h2>
                <ul className="space-y-2 text-sm text-neutral-700">
                  <li>• Documented SOPs and unit economics for replication</li>
                  <li>• At least one profitable pilot outlet in Singapore</li>
                  <li>
                    • Capacity to provide onboarding and ongoing franchise support
                  </li>
                </ul>
                <span className="mt-1 text-xs font-medium uppercase tracking-[0.08em] text-emerald-600">
                  If any are missing, prioritise ops first before scaling lead gen.
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-5xl flex-col gap-16 px-6 pt-14 md:px-10">
        <section className="grid gap-4">
          <h2 className="text-2xl font-semibold text-neutral-900">
            Zero-cost quick wins to run this week
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {quickWins.map((item) => (
              <div
                key={item.title}
                className="group rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
                  Quick Play
                </div>
                <h3 className="mt-2 text-lg font-semibold text-neutral-900">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <h2 className="text-2xl font-semibold text-neutral-900">
              Channel explorer · Free lead sources
            </h2>
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category as typeof selectedCategory)}
                  className={`rounded-full border px-4 py-1 text-sm font-medium transition ${
                    selectedCategory === category
                      ? "border-neutral-900 bg-neutral-900 text-white"
                      : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {filteredResources.map((resource) => (
              <div
                key={resource.name}
                className="flex h-full flex-col gap-4 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wide text-emerald-600">
                      {resource.category}
                    </div>
                    <h3 className="mt-1 text-lg font-semibold text-neutral-900">
                      {resource.name}
                    </h3>
                  </div>
                  <span className="rounded-full border border-neutral-200 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-neutral-500">
                    {resource.effort} effort
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-neutral-700">
                  {resource.outcome}
                </p>
                <p className="text-sm font-medium text-neutral-900">{resource.play}</p>
                <Link
                  href={resource.url}
                  target="_blank"
                  className="mt-auto inline-flex w-fit items-center gap-2 text-sm font-semibold text-emerald-600 hover:text-emerald-700"
                >
                  Open channel →
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 rounded-3xl border border-neutral-200 bg-gradient-to-br from-white via-white to-emerald-50 p-10 shadow-sm">
          <h2 className="text-2xl font-semibold text-neutral-900">
            4-week Singapore franchisee acquisition sprint
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {weeklyPlan.map((week) => (
              <div key={week.week} className="rounded-2xl border border-neutral-200 bg-white/70 p-6">
                <h3 className="text-lg font-semibold text-neutral-900">{week.week}</h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-700">
                  {week.focus.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-emerald-600">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-start">
          <div className="rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-neutral-900">
              Lead magnet ideas that convert in Singapore
            </h2>
            <p className="mt-3 text-sm text-neutral-700">
              Use one as the core opt-in offer for every channel. Build with free
              tools like Notion, Google Sheets, and Canva, then distribute across
              LinkedIn, Telegram, and community threads.
            </p>
            <div className="mt-6 grid gap-4">
              {leadMagnets.map((magnet) => (
                <div key={magnet.name} className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
                  <div className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                    {magnet.format}
                  </div>
                  <h3 className="mt-1 text-lg font-semibold text-neutral-900">
                    {magnet.name}
                  </h3>
                  <p className="mt-2 text-sm text-neutral-700">{magnet.hook}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <div className="rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm">
              <h3 className="text-lg font-semibold text-neutral-900">
                High-converting personas to target
              </h3>
              <div className="mt-4 grid gap-4">
                {personas.map((persona) => (
                  <div key={persona.title} className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
                    <div className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                      {persona.title}
                    </div>
                    <p className="mt-2 text-sm text-neutral-700">
                      Trigger: {persona.trigger}
                    </p>
                    <p className="mt-1 text-sm text-neutral-700">
                      Best channels: {persona.channels}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm">
              <h3 className="text-lg font-semibold text-neutral-900">
                Track progress with a simple stack
              </h3>
              <ul className="mt-3 space-y-3 text-sm text-neutral-700">
                <li>• Notion CRM board to log conversations and next steps.</li>
                <li>• Google Calendar reminders for follow-ups within 48 hours.</li>
                <li>• Loom for 4-minute personalised pitch videos.</li>
                <li>• WhatsApp Broadcast list for nurturing prospects weekly.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="grid gap-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <h2 className="text-2xl font-semibold text-neutral-900">
              Plug-and-play outreach scripts
            </h2>
            <p className="text-sm text-neutral-600">
              Personalise with {"{{placeholder}}"} tags before sending. Rotate channels to avoid fatigue.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {outreachTemplates.map((template) => (
              <div
                key={template.label}
                className="flex h-full flex-col gap-4 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
              >
                <div className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                  {template.label}
                </div>
                <pre className="mt-1 flex-1 whitespace-pre-wrap rounded-xl bg-neutral-50 p-4 text-sm leading-relaxed text-neutral-800">
                  {template.body}
                </pre>
                <button
                  onClick={() => handleCopy(template.body)}
                  className="rounded-full border border-neutral-200 bg-neutral-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-neutral-800"
                >
                  {copiedTemplate === template.body ? "Copied!" : "Copy script"}
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-10 grid gap-4 rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-semibold text-neutral-900">
            Daily execution rhythm
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
              <div className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                Morning (45 mins)
              </div>
              <ul className="mt-3 space-y-2 text-sm text-neutral-700">
                <li>• Review overnight inbound enquiries and reply within 2 hours.</li>
                <li>• Engage new LinkedIn connections with thoughtful comments.</li>
                <li>• Scan forums for fresh franchise interest posts.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
              <div className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                Mid-day (60 mins)
              </div>
              <ul className="mt-3 space-y-2 text-sm text-neutral-700">
                <li>• Run 5 outreach messages customised per persona.</li>
                <li>• Invite partners to co-market upcoming webinar or clinic.</li>
                <li>• Update Notion CRM and set follow-up reminders.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
              <div className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                Evening (30 mins)
              </div>
              <ul className="mt-3 space-y-2 text-sm text-neutral-700">
                <li>• Record short Loom recap for prospects you met that day.</li>
                <li>• Publish one insight post (LinkedIn or Telegram) reinforcing authority.</li>
                <li>• Queue next day’s outreach targets.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
              <div className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
                Weekly Review (Friday)
              </div>
              <ul className="mt-3 space-y-2 text-sm text-neutral-700">
                <li>• Measure channel performance: responses, meetings, conversions.</li>
                <li>• Double outreach volume on top 1–2 performing sources.</li>
                <li>• Update success stories and share them with your warmest leads.</li>
              </ul>
            </div>
          </div>
          <div className="rounded-2xl border border-dashed border-emerald-300 bg-emerald-50/70 p-6 text-sm text-emerald-900">
            Free bonus: clone this framework into your workspace and invite collaborators.
            Create a Notion table with columns for Persona, Source, Last Touch, Next Action, Probability %
            and embed it into your weekly review ritual.
          </div>
        </section>
      </main>
    </div>
  );
}
