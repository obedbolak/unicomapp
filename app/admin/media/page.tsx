import { redirect } from "next/navigation";
import { serverApiGet } from "@/lib/api.server";
import { requireAdmin } from "@/lib/auth";
import { PageHeader } from "@/components/dashboard/ui";
import MediaClientPage from "./media-client";

export const dynamic = "force-dynamic";

export default async function AdminMediaPage() {
  const admin = await requireAdmin();
  if (!admin) redirect("/login?callbackUrl=/admin/media");

  const { media } = await serverApiGet<{
    media: {
      id: string;
      filename: string;
      url: string | null;
      size: number;
      contentType: string;
      createdAt: Date;
    }[];
  }>("/api/admin/media");

  return (
    <>
      <PageHeader
        title="Media Gallery"
        subtitle="Manage and upload photos and videos to use anywhere on the site."
      />
      <MediaClientPage initialMedia={media as any} />
    </>
  );
}
