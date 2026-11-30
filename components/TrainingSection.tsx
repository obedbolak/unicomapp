"use client";

import { useRef } from "react";
import type { CSSProperties } from "react";
import Link from "next/link";
import { useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import CourseCard from "@/app/trainings/CourseCard";
import type { Course } from "@/lib/data/trainings";
import "@/app/training-section.css";

const FEATURED_SLUGS = [
  "frontend-development",
  "full-stack-engineering",
  "digital-marketing",
];

const rise = (i: number) => ({ "--i": i }) as CSSProperties;

function enrollHref(course: Course) {
  const params = new URLSearchParams({
    course: course.title,
    category: course.category,
    price: course.variants[0]?.price ?? "",
  });
  return `/trainings/enroll?${params.toString()}`;
}

export default function TrainingSection({ courses }: { courses: Course[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const revealed = useInView(sectionRef, { once: true, margin: "-80px" });
  const preferred = FEATURED_SLUGS.flatMap((slug) => {
    const course = courses.find((item) => item.slug === slug);
    return course ? [course] : [];
  });
  const featured = [
    ...preferred,
    ...courses.filter((course) => !preferred.some((item) => item.slug === course.slug)),
  ].slice(0, 4);

  return (
    <section
      ref={sectionRef}
      className="th-section"
      data-in={revealed}
      aria-labelledby="th-heading"
    >
      <div className="th-head">
        <div className="th-reveal" style={rise(0)}>
          <span className="th-eyebrow">Training Programs</span>
          <h2 id="th-heading" className="th-title">
            Invest in your <span className="th-grad">future</span>
          </h2>
          <p className="th-sub">
            Structured, mentor-led programs that take you from beginner to
            professional. Pick the path that fits your goals.
          </p>
        </div>

        <Link href="/trainings" className="th-all th-reveal" style={rise(1)}>
          View all programs <ArrowRight size={16} aria-hidden />
        </Link>
      </div>

      <div className="th-grid">
        {featured.map((course, index) => (
          <div className="th-reveal" style={rise(index + 2)} key={course.slug}>
            <CourseCard
              course={course}
              enrollUrl={enrollHref(course)}
              className="th-course-card"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
