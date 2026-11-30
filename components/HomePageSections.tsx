import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Code2,
  Lightbulb,
  Rocket,
  Search,
  ShieldCheck,
  Smartphone,
  TrendingUp,
  Users,
} from "lucide-react";
import { services } from "@/app/services/data";
import "@/app/home-page-sections.css";

const serviceIcons = [Code2, TrendingUp, Smartphone, Users, Lightbulb];

const clientWork = [
  { name: "VIHIPEX University Portal", type: "Education platform", href: "https://vihipex.com" },
  { name: "Gracy Global", type: "Community platform", href: "https://gracyglobal.com" },
  { name: "Legacy Language Center", type: "Learning platform", href: "https://legacylanguagecenter.com" },
  { name: "Mr. A Tutoring Agency", type: "Education platform", href: "https://mratutoring.com" },
  { name: "Earth Design Engineering", type: "Engineering website", href: "https://earthdesignengineeringltd.com" },
  { name: "Chicad-ES Architecture", type: "Architecture website", href: "https://chicad-es.com" },
];

const processSteps = [
  {
    icon: Search,
    number: "01",
    title: "Discover",
    description:
      "We learn about your goals, audience, and constraints before recommending a direction.",
  },
  {
    icon: ClipboardList,
    number: "02",
    title: "Plan",
    description:
      "We agree on the scope, priorities, and milestones so everyone knows what comes next.",
  },
  {
    icon: Code2,
    number: "03",
    title: "Build together",
    description:
      "We share progress, gather your feedback, and refine the work as the product takes shape.",
  },
  {
    icon: Rocket,
    number: "04",
    title: "Launch and support",
    description:
      "We help you launch, then stay available for maintenance and future improvements.",
  },
];

export function ServicesOverview() {
  return (
    <section className="hp-section hp-services" aria-labelledby="hp-services-title">
      <div className="hp-section-heading">
        <span className="hp-eyebrow">What we do</span>
        <h2 id="hp-services-title">
          One team for your <span>next big step</span>
        </h2>
        <p>
          Bring us a challenge at any stage. We combine technology, design, and
          growth expertise to help move it forward.
        </p>
      </div>
      <div className="hp-service-grid">
        {services.map((service, index) => {
          const Icon = serviceIcons[index];
          return (
            <Link
              className="hp-service-card"
              href={`/services/${service.slug}`}
              key={service.slug}
            >
              <span className="hp-service-icon"><Icon size={20} aria-hidden /></span>
              <span className="hp-service-tag">{service.tag}</span>
              <strong>{service.title}</strong>
              <span className="hp-service-description">{service.desc}</span>
              <span className="hp-service-link">Explore service <ArrowRight size={15} aria-hidden /></span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export function ClientWorkProof() {
  return (
    <section className="hp-proof" aria-labelledby="hp-proof-title">
      <div className="hp-proof-heading">
        <div>
          <span className="hp-eyebrow">Selected client work</span>
          <h2 id="hp-proof-title">Real projects, built for real teams.</h2>
          <p>Explore a selection of live projects and the organizations behind them.</p>
        </div>
        <ShieldCheck className="hp-proof-mark" size={34} aria-hidden />
      </div>
      <div className="hp-client-grid">
        {clientWork.map((client) => (
          <a
            className="hp-client"
            href={client.href}
            key={client.name}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="hp-client-check"><CheckCircle2 size={16} aria-hidden /></span>
            <span>
              <strong>{client.name}</strong>
              <small>{client.type}</small>
            </span>
            <ArrowRight className="hp-client-arrow" size={16} aria-hidden />
          </a>
        ))}
      </div>
    </section>
  );
}

export function HowWeWork() {
  return (
    <section className="hp-section hp-process" aria-labelledby="hp-process-title">
      <div className="hp-section-heading">
        <span className="hp-eyebrow">A clear path forward</span>
        <h2 id="hp-process-title">Good work starts with a good process.</h2>
        <p>From the first conversation through launch, you’ll know what we’re working on and why.</p>
      </div>
      <ol className="hp-process-grid">
        {processSteps.map(({ icon: Icon, number, title, description }) => (
          <li className="hp-process-card" key={number}>
            <div className="hp-process-top">
              <span className="hp-process-icon"><Icon size={20} aria-hidden /></span>
              <span className="hp-process-number">{number}</span>
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function ProjectCallToAction() {
  return (
    <section className="hp-cta" aria-labelledby="hp-cta-title">
      <div className="hp-cta-icon"><Lightbulb size={22} aria-hidden /></div>
      <div>
        <span className="hp-eyebrow">Have a project in mind?</span>
        <h2 id="hp-cta-title">Let’s make your next move count.</h2>
        <p>Tell us what you’re working on. We’ll help you figure out a practical next step.</p>
      </div>
      <Link href="/contact" className="hp-cta-link">
        Tell us about your project <ArrowRight size={17} aria-hidden />
      </Link>
    </section>
  );
}
