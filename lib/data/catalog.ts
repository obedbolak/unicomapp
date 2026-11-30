// lib/data/catalog.ts
//
// Server-side reader for the course catalogue. Fetches published Programs from
// unicomteam-server (/api/catalog); if the API server is unreachable (for
// example during a static build) it falls back to the static catalogue so the
// pages keep working.
//
// Server components only — do not import this from a "use client" file.

import { apiBase } from "@/lib/api.server";
import { allCourses, type Course } from "@/lib/data/trainings";

/** All published courses (professional, online, crash), in display order. */
export async function getCourses(): Promise<Course[]> {
  try {
    const res = await fetch(`${apiBase()}/api/catalog`, {
      next: { revalidate: 60 },
    });
    if (res.ok) {
      const data = (await res.json()) as { courses?: Course[] };
      if (Array.isArray(data.courses) && data.courses.length > 0) {
        return data.courses;
      }
    }
  } catch (err) {
    console.error("Catalogue API read failed, using static data:", err);
  }
  return allCourses;
}

export async function getCourse(slug: string): Promise<Course | null> {
  try {
    const res = await fetch(
      `${apiBase()}/api/catalog/${encodeURIComponent(slug)}`,
      { next: { revalidate: 60 } },
    );
    if (res.status === 404) return null;
    if (res.ok) {
      const data = (await res.json()) as { course?: Course | null };
      if (data.course) return data.course;
    }
  } catch (err) {
    console.error("Catalogue item API read failed, using static data:", err);
  }
  return allCourses.find((c) => c.slug === slug) ?? null;
}
