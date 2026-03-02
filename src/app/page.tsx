"use client";

import { useState } from "react";

/* ─── Data ─── */

const products = [
  {
    name: "OE Central",
    tag: "Logistics Command Center",
    description:
      "The back-end dashboard where organizers see everything: real-time attendee & presenter tracking, scheduling, and collaboration. Your 360° control room.",
    icon: "⌘",
  },
  {
    name: "OE Passport",
    tag: "Participant Hub",
    description:
      "The front-end for attendees. A branded microsite with personalized agendas, one-click session access, downloadable materials, and video libraries.",
    icon: "🎫",
  },
  {
    name: "OE Stream",
    tag: "Webcasting Engine",
    description:
      "Live and on-demand video with presenter tools, live translation, transcription, captioning, and HD 1080p. Broadcast TV quality, not a Zoom call.",
    icon: "▶",
  },
  {
    name: "OE Podium",
    tag: "Presenter Panel",
    description:
      "A separate backstage portal for speakers to control slides, manage Q&A, and chat privately — keeping presenters separated from the audience.",
    icon: "🎙",
  },
  {
    name: "OE Integrations",
    tag: "API Layer",
    description:
      "Full API integration with CRMs (Salesforce), registration tools, marketing automation, and analytics platforms. The connective tissue.",
    icon: "⚡",
  },
  {
    name: "Zoom Events Services",
    tag: "Partnership",
    description:
      "Preferred managed services partner for Zoom Webinars and Zoom Events. Full onboarding, training, rehearsals, and live execution.",
    icon: "🤝",
  },
];

const verticals = [
  {
    name: "Investor Relations",
    examples: "Earnings calls, Investor Days, LP updates, analyst briefings",
    value:
      "Broadcast-quality corporate storytelling with live Q&A and deep post-event analytics.",
    color: "#008285",
  },
  {
    name: "Corporate Engagement",
    examples: "Town halls, sales kickoffs, R&D/KOL days, product launches",
    value:
      "Professionally produced internal events that unify global teams at scale.",
    color: "#0f766e",
  },
  {
    name: "Institutional Banks",
    examples:
      "Corporate access conferences, research analyst marketing, capital markets meetings",
    value:
      "Secure, multi-track event delivery for the world's largest banks.",
    color: "#115e59",
  },
  {
    name: "Investment Managers",
    examples: "Virtual meetings for expanded audience reach",
    value:
      "Buy-side meeting platform that extends reach beyond physical event limitations.",
    color: "#134e4a",
  },
];

type ComparisonCategory = {
  category: string;
  rows: { task: string; manual: string; oe: string }[];
};

const comparisons: ComparisonCategory[] = [
  {
    category: "Event Planning",
    rows: [
      {
        task: "Run-of-Show",
        manual:
          "Spreadsheets, email chains, no single source of truth",
        oe: "Dedicated account + project manager, OE Central 360° dashboard",
      },
      {
        task: "Registration",
        manual:
          "Separate tools, manual RSVP tracking, makeshift check-in",
        oe: "Full registration, check-in, session tracking, smart redirect links",
      },
      {
        task: "Rehearsals",
        manual: "Beg speakers for a test call, no structured rehearsal",
        oe: "Full dress rehearsals, 24-hour test lines, pre-event tech checks",
      },
    ],
  },
  {
    category: "Live Production",
    rows: [
      {
        task: "Livestreaming",
        manual: "Generic Zoom/Teams, no branding, amateur look",
        oe: "OE Stream with custom layouts, lower thirds, graphics, HD 1080p",
      },
      {
        task: "Multi-Source Video",
        manual:
          "One screen share, awkward transitions between locations",
        oe: "Seamless multi-source, multi-platform, multi-location feeds",
      },
      {
        task: "Pre-Record + Live",
        manual:
          "Either all-live (risky) or play-an-MP4 (clunky)",
        oe: "Mix and match seamlessly, live Q&A on pre-recorded content",
      },
    ],
  },
  {
    category: "Participant Experience",
    rows: [
      {
        task: "Attendee Portal",
        manual: "Zoom link in an email, maybe a PDF agenda",
        oe: "OE Passport branded microsite with personalized schedules",
      },
      {
        task: "Session Navigation",
        manual: "Confused attendees, wrong rooms, dropoffs",
        oe: "Smart links that always redirect correctly, video ambassadors",
      },
      {
        task: "Accessibility",
        manual: "DIY captioning and interpreter setup",
        oe: "Built-in translation, transcription, closed captioning",
      },
    ],
  },
  {
    category: "Security & Presenters",
    rows: [
      {
        task: "Security",
        manual: "Standard Zoom passcodes, hope for the best",
        oe: "Custom security protocols, guest verification, discreet lobby management",
      },
      {
        task: "Presenter Tools",
        manual: "Speakers mixed in with attendees, hot-mic risk",
        oe: "OE Podium: separate backstage with slide control, private chat, Q&A",
      },
    ],
  },
  {
    category: "Post-Event & Analytics",
    rows: [
      {
        task: "Engagement Data",
        manual: "Download Zoom CSV, manual reconciliation",
        oe: "Full analytics dashboard with engagement metrics, polls, API access",
      },
      {
        task: "On-Demand Replay",
        manual: "Upload to YouTube/SharePoint, no tracking",
        oe: "OE Stream with viewer tracking, embeddable content via API",
      },
    ],
  },
  {
    category: "Integrations",
    rows: [
      {
        task: "CRM Sync",
        manual:
          "Export CSV, clean in Excel, import to Salesforce every time",
        oe: "OE Integrations API connects directly to CRMs, data flows automatically",
      },
      {
        task: "Content Distribution",
        manual: "Manual uploads to multiple platforms, no tracking",
        oe: "Embed via API into any site, centralized management with analytics",
      },
    ],
  },
];

