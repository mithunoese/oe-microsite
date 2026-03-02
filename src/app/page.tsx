"use client";

/* ─── Data ─── */

const products = [
  {
    name: "OE Central",
    tag: "Logistics Command Center",
    short: "360° organizer dashboard — real-time tracking, scheduling, collaboration",
    icon: "⌘",
    step: 1,
  },
  {
    name: "OE Passport",
    tag: "Participant Hub",
    short: "Branded attendee microsite — personalized agendas, one-click access, materials",
    icon: "🎫",
    step: 2,
  },
  {
    name: "OE Stream",
    tag: "Webcasting Engine",
    short: "HD 1080p live + on-demand video — translation, transcription, captioning",
    icon: "▶",
    step: 3,
  },
  {
    name: "OE Podium",
    tag: "Presenter Panel",
    short: "Backstage speaker portal — slide control, private chat, Q&A management",
    icon: "🎙",
    step: 4,
  },
  {
    name: "OE Integrations",
    tag: "API Layer",
    short: "CRM, marketing automation, and analytics — Salesforce, registration, data flows",
    icon: "⚡",
    step: 5,
  },
  {
    name: "Zoom Events Services",
    tag: "Partnership",
    short: "Managed Zoom Webinars + Events — onboarding, rehearsals, live execution",
    icon: "🤝",
    step: 6,
  },
];

const verticals = [
  {
    name: "Investor Relations",
    examples: ["Earnings calls", "Investor Days", "LP updates", "Analyst briefings"],
    value: "Broadcast-quality corporate storytelling with live Q&A and deep post-event analytics.",
    color: "#008285",
  },
  {
    name: "Corporate Engagement",
    examples: ["Town halls", "Sales kickoffs", "R&D / KOL days", "Product launches"],
    value: "Professionally produced internal events that unify global teams at scale.",
    color: "#0f766e",
  },
  {
    name: "Institutional Banks",
    examples: ["Corporate access", "Research marketing", "Capital markets"],
    value: "Secure, multi-track event delivery for the world's largest banks.",
    color: "#115e59",
  },
  {
    name: "Investment Managers",
    examples: ["Virtual meetings", "Expanded audience reach"],
    value: "Buy-side meeting platform that extends reach beyond physical limitations.",
    color: "#134e4a",
  },
];

const manualPains = [
  {
    phase: "Planning",
    items: [
      "Spreadsheets and email chains for run-of-show",
      "Separate tools for registration and RSVP tracking",
      "Beg speakers for a test call — no structured rehearsal",
    ],
  },
  {
    phase: "Live Production",
    items: [
      "Generic Zoom/Teams — no branding, amateur look",
      "One screen share, awkward transitions",
      "All-live (risky) or play-an-MP4 (clunky)",
    ],
  },
  {
    phase: "Attendee Experience",
    items: [
      "Zoom link in an email, maybe a PDF agenda",
      "Confused attendees in wrong rooms, dropoffs",
      "DIY captioning and interpreter setup",
    ],
  },
  {
    phase: "Security",
    items: [
      "Standard Zoom passcodes, hope for the best",
      "Speakers mixed in with attendees, hot-mic risk",
    ],
  },
  {
    phase: "Post-Event",
    items: [
      "Download Zoom CSV, manual reconciliation",
      "Upload to YouTube/SharePoint — no tracking",
    ],
  },
  {
    phase: "Integrations",
    items: [
      "Export CSV → clean in Excel → import to Salesforce",
      "Manual uploads to multiple platforms, no tracking",
    ],
  },
];

/* ─── Components ─── */

function Nav() {
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-oe-border">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a
          href="#"
          className="text-xl font-bold tracking-tight"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          OpenExchange
        </a>
        <div className="flex gap-8 text-sm text-oe-gray">
          <a href="#pillars" className="hover:text-oe-dark transition-colors">
            Verticals
          </a>
          <a href="#side-by-side" className="hover:text-oe-dark transition-colors">
            Manual vs OE
          </a>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-6 pt-16 pb-12">
      <p className="text-sm text-oe-teal font-medium tracking-wide uppercase mb-4">
        Platform + Services
      </p>
      <h1
        className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6"
        style={{ fontFamily: "var(--font-serif)" }}
      >
        Virtual & Hybrid Events,
        <br />
        <span className="text-oe-teal">Professionally Managed.</span>
      </h1>
      <p className="text-lg text-oe-gray max-w-2xl leading-relaxed">
        Not just software. Not just a service. Both combined. Proprietary tech AND
        a dedicated human team — so you can focus purely on your message.
      </p>
    </section>
  );
}

