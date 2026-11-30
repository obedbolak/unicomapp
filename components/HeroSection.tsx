"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import {
  BarChart3,
  CircleCheck,
  Code2,
  Compass,
  MessageCircle,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import {
  SiFacebook,
  SiInstagram,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTiktok,
  SiTypescript,
  SiYoutube,
} from "react-icons/si";
import { services } from "@/app/services/data";
import "@/app/hero.css";

/* ── Content ─────────────────────────────────────────────────────────────── */

// One icon family (lucide, 1.5px stroke) for all five services. The order
// matches `services`: Engineering, Growth, Development, Social, Strategy.
const ICONS = [Code2, BarChart3, Smartphone, MessageCircle, Compass];

// How long each service stays on screen during autoplay.
const SLIDE_MS = 6000;

const slides = services.map((service, i) => ({
  ...service,
  Icon: ICONS[i % ICONS.length],
}));

const rise = (i: number) => ({ "--i": i }) as CSSProperties;
const Sk = ({ w, accent }: { w: string; accent?: boolean }) => (
  <i className="uh-sk" data-accent={accent} style={{ width: w }} />
);

/* ── Panels ──────────────────────────────────────────────────────────────────
   Illustrative UI for each service. Swap any of these for a real product
   screenshot or case study as soon as you have one.                          */

