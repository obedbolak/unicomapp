"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, SlidersHorizontal, X } from "lucide-react";

import "./academy.css";
import CourseCard from "./CourseCard";
import {
  internshipPlacements,
  type Course,
  type CourseKind,
  type DeliveryMode,
} from "@/lib/data/trainings";

type CourseFilter = "ALL" | CourseKind;
type SortOrder = "recommended" | "name" | "price";

const COURSE_TYPES: { value: CourseFilter; label: string }[] = [
  { value: "ALL", label: "All courses" },
  { value: "TRAINING", label: "Professional training" },
  { value: "CRASH_COURSE", label: "Crash courses" },
  { value: "ONLINE_COURSE", label: "Online courses" },
];

const FORMATS: { value: DeliveryMode; label: string }[] = [
  { value: "PHYSICAL", label: "In person" },
  { value: "LIVE_ONLINE", label: "Live online" },
  { value: "SELF_PACED", label: "Self-paced" },
];

const valueProps = [
  {
    icon: "💰",
    title: "Pay Once, Learn for Life",
    text: "Lifetime access to all materials, recordings, and our private community.",
  },
  {
    icon: "🛡️",
    title: "7-Day Money-Back Guarantee",
    text: "Not satisfied in your first week? Get a full refund, no questions asked.",
  },
  {
    icon: "💳",
    title: "Flexible Payment Plans",
    text: "Split your tuition into easy monthly installments that fit your budget.",
  },
  {
    icon: "📜",
    title: "Verified Certificate",
    text: "Earn a certificate with a QR code that anyone can scan to confirm it is genuine.",
  },
];

function enrollHref(course: Course) {
  const params = new URLSearchParams({
    course: course.title,
    category: course.category,
    price: course.variants[0]?.price ?? "",
  });
  return `/trainings/enroll?${params.toString()}`;
}

function priceValue(course: Course) {
  const value = Number(course.variants[0]?.price.replace(/\D/g, "") ?? 0);
  return Number.isFinite(value) ? value : Number.POSITIVE_INFINITY;
}

