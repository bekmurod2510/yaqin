import { Benefits } from "@/components/landing/benefits";
import { Hero } from "@/components/landing/hero";
import { RecentItems } from "@/components/landing/recent-items";
import { Reviews } from "@/components/landing/reviews";
import { WhyYaqin } from "@/components/landing/why-yaqin";

export default function Home() {
  return (
    <main>
      <Hero />
      <RecentItems />
      <Reviews />
      <WhyYaqin />
      <Benefits />
    </main>
  );
}
