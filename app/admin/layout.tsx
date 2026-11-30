import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import Shell, { type NavItem } from "@/components/dashboard/Shell";

export const metadata = {
  title: "Admin — UnicomTeam",
  robots: { index: false, follow: false },
};

const nav: NavItem[] = [
  { href: "/admin", label: "Overview", icon: "grid" },
  {
    href: "#operations",
    label: "Operations",
    icon: "briefcase",
    children: [
      { href: "/admin/projects", label: "Projects", icon: "briefcase" },
      { href: "/admin/messages", label: "Messages", icon: "mail" },
      { href: "/admin/team", label: "Team", icon: "team" },
      { href: "/admin/media", label: "Media Gallery", icon: "image" },
    ]
  },
  {
    href: "#finance",
    label: "Finance",
    icon: "wallet",
    children: [
      { href: "/admin/payments", label: "Payments", icon: "wallet" },
      { href: "/admin/invoices", label: "Invoices", icon: "receipt" },
      { href: "/admin/wallet", label: "Wallet", icon: "wallet" },
    ]
  },
  {
    href: "#students",
    label: "Students",
    icon: "users",
    children: [
      { href: "/admin/enrollments", label: "Enrollments", icon: "users" },
      { href: "/admin/certificates", label: "Certificates", icon: "award" },
    ]
  },
  {
    href: "#audit",
    label: "Audit & Security",
    icon: "shield",
    section: "Audit",
    children: [
      { href: "/admin/activity", label: "Activity", icon: "pulse" },
      { href: "/admin/verifications", label: "Verifications", icon: "shield" },
    ]
  },
  {
    href: "#personal",
    label: "Personal",
    icon: "user",
    section: "Personal",
    children: [
      { href: "/admin/profile", label: "Profile", icon: "user" },
      { href: "/admin/settings", label: "Settings", icon: "settings" },
    ]
  },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await requireAdmin();
  if (!admin) redirect("/login?callbackUrl=/admin");

  return (
    <Shell
      nav={nav}
      userName={admin.name ?? admin.email ?? "Admin"}
      userTitle={admin.title}
      userImage={admin.image}
      profileHref="/admin/profile"
      workspace="admin"
      canSwitchWorkspace
    >
      {children}
    </Shell>
  );
}
