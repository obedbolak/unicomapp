"use client";

import { useState } from "react";
import Link from "next/link";
import { Clock, MapPin, PlayCircle, User } from "lucide-react";
import { MODE_LABEL, type Course } from "@/lib/data/trainings";
import "./course-card.css";

/**
 * One course card for every course type. Cover on top, then meta, title,
 * instructor and price. Only real course data is shown: no ratings or counts
 * that we do not have.
 */
export default function CourseCard({
  course,
  enrollUrl,
  className,
}: {
  course: Course;
  enrollUrl: string;
  className?: string;
}) {
  const lessons = (course.curriculum ?? []).flatMap((s) => s.lessons);
  const durations = Array.from(new Set(course.variants.map((v) => v.duration)));
  const lowest = course.variants[0]?.price;
  const [noArt, setNoArt] = useState(false);

  return (
    <article className={`cc${className ? ` ${className}` : ""}`} style={{ ["--cc-accent" as string]: course.badgeText }}>
      <Link href={`/trainings/${course.slug}`} className="cc-cover" aria-label={course.title}>
        <span className="cc-glow" aria-hidden />
        <span className="cc-grid" aria-hidden />
        {noArt ? (
          <span className="cc-icon" aria-hidden>{course.icon}</span>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className="cc-art"
            src={`/images/courses/${course.slug}.webp`}
            alt=""
            loading="lazy"
            onError={() => setNoArt(true)}
          />
        )}
        <svg className="cc-cloud" viewBox="0 0 200 60" aria-hidden preserveAspectRatio="none">
          <path
            d="M0 60V40c10-14 28-14 36-4 6-16 30-22 44-8 8-10 26-10 34 2 10-14 34-12 42 4 8-6 30-4 44 6V60z"
            fill="rgba(255,255,255,0.07)"
          />
        </svg>
        <span className="cc-pill">{course.category}</span>
        {course.featured && <span className="cc-pop">★ Popular</span>}
      </Link>

      <div className="cc-body">
        <div className="cc-meta">
          <span><Clock size={13} aria-hidden /> {durations.join(" · ")}</span>
          {lessons.length > 0 && (
            <span><PlayCircle size={13} aria-hidden /> {lessons.length} lessons</span>
          )}
        </div>

        <h3 className="cc-title">
          <Link href={`/trainings/${course.slug}`}>{course.title}</Link>
        </h3>
        <p className="cc-sub">{course.subtitle}</p>

        <div className="cc-modes">
          <MapPin size={13} aria-hidden />
          {course.modes.map((m) => MODE_LABEL[m]).join(" · ")}
        </div>

        <div className="cc-foot">
          <div className="cc-who">
            <User size={14} aria-hidden />
            <span>{course.instructor ?? "UnicomTeam"}</span>
          </div>
          <div className="cc-price">
            <small>From</small> {lowest}
          </div>
        </div>

        <div className="cc-actions">
          <Link href={enrollUrl} className="cc-btn cc-btn--solid">Enrol</Link>
          <Link href={`/trainings/${course.slug}`} className="cc-btn">Details</Link>
        </div>
      </div>
    </article>
  );
}
