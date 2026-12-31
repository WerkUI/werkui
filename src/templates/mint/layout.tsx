"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bell, Blocks, CalendarDays, Columns3, Home, KeyRound, LayoutDashboard, LogIn, Moon, ShieldCheck, ShoppingBag, Sun, UserPlus } from "lucide-react";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader, SidebarItem, SidebarProvider, SidebarTrigger, SidebarUser } from "@/components/ui/sidebar";
import { ThemeMenu } from "@/components/ui/theme-menu";
import { Topbar, TopbarMenu, TopbarSearch } from "@/components/ui/topbar";
import { AuthShell } from "./auth-shell";
import { events, today } from "./data";
import { iris } from "./theme";
import { Logo } from "./ui";

/** Folder of the pages inside app. Change it when you move them, or leave it empty when they sit at the top of app. */
const root = "/mint";
const modeKey = "mint-mode";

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
      schemes={[iris]}
      storageKey="mint-scheme"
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

const groups = [
  {
    label: "Home",
    icon: <Home />,
    pages: [
      { label: "Dashboard", href: "", icon: <LayoutDashboard /> },
      { label: "Orders", href: "/orders", icon: <ShoppingBag /> },
    ],
  },
  {
    label: "Applications",
    icon: <Blocks />,
    pages: [
      { label: "Board", href: "/board", icon: <Columns3 /> },
      { label: "Calendar", href: "/calendar", icon: <CalendarDays /> },
    ],
  },
  {
    label: "Account",
    icon: <ShieldCheck />,
    pages: [
      { label: "Sign in", href: "/sign-in", icon: <LogIn /> },
      { label: "Sign up", href: "/sign-up", icon: <UserPlus /> },
      { label: "Reset password", href: "/forgot-password", icon: <KeyRound /> },
    ],
  },
];
const account = groups[2].pages;

const panelLink = "block rounded-md p-2.5 font-medium hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

/** The frame around every page: sidebar and top row for the app, the split screen for the account pages. */
export function MintLayout({ children }: { children: React.ReactNode }) {
  const base = useBase();
  const path = usePathname().slice(base.length).replace(/\/$/, "");
  const page = groups.flatMap((g) => g.pages).find((p) => p.href === path) ?? groups[0].pages[0];
  // The search belongs to one page and starts empty on the next one.
  const [search, setSearch] = React.useState({ path, text: "" });
  const query = search.path === path ? search.text : "";

  return (
    <>
      <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: restoreMode }} />
      {account.some((item) => item.href === path) ? (
        <AuthShell base={base} menu={<ModeMenu />}>
          {children}
        </AuthShell>
      ) : (
        <SidebarProvider>
          <div className="flex min-h-svh w-full bg-background text-foreground">
            <Sidebar className="lg:w-60">
              <SidebarHeader className="pb-6">
                <Logo href={base || "/"} />
              </SidebarHeader>
              <SidebarContent className="gap-3">
                {groups.map((group) => (
                  <SidebarGroup key={group.label} label={group.label} icon={group.icon} active={group.pages.includes(page)} defaultOpen={group.pages !== account}>
                    {group.pages.map((item) => (
                      <SidebarItem key={item.href} as={Link} href={`${base}${item.href}` || "/"} icon={item.icon} active={item === page}>
                        {item.label}
                      </SidebarItem>
                    ))}
                  </SidebarGroup>
                ))}
              </SidebarContent>
              <SidebarFooter>
                <SidebarUser
                  name="Anita Cruz"
                  description="Log out"
                  href={`${base}/sign-in`}
                  className="bg-primary bg-[image:var(--highlight-image,none)] text-primary-foreground hover:bg-primary/90 [&_span]:text-primary-foreground"
                />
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
                <TopbarMenu label="Next events" icon={<Bell />} dot>
                  {events
                    .filter((e) => e.start >= today)
                    .slice(0, 3)
                    .map((e) => (
                      <Link key={e.id} href={`${base}/calendar`} className={panelLink}>
                        {e.title}
                        <span className="block text-xs font-normal text-muted-foreground">{e.detail}</span>
                      </Link>
                    ))}
                </TopbarMenu>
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
