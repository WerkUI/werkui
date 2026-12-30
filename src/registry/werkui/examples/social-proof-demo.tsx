import { SocialProof } from "@/registry/werkui/social-proof";

const avatars = [1, 2, 3, 4, 5].map((n) => `/avatars/${n}.webp`);

export default function SocialProofDemo() {
  return (
    <div className="flex flex-col gap-10">
      <SocialProof avatars={avatars} title="2,000+ teams" description="plan their week with Acme" />
      <SocialProof avatars={avatars.slice(0, 4)} rating={4.5} title="4.5" description="from 200+ reviews" />
    </div>
  );
}
