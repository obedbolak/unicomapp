import Link from "next/link";
import { ArrowRight } from "lucide-react";
import BrandVideoVisual from "@/components/BrandVideoVisual";

export default function ClosingBrandVideo() {
  return (
    <section className="hp-brand-video" aria-labelledby="hp-brand-video-title">
      <div className="hp-brand-video__copy">
        <span className="hp-eyebrow">UnicomTeam · Always at your service</span>
        <h2 id="hp-brand-video-title">
          Your next big idea deserves a team that shows up.
        </h2>
        <p>
          From software and mobile apps to strategy and marketing, we bring the
          people and craft to help you move forward.
        </p>
        <Link href="/contact" className="hp-brand-video__link">
          Let’s build something together <ArrowRight size={17} aria-hidden />
        </Link>
      </div>
      <div className="hp-brand-video__visual">
        <BrandVideoVisual
          className="hp-brand-video__clip"
        />
      </div>
    </section>
  );
}
