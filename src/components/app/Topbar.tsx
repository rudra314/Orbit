"use client";

import { usePathname } from "next/navigation";
import { ThemeToggle } from "@/components/ThemeToggle";
import { NotificationBell } from "@/components/notifications/NotificationBell";

// Maps the route slug (everything after the /[projectKey]/ segment) to a
// human title. Falls back to title-casing the last segment for anything unlisted.
const TITLE_BY_SLUG: Record<string, string> = {
  board: "Board",
  backlog: "Backlog",
  sprints: "Sprints",
  "ai-review": "AI Review",
  deliverables: "Deliverables",
  reports: "Reports",
  pulse: "Daily Pulse",
  "pulse/digest": "Team Digest",
  dashboard: "Dashboard",
  activity: "Activity",
  audit: "Audit",
  settings: "Settings",
  "settings/ai": "AI Settings",
  "settings/team": "Team Settings",
};

function titleFromPath(pathname: string) {
  const [, ...rest] = pathname.split("/").filter(Boolean); // drop the projectKey
  const slug = rest.join("/");
  if (TITLE_BY_SLUG[slug]) return TITLE_BY_SLUG[slug];
  const last = rest[rest.length - 1] ?? "";
  return last
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function Topbar({ user }: { user: { name: string; email: string } }) {
  const pathname = usePathname();
  const initials = (user.name || user.email)
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-background px-6">
      <h1 className="text-sm font-semibold text-foreground">
        {titleFromPath(pathname)}
      </h1>

      <div className="flex items-center gap-3">
        <NotificationBell />

        <ThemeToggle />

        <div className="flex items-center gap-2">
          <span
            title={user.email}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-xs font-semibold text-primary-foreground"
          >
            {initials}
          </span>
          <form action="/auth/signout" method="post">
            <button
              type="submit"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Sign out
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
