"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, KeyRound, LogIn, Moon, Sun, UserPlus } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarProvider,
  SidebarSearch,
  SidebarTrigger,
  SidebarUser,
} from "@/components/ui/sidebar";
import { ThemeMenu } from "@/components/ui/theme-menu";
import { AuthShell } from "./auth-shell";
import { nebula } from "./theme";
import { buttonStyle, Logo } from "./ui";

/** Folder of the pages inside app. Change it when you move them, or leave it empty when they sit at the top of app. */
const root = "/dark-admin";
const modeKey = "dark-admin-mode";

/** Address of the start page, wherever the folder sits in app. */
export function useBase() {
  const path = usePathname();
  return path.slice(0, path.indexOf(root) + root.length);
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["class"] });
  return () => observer.disconnect();
}

function setMode(mode: "light" | "dark") {
  document.documentElement.classList.toggle("dark", mode === "dark");
  document.documentElement.style.colorScheme = mode;
  try {
    localStorage.setItem(modeKey, mode);
  } catch {
    // Storage can be blocked. The choice then lasts until the page is closed.
  }
}

// Runs before the first paint. The template is dark until the visitor picks light.
const restoreMode = `(()=>{let m;try{m=localStorage.getItem("${modeKey}")}catch{}const e=document.documentElement,d=m!=="light";e.classList.toggle("dark",d);e.style.colorScheme=d?"dark":"light"})()`;

function ModeMenu() {
  const dark = React.useSyncExternalStore(
    subscribe,
    () => document.documentElement.classList.contains("dark"),
    () => true,
  );
  return (
    <ThemeMenu
      schemes={[nebula]}
      storageKey="dark-admin-scheme"
      mode={dark ? "dark" : "light"}
      onModeChange={setMode}
      className="shrink-0"
      icon={
        <>
          <Sun aria-hidden className="dark:hidden" />
          <Moon aria-hidden className="hidden dark:block" />
        </>
      }
    />
  );
}

const dashboards = [
  { label: "Analytics", href: "" },
  { label: "Sales", href: "/sales" },
  { label: "E-commerce", href: "/ecommerce" },
];
const account = [
  { label: "Sign in", href: "/sign-in", icon: <LogIn /> },
  { label: "Sign up", href: "/sign-up", icon: <UserPlus /> },
  { label: "Forgot password", href: "/forgot-password", icon: <KeyRound /> },
];

/** The frame around every page: the sidebar for the dashboards, the split screen for the account pages. */
export function DarkAdminLayout({ children }: { children: React.ReactNode }) {
  const [query, setQuery] = React.useState("");
  const base = useBase();
  const page = usePathname().slice(base.length).replace(/\/$/, "");
  const isAccount = account.some((item) => item.href === page);
  const matches = (item: { label: string }) => item.label.toLowerCase().includes(query.trim().toLowerCase());
  const found = { dashboards: dashboards.filter(matches), account: account.filter(matches) };

  return (
    <>
      <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: restoreMode }} />
      {isAccount ? (
        <AuthShell page={page} base={base} menu={<ModeMenu />}>
          {children}
        </AuthShell>
      ) : (
        <SidebarProvider>
          <div className="flex min-h-svh w-full bg-background text-foreground">
            <Sidebar className="lg:w-72">
              <SidebarHeader className="justify-between">
                <Logo href={base || "/"} />
                <ModeMenu />
              </SidebarHeader>
              <SidebarSearch placeholder="Find a page..." aria-label="Find a page" value={query} onChange={(e) => setQuery(e.target.value)} />
              <SidebarContent>
                {found.dashboards.length > 0 ? (
                  <SidebarGroup label="Dashboard" icon={<House />} active defaultOpen>
                    {found.dashboards.map((item) => (
                      <SidebarItem key={item.href} as={Link} href={`${base}${item.href}` || "/"} active={page === item.href}>
                        {item.label}
                      </SidebarItem>
                    ))}
                  </SidebarGroup>
                ) : null}
                {found.account.map((item) => (
                  <SidebarItem key={item.href} as={Link} href={`${base}${item.href}`} icon={item.icon}>
                    {item.label}
                  </SidebarItem>
                ))}
                {found.dashboards.length + found.account.length === 0 ? <p className="px-3 py-2 text-sm text-muted-foreground">No page found.</p> : null}
              </SidebarContent>
              <SidebarFooter>
                <SidebarUser href={`${base}/sign-in`} name="Sam Lee" description="Sign out" />
                <Link href={`${base}/sign-up`} className={buttonStyle({ size: "sm" })}>
                  Upgrade plan
                </Link>
              </SidebarFooter>
            </Sidebar>
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex items-center gap-3 border-b px-4 py-3 md:px-6 lg:hidden">
                <SidebarTrigger />
                <Logo href={base || "/"} />
              </div>
              <main className="flex min-w-0 flex-1 flex-col gap-6 px-4 py-6 md:px-6 lg:p-8">{children}</main>
            </div>
          </div>
        </SidebarProvider>
      )}
    </>
  );
}