/* ─── Components ─── */

function Nav() {
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-oe-border">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="text-xl font-bold tracking-tight" style={{ fontFamily: "var(--font-serif)" }}>
          OpenExchange
        </a>
        <div className="flex gap-8 text-sm text-oe-gray">
          <a href="#products" className="hover:text-oe-dark transition-colors">
            Products
          </a>
          <a href="#verticals" className="hover:text-oe-dark transition-colors">
            Verticals
          </a>
          <a href="#comparison" className="hover:text-oe-dark transition-colors">
            Manual vs OE
          </a>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-6 pt-20 pb-16">
      <p className="text-sm text-oe-teal font-medium tracking-wide uppercase mb-4">
        Platform + Services
      </p>
      <h1
        className="text-5xl md:text-6xl font-bold leading-tight mb-6"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        Virtual & Hybrid Events,
        <br />
        <span className="text-oe-teal">Professionally Managed.</span>
      </h1>
      <p className="text-lg text-oe-gray max-w-2xl leading-relaxed">
        Proprietary technology AND a dedicated human team that runs everything —
        so you can focus purely on your message. Built for finance, investor
        relations, and institutional banking.
      </p>
    </section>
  );
}

function ProductCard({ product }: { product: (typeof products)[0] }) {
  return (
    <div className="group border-2 border-oe-border rounded-2xl p-6 hover:border-oe-teal transition-all duration-200 bg-white">
      <div className="flex items-start justify-between mb-4">
        <span className="text-2xl">{product.icon}</span>
        <span className="text-xs text-oe-teal bg-oe-teal/10 px-2 py-1 rounded-full font-medium">
          {product.tag}
        </span>
      </div>
      <h3
        className="text-lg font-bold mb-2"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        {product.name}
      </h3>
      <p className="text-sm text-oe-gray leading-relaxed">
        {product.description}
      </p>
      <div className="mt-4 text-oe-teal text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
        Learn more →
      </div>
    </div>
  );
}

function ProductsSection() {
  return (
    <section id="products" className="max-w-6xl mx-auto px-6 py-16">
      <div className="mb-10">
        <p className="text-sm text-oe-teal font-medium tracking-wide uppercase mb-2">
          Product Suite
        </p>
        <h2
          className="text-3xl md:text-4xl font-bold"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Six Products, One Platform
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {products.map((p) => (
          <ProductCard key={p.name} product={p} />
        ))}
      </div>
    </section>
  );
}

function VerticalsSection() {
  return (
    <section id="verticals" className="bg-oe-light py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-10">
          <p className="text-sm text-oe-teal font-medium tracking-wide uppercase mb-2">
            Who We Serve
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Four Verticals, One Standard
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {verticals.map((v) => (
            <div
              key={v.name}
              className="rounded-2xl p-6 text-white flex flex-col justify-between min-h-[260px]"
              style={{ backgroundColor: v.color }}
            >
              <div>
                <h3
                  className="text-xl font-bold mb-3"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  {v.name}
                </h3>
                <p className="text-sm text-white/80 mb-4">{v.examples}</p>
              </div>
              <div className="border-t border-white/20 pt-4">
                <p className="text-sm font-medium leading-relaxed">
                  {v.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ComparisonSection() {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="comparison" className="max-w-6xl mx-auto px-6 py-16">
      <div className="mb-10">
        <p className="text-sm text-oe-teal font-medium tracking-wide uppercase mb-2">
          Side by Side
        </p>
        <h2
          className="text-3xl md:text-4xl font-bold mb-4"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Manual Process vs. OpenExchange
        </h2>
        <p className="text-oe-gray max-w-2xl">
          See what OE takes off the table — so you can focus on your message,
          not logistics.
        </p>
      </div>

      {/* Category tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {comparisons.map((c, i) => (
          <button
            key={c.category}
            onClick={() => setActiveCategory(i)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
              activeCategory === i
                ? "bg-oe-teal text-white"
                : "bg-oe-light text-oe-gray hover:text-oe-dark"
            }`}
          >
            {c.category}
          </button>
        ))}
      </div>

      {/* Comparison cards */}
      <div className="space-y-4">
        {comparisons[activeCategory].rows.map((row) => (
          <div
            key={row.task}
            className="grid grid-cols-1 md:grid-cols-[200px_1fr_1fr] gap-4 border-2 border-oe-border rounded-2xl p-6"
          >
            <div>
              <span
                className="text-base font-bold"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {row.task}
              </span>
            </div>
            <div className="bg-red-50 rounded-xl p-4">
              <p className="text-xs font-medium text-red-400 uppercase tracking-wide mb-1">
                Manual / DIY
              </p>
              <p className="text-sm text-oe-dark">{row.manual}</p>
            </div>
            <div className="bg-emerald-50 rounded-xl p-4">
              <p className="text-xs font-medium text-emerald-500 uppercase tracking-wide mb-1">
                With OpenExchange
              </p>
              <p className="text-sm text-oe-dark">{row.oe}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-oe-border bg-white">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-oe-gray">
          &copy; {new Date().getFullYear()} OpenExchange. All rights reserved.
        </p>
        <p className="text-xs text-oe-gray">
          Platform + Services for High-Stakes Events
        </p>
      </div>
    </footer>
  );
}

/* ─── Page ─── */

export default function Home() {
  return (
    <main className="min-h-screen">
      <Nav />
      <Hero />
      <ProductsSection />
      <VerticalsSection />
      <ComparisonSection />
      <Footer />
    </main>
  );
}
