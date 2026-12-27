import * as React from "react";
import { Star } from "lucide-react";
import { Avatar, AvatarGroup } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

export interface SocialProofProps extends Omit<React.ComponentProps<"div">, "title"> {
  /** Image URLs of the round pictures. They are decoration, so screen readers skip them. */
  avatars: string[];
  /** The number or claim, e.g. "2,000+ teams". */
  title: React.ReactNode;
  /** What the number counts, or where it comes from. */
  description?: React.ReactNode;
  /** Average rating out of 5. Shows stars before the title. Leave it out if you have no real reviews. */
  rating?: number;
}

/** Overlapping pictures next to a number, for the space under the buttons of a hero. */
export function SocialProof({ avatars, title, description, rating, className, ...props }: SocialProofProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-x-4 gap-y-3 text-left", className)} {...props}>
      <AvatarGroup aria-hidden max={avatars.length} size="lg" className="shrink-0 -space-x-3 [&>span]:ring-background">
        {avatars.map((src) => (
          <Avatar key={src} name="" src={src} size="lg" />
        ))}
      </AvatarGroup>
      <div className="min-w-0 text-sm">
        <div className="flex flex-wrap items-center gap-x-2 text-base font-semibold text-foreground">
          {rating === undefined ? null : (
            <span role="img" aria-label={`Rated ${rating} out of 5`} className="flex gap-0.5">
              {Array.from({ length: 5 }, (_, i) => (
                <span key={i} className="relative size-4">
                  <Star className="size-4 fill-border text-border" />
                  <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${Math.min(1, Math.max(0, rating - i)) * 100}%` }}>
                    <Star className="size-4 fill-primary text-primary" />
                  </span>
                </span>
              ))}
            </span>
          )}
          {title}
        </div>
        {description && <p className="text-muted-foreground">{description}</p>}
      </div>
    </div>
  );
}
