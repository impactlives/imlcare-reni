import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import PageBanner from "../shared/page-banner";
import AnimatedStatistic from "../components/animated-statistic";
import {
  outreachPhotos,
  outreachProvisions,
  outreachReach,
  outreachSummary,
} from "../shared/outreach";

export const metadata: Metadata = {
  title: "Community Outreach | Impact Lives Care",
  description:
    "Through our Impact Lives outreaches, we have reached over 500 people with free check-ups, health coverage, medication and glasses.",
};

export default function CommunityOutreachPage() {
  return (
    <>
      <PageBanner id="outreach-heading" eyebrow="COMMUNITY OUTREACH">
        Bringing care closer
        <br className="hidden sm:block" /> to the community.
      </PageBanner>

      <section
        aria-labelledby="outreach-impact-heading"
        className="mx-auto w-full max-w-6xl px-6 py-12"
      >
        <div className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-primary sm:text-sm">
              IMPACT LIVES INITIATIVE
            </p>
            <h2
              id="outreach-impact-heading"
              className="mt-5 text-3xl leading-tight font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              Healthcare at your locality,
              <br /> One life at a time.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {outreachSummary}
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-[repeat(auto-fit,minmax(11rem,1fr))]">
              {outreachProvisions.map(({ title, icon: Icon }) => (
                <li
                  key={title}
                  className="flex items-center gap-4 rounded-2xl border border-primary/10 bg-card p-4"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="text-base font-medium text-foreground">
                    {title}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <dl className="flex flex-col rounded-3xl bg-brand-purple-dark p-8 text-white sm:p-10">
            <dt className="order-2 mt-4 text-base leading-relaxed text-white/80">
              People reached with free care through our outreaches
            </dt>
            <dd className="text-[clamp(3rem,8vw,5rem)] leading-none font-semibold tracking-tight text-white tabular-nums">
              <AnimatedStatistic value={outreachReach} />
            </dd>
          </dl>
        </div>
      </section>

      <section
        aria-labelledby="outreach-gallery-heading"
        className="mx-auto w-full max-w-6xl px-6 py-12"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-primary sm:text-sm">
            FROM THE FIELD
          </p>
          <h2
            id="outreach-gallery-heading"
            className="mt-5 text-3xl leading-tight font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            Moments from our outreaches.
          </h2>
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {outreachPhotos.map((photo) => (
            <li key={photo.src}>
              <figure>
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-muted">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1152px) 264px, (min-width: 1024px) 23vw, (min-width: 640px) 46vw, calc(100vw - 48px)"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-sm font-medium text-body-text">
                  {photo.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <figure className="mt-12">
          <video
            controls
            playsInline
            preload="none"
            poster="/reni4.jpeg"
            aria-label="Video from an Impact Lives community outreach"
            className="aspect-video w-full rounded-3xl bg-muted object-cover"
          >
            <source src="/renivideo1.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <figcaption className="mt-3 text-sm text-muted-foreground">
            A look inside one of our Impact Lives outreaches.
          </figcaption>
        </figure>
      </section>

      <section
        aria-labelledby="outreach-cta-heading"
        className="mx-auto w-full max-w-6xl px-6 pt-12 pb-20"
      >
        <div className="relative overflow-hidden rounded-3xl bg-brand-purple-dark p-8 text-white sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full border border-white/10"
          />
          <div className="relative max-w-2xl">
            <h2
              id="outreach-cta-heading"
              className="text-2xl leading-tight font-semibold tracking-tight text-white sm:text-3xl"
            >
              Bring an outreach to your community.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/75">
              Partner with us, volunteer or invite us to your community. Talk to
              our team about our next outreach.
            </p>
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "mt-7 h-12 gap-3 rounded-xl border-white/30 bg-white px-6 text-brand-purple-dark [--button-bg:white] [--button-fg:var(--brand-purple-dark)]",
              )}
            >
              Talk to our team
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
