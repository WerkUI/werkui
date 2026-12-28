"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, ChartNoAxesColumn, KeyRound, LayoutDashboard, LogIn, LogOut, Moon, Sun, UserPlus, Users } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarItem,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { ThemeMenu } from "@/components/ui/theme-menu";
import { Topbar, TopbarMenu, TopbarSearch, TopbarUser } from "@/components/ui/topbar";
import { AuthShell } from "./auth-shell";
import { customers, transactions } from "./data";
import { magma } from "./theme";
import { dollars, Logo } from "./ui";

/** Folder of the pages inside app. Change it when you move them, or leave it empty when they sit at the top of app. */
const root = "/elegant";
const modeKey = "elegant-mode";

/** Address of the start page, wherever the folder sits in app. */
export function useBase() {
  const path = usePathname();
  return path.slice(0, path.indexOf(root) + root.length);
}

const SearchContext = React.createContext("");

/** What the visitor typed into the search at the top. The lists on the page filter by it. */
export const useSearch = () => React.useContext(SearchContext);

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

// Runs before the first paint. The template is light until the visitor picks dark.
const restoreMode = `(()=>{let m;try{m=localStorage.getItem("${modeKey}")}catch{}const e=document.documentElement,d=m==="dark";e.classList.toggle("dark",d);e.style.colorScheme=d?"dark":"light"})()`;

function ModeMenu({ className }: { className?: string }) {
  const dark = React.useSyncExternalStore(
    subscribe,
    () => document.documentElement.classList.contains("dark"),
    () => false,
  );
  return (
    <ThemeMenu
      schemes={[magma]}
      storageKey="elegant-scheme"
      mode={dark ? "dark" : "light"}
      onModeChange={setMode}
      className={className}
      icon={
        <>
          <Sun aria-hidden strokeWidth={1.5} className="dark:hidden" />
          <Moon aria-hidden strokeWidth={1.5} className="hidden dark:block" />
        </>
      }
    />
  );
}

const pages = [
  { label: "Dashboard", href: "", icon: <LayoutDashboard /> },
  { label: "Sales", href: "/sales", icon: <ChartNoAxesColumn /> },
  { label: "Customers", href: "/customers", icon: <Users />, count: customers.length },
];
const account = [
  { label: "Sign in", href: "/sign-in", icon: <LogIn /> },
  { label: "Sign up", href: "/sign-up", icon: <UserPlus /> },
  { label: "Reset password", href: "/forgot-password", icon: <KeyRound /> },
];

const panelLink = "block rounded-md p-2.5 font-medium hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

/** The frame around every page: sidebar and top row for the app, the split card for the account pages. */
export function ElegantLayout({ children }: { children: React.ReactNode }) {
  const base = useBase();
  const path = usePathname().slice(base.length).replace(/\/$/, "");
  const page = pages.find((p) => p.href === path) ?? pages[0];
  // The search belongs to one page and starts empty on the next one.
  const [search, setSearch] = React.useState({ path, text: "" });
  const query = search.path === path ? search.text : "";

  return (
    <>
      <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: restoreMode }} />
      {account.some((item) => item.href === path) ? (
        <AuthShell page={path} base={base} menu={<ModeMenu />}>
          {children}
        </AuthShell>
      ) : (
        <SidebarProvider>
          <div className="flex min-h-svh w-full bg-background text-foreground">
            <Sidebar variant="floating" className="lg:w-64">
              <SidebarHeader className="pb-6">
                <Logo href={base || "/"} />
              </SidebarHeader>
              <SidebarContent>
                {pages.map((item) => (
                  <SidebarItem key={item.href} as={Link} href={`${base}${item.href}` || "/"} icon={item.icon} active={item === page} trailing={item.count}>
                    {item.label}
                  </SidebarItem>
                ))}
                <SidebarSeparator />
                {account.map((item) => (
                  <SidebarItem key={item.href} as={Link} href={`${base}${item.href}`} icon={item.icon}>
                    {item.label}
                  </SidebarItem>
                ))}
              </SidebarContent>
              <SidebarFooter>
                <SidebarItem as={Link} href={`${base}/sign-in`} icon={<LogOut />}>
                  Log out
                </SidebarItem>
              </SidebarFooter>
            </Sidebar>
            <div className="flex min-w-0 flex-1 flex-col gap-4 p-4 sm:gap-6 sm:p-6">
              <Topbar title={page.label} leading={<SidebarTrigger />}>
                <TopbarSearch
                  aria-label={`Search in ${page.label.toLowerCase()}`}
                  value={query}
                  onChange={(e) => setSearch({ path, text: e.target.value })}
                />
                <ModeMenu className="shrink-0 rounded-lg border bg-card text-foreground max-[21rem]:hidden lg:size-10" />
                <TopbarMenu label="Notifications, 3 new" icon={<Bell />} dot>
                  {transactions.slice(0, 3).map((t) => (
                    <Link key={t.name} href={`${base}/sales`} className={panelLink}>
                      {t.name} paid {dollars(t.amount)}
                      <span className="block text-xs font-normal text-muted-foreground">{t.date}</span>
                    </Link>
                  ))}
                </TopbarMenu>
                <TopbarUser name="Sam Lee">
                  <Link href={`${base}/sign-in`} className={panelLink}>
                    Log out
                  </Link>
                </TopbarUser>
              </Topbar>
              <main className="flex min-w-0 flex-1 flex-col gap-4 sm:gap-6">
                <SearchContext value={query}>{children}</SearchContext>
              </main>
            </div>
          </div>
        </SidebarProvider>
      )}
    </>
  );
}
