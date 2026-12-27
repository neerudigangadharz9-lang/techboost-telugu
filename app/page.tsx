import { SiteHeader } from "@/app/_components/site-header";
import { Hero } from "@/app/_components/hero";
import { Topics } from "@/app/_components/topics";
import { LearningPath } from "@/app/_components/learning-path";
import { JoinCta } from "@/app/_components/join-cta";
import { SiteFooter } from "@/app/_components/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-24 px-5 pb-24 md:gap-32 md:px-8">
        <Hero />
        <Topics />
        <LearningPath />
        <JoinCta />
      </main>
      <SiteFooter />
    </>
  );
}