function CodePanel() {
  const lines = [
    <>
      <span className="uh-code-keyword">import</span> {"{ App }"}{" "}
      <span className="uh-code-keyword">from</span>{" "}
      <span className="uh-code-string">&quot;./app&quot;</span>;
    </>,
    <>
      <span className="uh-code-keyword">export default function</span> Page() {"{"}
    </>,
    <>{"  "}return (</>,
    <>{"    "}&lt;main&gt;</>,
    <>
      {"      "}&lt;<span className="uh-code-component">App</span> /&gt;
    </>,
    <>{"    "}&lt;/main&gt;</>,
    <>{"  "});</>,
    <>{"}"}</>,
  ];
  return (
    <div className="uh-code">
      <div className="uh-code-heading">
        <div className="uh-code-file">
          <SiNextdotjs aria-hidden />
          <span>web-platform <span>/</span> app/page.tsx</span>
        </div>
        <div className="uh-code-tools" aria-label="Next.js, React, TypeScript, and Node.js">
          <SiReact title="React" />
          <SiTypescript title="TypeScript" />
          <SiNodedotjs title="Node.js" />
          <span className="uh-code-language">TSX</span>
        </div>
      </div>
      <ul className="uh-tree">
        <li>▾ app</li>
        <li className="uh-tree-active">　page.tsx</li>
        <li>　layout.tsx</li>
        <li>▸ components</li>
        <li>▸ public</li>
        <li>package.json</li>
      </ul>
      <div className="uh-code-editor">
        {lines.map((line, i) => (
          <div className="uh-line" key={i}>
            <span>{i + 1}</span>
            <code>{line}</code>
          </div>
        ))}
        <div className="uh-status">
          <div>
            <small>Build</small>
            <strong><CircleCheck aria-hidden /> Passing</strong>
          </div>
          <div>
            <small>Deploy</small>
            <strong><CircleCheck aria-hidden /> Live</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

function GrowthPanel() {
  const platforms = [
    { name: "Instagram", Icon: SiInstagram, className: "instagram" },
    { name: "Facebook", Icon: SiFacebook, className: "facebook" },
    { name: "TikTok", Icon: SiTiktok, className: "tiktok" },
    { name: "YouTube", Icon: SiYoutube, className: "youtube" },
  ];

  return (
    <div className="uh-growth">
      <div className="uh-growth-heading">
        <div>
          <strong>Campaign performance</strong>
          <small>Social overview · Last 30 days</small>
        </div>
        <div className="uh-platforms" aria-label="Connected social platforms">
          {platforms.map(({ name, Icon, className }) => (
            <span className={`uh-platform uh-platform--${className}`} title={name} key={name}>
              <Icon aria-hidden />
            </span>
          ))}
        </div>
      </div>
      <div className="uh-stats">
        <div className="uh-stat">
          <small>Reach</small>
          <strong>24.8k</strong>
          <span className="uh-stat-change">↗ 18.6%</span>
        </div>
        <div className="uh-stat">
          <small>Engagement</small>
          <strong>8.6%</strong>
          <span className="uh-stat-change">↗ 2.4%</span>
        </div>
        <div className="uh-stat">
          <small>New leads</small>
          <strong>1,240</strong>
          <span className="uh-stat-change">↗ 12.2%</span>
        </div>
      </div>
      <svg viewBox="0 0 560 190" preserveAspectRatio="none" role="presentation">
        <path d="M0 47H560M0 95H560M0 142H560" className="uh-grid-line" />
        <path d="M0 175C150 165 300 145 560 105" className="uh-series-b" />
        <path
          d="M0 165C80 155 150 130 230 108S380 60 460 40 530 22 560 14"
          className="uh-series-a"
        />
      </svg>
    </div>
  );
}

function MobilePanel() {
  return (
    <div className="uh-mobile-preview">
      <div className="uh-mobile-stack">
        <small>Built with</small>
        <span title="React"><SiReact aria-hidden /></span>
        <span title="TypeScript"><SiTypescript aria-hidden /></span>
        <span title="Node.js"><SiNodedotjs aria-hidden /></span>
      </div>
      <div className="uh-phones">
        {[0, 1, 2].map((p) => (
          <div className="uh-phone" data-lift={p === 1} key={p}>
            <div className="uh-phone-hero" data-accent={p === 0} />
            {[0, 1, 2].map((r) => (
              <div className="uh-phone-row" key={r}>
                <span />
                <div>
                  <Sk w="85%" />
                  <Sk w="55%" />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function SocialPanel() {
  const platforms = [
    { name: "Instagram", Icon: SiInstagram, className: "instagram" },
    { name: "Facebook", Icon: SiFacebook, className: "facebook" },
    { name: "TikTok", Icon: SiTiktok, className: "tiktok" },
  ];
  const days: [string, [number, boolean][]][] = [
    [
      "Mon",
      [
        [60, true],
        [40, false],
      ],
    ],
    [
      "Tue",
      [
        [40, false],
        [70, false],
      ],
    ],
    [
      "Wed",
      [
        [80, false],
        [36, true],
      ],
    ],
    ["Thu", [[50, false]]],
    [
      "Fri",
      [
        [36, true],
        [64, false],
      ],
    ],
    ["Sat", [[70, false]]],
    ["Sun", [[40, false]]],
  ];
  return (
    <div className="uh-social-planner">
      <div className="uh-social-heading">
        <div>
          <strong>Content calendar</strong>
          <small>This week · 12 scheduled posts</small>
        </div>
        <div className="uh-platforms" aria-label="Social channels">
          {platforms.map(({ name, Icon, className }) => (
            <span className={`uh-platform uh-platform--${className}`} title={name} key={name}>
              <Icon aria-hidden />
            </span>
          ))}
        </div>
      </div>
      <div className="uh-cal">
        {days.map(([d, cells]) => (
          <div key={d}>
            <small>{d}</small>
            {cells.map(([h, a], i) => (
              <span key={i} data-accent={a} style={{ height: h }} />
            ))}
          </div>
        ))}
      </div>
      <div className="uh-stats uh-stats--two">
        {["Reach", "Engagement"].map((l) => (
          <div className="uh-stat" key={l}>
            <small>{l}</small>
            <Sk w="45%" />
          </div>
        ))}
      </div>
    </div>
  );
}

function StrategyPanel() {
  const rows: [string, number, number, boolean][] = [
    ["Discover", 0, 30, true],
    ["Plan", 25, 30, false],
    ["Build", 50, 35, false],
    ["Launch", 80, 20, false],
  ];
  return (
    <div className="uh-gantt">
      <div className="uh-months">
        {[1, 2, 3, 4].map((m) => (
          <small key={m}>Month {m}</small>
        ))}
      </div>
      {rows.map(([n, l, w, a]) => (
        <div className="uh-grow" key={n}>
          <small>{n}</small>
          <div>
            <span data-accent={a} style={{ left: `${l}%`, width: `${w}%` }} />
          </div>
        </div>
      ))}
      <div className="uh-milestone">
        <small>Milestone</small>
        <Sk w="38%" />
      </div>
    </div>
  );
}

const PANELS = [
  CodePanel,
  GrowthPanel,
  MobilePanel,
  SocialPanel,
  StrategyPanel,
];

/* ── Hero ────────────────────────────────────────────────────────────────── */

export default function HeroSection() {
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const [stopped, setStopped] = useState(false); // true once the visitor picks a tab
  const [onScreen, setOnScreen] = useState(true);
  const [reduce, setReduce] = useState(false);

  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setOnScreen(entry.isIntersecting),
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Autoplay stops for good when the visitor chooses a tab, never starts for
  // people who prefer reduced motion, and holds still while it is read.
  const autoplay = !stopped && !reduce;
  const paused = hovering || keyboardFocus || !onScreen;

  useEffect(() => {
    if (!autoplay || paused) return;

    const timer = window.setTimeout(() => {
      setActive((currentIndex) => (currentIndex + 1) % slides.length);
    }, SLIDE_MS);

    return () => window.clearTimeout(timer);
  }, [active, autoplay, paused]);

  const select = (i: number) => {
    setActive(i);
    setStopped(true);
  };

  const current = slides[active];

  return (
    <section
      ref={rootRef}
      className="uh-hero"
      aria-label="UnicomTeam introduction"
    >
      <div className="uh-shell">
        <div className="uh-layout">
          {/* ── Copy ── */}
          <div className="uh-copy">
            <h1 className="uh-title uh-rise" style={rise(0)}>
              We build software that teams rely on.
            </h1>

            <p className="uh-lead uh-rise" style={rise(1)}>
              Web platforms, mobile apps, marketing and strategy, delivered by
              one team in Yaoundé.
            </p>

            <div className="uh-cta uh-rise" style={rise(2)}>
              <Link href="/contact" className="uh-btn uh-btn--primary">
                Start a project
              </Link>
              <Link href="/projects" className="uh-btn uh-btn--text">
                See our work
              </Link>
            </div>

            <Link href="/verify" className="uh-verify uh-rise" style={rise(3)}>
              <ShieldCheck size={24} strokeWidth={1.5} aria-hidden />
              <span>
                <strong>Verify a certificate or invoice</strong>
                <small>Everything we issue can be checked online.</small>
              </span>
              <span className="uh-verify-cta">Verify</span>
            </Link>
          </div>

          {/* ── Visual ── */}
          <div
            className="uh-visual uh-rise"
            style={rise(2)}
            onPointerEnter={() => setHovering(true)}
            onPointerLeave={() => setHovering(false)}
            onFocus={(e) => {
              // Only keyboard focus pauses; a mouse click leaves focus on the
              // tab and must not freeze the slideshow indefinitely.
              if (e.target.matches(":focus-visible")) setKeyboardFocus(true);
            }}
            onBlur={() => setKeyboardFocus(false)}
          >
            <div className="uh-window">
              <div className="uh-window-body" aria-hidden="true">
                {PANELS.map((Panel, i) => (
                  <div
                    key={slides[i]?.slug ?? i}
                    className="uh-panel"
                    data-active={i === active}
                  >
                    <Panel />
                  </div>
                ))}
              </div>
            </div>

            <div
              className="uh-tabs"
              role="group"
              aria-label="Choose a service"
            >
              {slides.map((s, i) => (
                (() => {
                  const rawDistance = ((i - active + slides.length) % slides.length);
                  const distance = rawDistance > slides.length / 2
                    ? rawDistance - slides.length
                    : rawDistance;
                  const angle = distance * (360 / slides.length);
                  const depth = (Math.cos((angle * Math.PI) / 180) + 1) / 2;
                  return (
                    <button
                      key={s.slug}
                      type="button"
                      className="uh-tab"
                      aria-current={i === active ? "true" : undefined}
                      aria-label={s.title}
                      onClick={() => select(i)}
                      style={{
                        "--uh-orbit-angle": `${angle}deg`,
                        "--uh-orbit-opacity": `${0.22 + depth * 0.78}`,
                        "--uh-orbit-scale": `${0.76 + depth * 0.24}`,
                        "--uh-orbit-z": Math.round(depth * 100),
                      } as CSSProperties}
                    >
                      <s.Icon size={20} strokeWidth={1.5} aria-hidden />
                      <span>{s.tag}</span>
                    </button>
                  );
                })()
              ))}
            </div>

            {/* Every caption shares one grid cell, so the height never jumps */}
            <div className="uh-captions">
              {slides.map((s, i) => (
                <div
                  key={s.slug}
                  className="uh-caption"
                  data-active={i === active}
                  aria-hidden={i !== active}
                >
                  <p>{s.desc}</p>
                  <Link
                    href={`/services/${s.slug}`}
                    className="uh-link"
                    tabIndex={i === active ? 0 : -1}
                  >
                    Explore {s.title}
                  </Link>
                </div>
              ))}
            </div>

            <p className="uh-sr" aria-live="polite">
              {stopped ? `Showing ${current.title}` : ""}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
