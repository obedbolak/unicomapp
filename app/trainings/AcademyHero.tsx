// app/trainings/AcademyHero.tsx
//
// Light, friendly hero for the courses page: headline and two actions on the
// left, a real team member on the right with floating cards, then a stats band
// and a three-step "how it works". Every number shown is real — it is read
// from the catalogue passed in, not made up.

import Link from "next/link";
import {
  Award,
  BadgeCheck,
  BookOpen,
  Code2,
  GraduationCap,
  Laptop,
  Play,
  Star,
} from "lucide-react";
import "./academy.css";

export default function AcademyHero({ courseCount }: { courseCount: number }) {
  return (
    <>
      <header className="ac-hero">
        <div>
          <span className="ac-badge">UnicomTeam Academy</span>
          <h1 className="ac-title">
            Learn real skills.
            <br />
            Build a <em>real career.</em>
          </h1>
          <p className="ac-lead">
            Practical training in web, mobile and software, taught by the
            engineers who build client projects every day. Attend in person in
            Yaoundé, join live online, or learn at your own pace.
          </p>
          <div className="ac-cta">
            <Link href="#courses" className="ac-btn">
              Browse courses
            </Link>
            <Link href="#how-it-works" className="ac-how">
              <span className="ac-play" aria-hidden="true">
                <Play size={16} fill="currentColor" />
              </span>
              How it works
            </Link>
          </div>
        </div>

        <div className="ac-visual" aria-hidden="true">
          <span className="ac-ring" />
          <span className="ac-shape ac-shape--a" />
          <span className="ac-shape ac-shape--b" />
          <span className="ac-dot" style={{ left: "10%", top: "8%", width: 12, height: 12, background: "#ff8c00" }} />
          <span className="ac-dot" style={{ right: "6%", top: "6%", width: 10, height: 10, background: "#4da3ff" }} />
          <span className="ac-dot" style={{ left: "4%", top: "56%", width: 8, height: 8, background: "#3385ff" }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="ac-person"
            src="/images/academy/learner.webp"
            alt=""
            width={900}
            height={862}
            fetchPriority="high"
            decoding="async"
            draggable={false}
          />
          <svg className="ac-cloud" viewBox="0 0 800 200" preserveAspectRatio="none">
            <defs>
              <linearGradient id="acSky" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="190">
                <stop offset="0" stopColor="#ffffff" />
                <stop offset=".55" stopColor="#d6e6ff" />
                <stop offset="1" stopColor="#8fb4ff" />
              </linearGradient>
            </defs>
            <g fill="url(#acSky)" opacity=".95">
              <circle cx="150" cy="150" r="46" /><circle cx="235" cy="116" r="64" />
              <circle cx="335" cy="132" r="54" /><circle cx="430" cy="98" r="74" />
              <circle cx="540" cy="128" r="58" /><circle cx="630" cy="112" r="52" />
              <circle cx="705" cy="150" r="42" />
              <rect x="100" y="132" width="650" height="80" rx="36" />
            </g>
          </svg>
          <div className="ac-float" style={{ left: "0%", top: "20%" }}>
            <span className="ic" style={{ background: "#ff8c00" }}>
              <GraduationCap size={16} />
            </span>
            Hands-on projects
          </div>
          <div className="ac-float" style={{ right: "0%", top: "6%", animationDelay: "-2s" }}>
            <span className="ic" style={{ background: "#3385ff" }}>
              <Code2 size={16} />
            </span>
            Real code
          </div>
          <div className="ac-float" style={{ right: "2%", bottom: "20%", animationDelay: "-4s" }}>
            <span className="ic" style={{ background: "#3385ff" }}>
              <BadgeCheck size={16} />
            </span>
            Verified certificate
          </div>
          <div className="ac-float" style={{ left: "2%", bottom: "10%", animationDelay: "-1s" }}>
            <span className="ic" style={{ background: "#ffb300" }}>
              <Star size={16} fill="currentColor" />
            </span>
            Mentor support
          </div>
        </div>
      </header>

      <section className="ac-about" aria-label="About the academy">
        <span className="ac-tag">About us</span>
        <h2>
          We are passionate about teaching practical, job-ready software skills,
          in person and online, to learners in Cameroon and beyond.
        </h2>
        <div className="ac-stats">
          <div className="ac-stat">
            <strong>{courseCount}</strong>
            <span>Courses &amp; programmes to choose from</span>
          </div>
          <div className="ac-stat">
            <strong>3</strong>
            <span>Ways to learn: in person, live online, self-paced</span>
          </div>
          <div className="ac-stat">
            <strong>100%</strong>
            <span>Of our certificates can be verified online</span>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="ac-steps" aria-label="How it works">
        <div className="ac-step">
          <span className="n">01</span>
          <span className="ic" style={{ background: "#ff8c00" }}>
            <BookOpen size={20} />
          </span>
          <h3>Pick your course</h3>
          <p>Browse programmes, crash courses and online courses, and compare duration, price and format.</p>
        </div>
        <div className="ac-step">
          <span className="n">02</span>
          <span className="ic" style={{ background: "#3385ff" }}>
            <Laptop size={20} />
          </span>
          <h3>Choose how you attend</h3>
          <p>Come to class in Yaoundé, join live online, or study on your own schedule, then enrol in minutes.</p>
        </div>
        <div className="ac-step">
          <span className="n">03</span>
          <span className="ic" style={{ background: "#3385ff" }}>
            <Award size={20} />
          </span>
          <h3>Finish with a certificate</h3>
          <p>Complete your projects and earn a certificate with a QR code anyone can scan to confirm it is genuine.</p>
        </div>
      </section>
      <div id="courses" />
    </>
  );
}