export default function TrainingsView({ courses }: { courses: Course[] }) {
  const [courseType, setCourseType] = useState<CourseFilter>("ALL");
  const [format, setFormat] = useState<DeliveryMode | "ALL">("ALL");
  const [subject, setSubject] = useState("All subjects");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOrder>("recommended");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const subjects = useMemo(
    () => ["All subjects", ...new Set(courses.map((course) => course.category))],
    [courses],
  );
  const typeCounts = useMemo(
    () => ({
      ALL: courses.length,
      TRAINING: courses.filter((course) => course.kind === "TRAINING").length,
      CRASH_COURSE: courses.filter((course) => course.kind === "CRASH_COURSE").length,
      ONLINE_COURSE: courses.filter((course) => course.kind === "ONLINE_COURSE").length,
    }),
    [courses],
  );

  const visibleCourses = useMemo(() => {
    const query = search.trim().toLowerCase();
    const results = courses.filter((course) => {
      const matchesType = courseType === "ALL" || course.kind === courseType;
      const matchesFormat = format === "ALL" || course.modes.includes(format);
      const matchesSubject = subject === "All subjects" || course.category === subject;
      const matchesSearch =
        !query ||
        [course.title, course.subtitle, course.description, course.category, ...(course.topics ?? [])]
          .join(" ")
          .toLowerCase()
          .includes(query);
      return matchesType && matchesFormat && matchesSubject && matchesSearch;
    });

    return results.sort((a, b) => {
      if (sort === "name") return a.title.localeCompare(b.title);
      if (sort === "price") return priceValue(a) - priceValue(b);
      return Number(b.featured) - Number(a.featured) || a.title.localeCompare(b.title);
    });
  }, [courseType, courses, format, search, sort, subject]);

  const resetFilters = () => {
    setCourseType("ALL");
    setFormat("ALL");
    setSubject("All subjects");
    setSearch("");
    setSort("recommended");
  };

  return (
    <div className="academy">
      <section className="training-catalog" id="courses" aria-label="Course catalogue">
        <div className="training-catalog__heading">
          <div>
            <span className="training-catalog__eyebrow">Find your next step</span>
            <h2>Explore our courses</h2>
            <p>Choose a learning path, then narrow it down by subject and format.</p>
          </div>
          <Link className="training-catalog__internship-link" href="/trainings/internships">
            Explore internship placements
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="training-catalog__mobile-tools">
          <label className="training-search">
            <Search size={17} aria-hidden="true" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search courses or skills"
              aria-label="Search courses or skills"
            />
          </label>
          <button
            type="button"
            className="training-filter-toggle"
            aria-expanded={filtersOpen}
            onClick={() => setFiltersOpen((open) => !open)}
          >
            {filtersOpen ? <X size={17} /> : <SlidersHorizontal size={17} />}
            Filters
          </button>
        </div>

        <div className="training-catalog__layout">
          <aside
            className={`training-filters${filtersOpen ? " training-filters--open" : ""}`}
            aria-label="Course filters"
          >
            <div className="training-filters__title">
              <h3>Filters</h3>
              <button type="button" onClick={resetFilters}>Clear all</button>
            </div>

            <label className="training-search training-search--desktop">
              <Search size={17} aria-hidden="true" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search courses"
                aria-label="Search courses"
              />
            </label>

            <fieldset className="training-filter-group">
              <legend>Course type</legend>
              {COURSE_TYPES.map((item) => (
                <label className="training-filter-option" key={item.value}>
                  <input
                    type="radio"
                    name="course-type"
                    checked={courseType === item.value}
                    onChange={() => setCourseType(item.value)}
                  />
                  <span>{item.label}</span>
                  <small>{typeCounts[item.value]}</small>
                </label>
              ))}
            </fieldset>

            <fieldset className="training-filter-group">
              <legend>Learning format</legend>
              <label className="training-filter-option">
                <input
                  type="radio"
                  name="course-format"
                  checked={format === "ALL"}
                  onChange={() => setFormat("ALL")}
                />
                <span>Any format</span>
              </label>
              {FORMATS.map((item) => (
                <label className="training-filter-option" key={item.value}>
                  <input
                    type="radio"
                    name="course-format"
                    checked={format === item.value}
                    onChange={() => setFormat(item.value)}
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </fieldset>

            <fieldset className="training-filter-group">
              <legend>Subject</legend>
              <select
                value={subject}
                onChange={(event) => setSubject(event.target.value)}
                aria-label="Filter by subject"
              >
                {subjects.map((item) => <option key={item}>{item}</option>)}
              </select>
            </fieldset>

            <Link className="training-filters__placements" href="/trainings/internships">
              <span aria-hidden="true">🤝</span>
              <span>
                <strong>Looking for an internship?</strong>
                <small>See available placements</small>
              </span>
              <span aria-hidden="true">→</span>
            </Link>
          </aside>

          <div className="training-results" aria-live="polite">
            <div className="training-results__bar">
              <p>
                <strong>{visibleCourses.length}</strong>{" "}
                {visibleCourses.length === 1 ? "course" : "courses"}
                {search.trim() && <> matching <strong>“{search.trim()}”</strong></>}
              </p>
              <label>
                <span>Sort by</span>
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value as SortOrder)}
                  aria-label="Sort courses"
                >
                  <option value="recommended">Recommended</option>
                  <option value="name">Name: A to Z</option>
                  <option value="price">Price: low to high</option>
                </select>
              </label>
            </div>

            {visibleCourses.length ? (
              <div className="training-results__grid">
                {visibleCourses.map((course) => (
                  <CourseCard
                    key={course.slug}
                    course={course}
                    enrollUrl={enrollHref(course)}
                  />
                ))}
              </div>
            ) : (
              <div className="training-empty">
                <span aria-hidden="true">🔎</span>
                <h3>No courses match those filters</h3>
                <p>Try a different search or clear some filters.</p>
                <button type="button" onClick={resetFilters}>Clear filters</button>
              </div>
            )}
          </div>
        </div>

        {courseType === "ALL" && (
          <div className="training-internship-banner">
            <span className="training-internship-banner__icon" aria-hidden="true">🤝</span>
            <div>
              <h3>Internship placements</h3>
              <p>{internshipPlacements.blurb} Available for {internshipPlacements.duration}.</p>
            </div>
            <Link href="/trainings/internships">See open placements →</Link>
          </div>
        )}
      </section>

      <section className="training-benefits" aria-labelledby="training-benefits-title">
        <div className="training-section-heading">
          <h2 id="training-benefits-title">Why enroll with UnicomTeam?</h2>
          <p>Your enrollment is protected, flexible, and built to pay off.</p>
        </div>
        <div className="training-benefits__grid">
          {valueProps.map((item) => (
            <article className="training-benefit" key={item.title}>
              <span aria-hidden="true">{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="training-final-cta">
        <span>Enrolment is open</span>
        <h2>Ready to start learning?</h2>
        <p>Pick a programme, choose how you want to attend, and our team will confirm your place and payment plan.</p>
        <Link href="/trainings/enroll">Enroll today →</Link>
        <small>✓ 7-day refund · ✓ Flexible payment plans · ✓ Lifetime access</small>
      </section>
    </div>
  );
}
