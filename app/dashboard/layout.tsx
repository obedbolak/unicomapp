import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import Shell, { type NavItem } from "@/components/dashboard/Shell";

export const metadata = {
  title: "My work — UnicomTeam",
  robots: { index: false, follow: false },
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser();
  if (!user) redirect("/login?callbackUrl=/dashboard");

  const nav: NavItem[] = [
    { href: "/dashboard", label: "My work", icon: "grid" },
    { href: "/dashboard/projects", label: "Projects", icon: "briefcase" },
    { href: "/dashboard/wallet", label: "Wallet", icon: "wallet" },

    {
      href: "/dashboard/profile",
      label: "Profile",
      icon: "user",
      section: "Account",
    },
    { href: "/dashboard/settings", label: "Settings", icon: "settings" },
  ];

  return (
    <Shell
      nav={nav}
      userName={user.name ?? user.email ?? "Team member"}
      userTitle={user.title}
      userImage={user.image}
      profileHref="/dashboard/profile"
      workspace="staff"
      canSwitchWorkspace={user.role.includes("ADMIN")}
    >
      {children}
    </Shell>
  );
}
