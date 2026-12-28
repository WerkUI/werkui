import { Avatar, AvatarGroup } from "@/components/ui/avatar";
import { AnnouncementBanner } from "@/components/ui/announcement-banner";
import { GradientText } from "@/components/ui/gradient-text";
import { HeroSection } from "@/components/hero-section";

const primaryButton =
  "inline-flex h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none";
const outlineButton =
  "inline-flex h-11 items-center justify-center rounded-full border bg-card px-5 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

export function HeroCentered() {
  return (
    <div className="bg-background">
      <HeroSection
        className="py-24 sm:py-32"
        announcement={
          <AnnouncementBanner href="#" badge="New">
            Shared inboxes are here
          </AnnouncementBanner>
        }
        title={
          <>
            Support that feels <GradientText>personal</GradientText>
          </>
        }
        description="Every message from every channel in one inbox, with the history next to it."
        actions={
          <>
            <a href="#" className={primaryButton}>
              Try it free
            </a>
            <a href="#" className={outlineButton}>
              See how it works
            </a>
          </>
        }
        media={
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
            <AvatarGroup aria-hidden max={4} size="lg" className="-space-x-1">
              {["Ava Chen", "Noah Patel", "Mia Lopez", "Leo Brown"].map((name) => (
                <Avatar key={name} name={name} size="lg" />
              ))}
            </AvatarGroup>
            <p className="text-sm text-muted-foreground">Built with support teams, for support teams</p>
          </div>
        }
      />
    </div>
  );
}