function VerticalPillars() {
  return (
    <section id="pillars" className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-8">
        <p className="text-sm text-oe-teal font-medium tracking-wide uppercase mb-2">
          Who We Serve
        </p>
        <h2
          className="text-3xl md:text-4xl font-bold"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Four Verticals
        </h2>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {verticals.map((v) => (
          <div
            key={v.name}
            className="relative rounded-2xl text-white overflow-hidden"
            style={{ backgroundColor: v.color }}
          >
            {/* Pillar — tall vertical card */}
            <div className="p-5 flex flex-col h-full min-h-[340px]">
              {/* Top: name */}
              <h3
                className="text-lg md:text-xl font-bold mb-4 leading-snug"
                style={{ fontFamily: "var(--font-serif)" }}
              >
                {v.name}
              </h3>

              {/* Middle: example tags */}
              <div className="flex-1">
                <div className="flex flex-wrap gap-1.5">
                  {v.examples.map((ex) => (
                    <span
                      key={ex}
                      className="text-xs bg-white/15 rounded-full px-2.5 py-1 leading-tight"
                    >
                      {ex}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom: value prop */}
              <div className="border-t border-white/20 pt-4 mt-4">
                <p className="text-sm font-medium leading-relaxed text-white/90">
                  {v.value}
                </p>
              </div>
            </div>

            {/* Pillar decorative line */}
            <div className="absolute top-0 left-0 w-1 h-full bg-white/20" />
          </div>
        ))}
      </div>
    </section>
  );
}

function SideBySide() {
  return (
    <section id="side-by-side" className="bg-oe-light py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-8">
          <p className="text-sm text-oe-teal font-medium tracking-wide uppercase mb-2">
            Side by Side
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold mb-3"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Manual Process vs. OpenExchange
          </h2>
          <p className="text-oe-gray max-w-2xl">
            Left: everything you juggle today. Right: the end-to-end platform
            that replaces it all.
          </p>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* ─── LEFT: Manual Process ─── */}
          <div>
            <div className="bg-red-50 border-2 border-red-200 rounded-2xl p-1">
              <div className="bg-red-100/60 rounded-xl px-5 py-3 mb-1">
                <h3 className="text-base font-bold text-red-700 flex items-center gap-2">
                  <span className="text-lg">✕</span>
                  The Manual / DIY Approach
                </h3>
                <p className="text-xs text-red-500 mt-0.5">
                  Fragmented tools, scattered processes, constant firefighting
                </p>
              </div>

              <div className="space-y-1 px-1 pb-1">
                {manualPains.map((phase) => (
                  <div key={phase.phase} className="bg-white rounded-xl p-4">
                    <p className="text-xs font-bold text-red-400 uppercase tracking-wider mb-2">
                      {phase.phase}
                    </p>
                    <ul className="space-y-1.5">
                      {phase.items.map((item) => (
                        <li
                          key={item}
                          className="text-sm text-oe-dark flex items-start gap-2"
                        >
                          <span className="text-red-300 mt-0.5 shrink-0">
                            &mdash;
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ─── RIGHT: OE End-to-End Solution ─── */}
          <div>
            <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-1">
              <div className="bg-emerald-100/60 rounded-xl px-5 py-3 mb-1">
                <h3 className="text-base font-bold text-emerald-700 flex items-center gap-2">
                  <span className="text-lg">✓</span>
                  The OE End-to-End Solution
                </h3>
                <p className="text-xs text-emerald-600 mt-0.5">
                  6 products, one platform — every stage of your event, covered
                </p>
              </div>

              <div className="space-y-1 px-1 pb-1">
                {products.map((product, i) => (
                  <div
                    key={product.name}
                    className="bg-white rounded-xl p-4 relative overflow-hidden"
                  >
                    <div className="flex items-start gap-3">
                      {/* Step number + connector */}
                      <div className="flex flex-col items-center shrink-0">
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                          style={{ backgroundColor: "#008285" }}
                        >
                          {product.step}
                        </div>
                        {i < products.length - 1 && (
                          <div className="w-px h-4 bg-oe-teal/30 mt-1" />
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-base">{product.icon}</span>
                          <h4
                            className="text-sm font-bold"
                            style={{ fontFamily: "var(--font-serif)" }}
                          >
                            {product.name}
                          </h4>
                          <span className="text-[10px] text-oe-teal bg-oe-teal/10 px-2 py-0.5 rounded-full font-medium">
                            {product.tag}
                          </span>
                        </div>
                        <p className="text-sm text-oe-gray leading-relaxed">
                          {product.short}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Bottom: the result */}
                <div className="bg-oe-teal rounded-xl p-4 text-white">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-base">🎯</span>
                    <h4
                      className="text-sm font-bold"
                      style={{ fontFamily: "var(--font-serif)" }}
                    >
                      Result: Peace of Mind
                    </h4>
                  </div>
                  <p className="text-sm text-white/80 leading-relaxed">
                    Platform handles the tech. Team handles the execution. You
                    focus on your message.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-oe-border bg-white">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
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
      <VerticalPillars />
      <SideBySide />
      <Footer />
    </main>
  );
}
