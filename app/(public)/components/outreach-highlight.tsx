import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import AnimatedStatistic from "./animated-statistic";
import {
  outreachPhotos,
  outreachProvisions,
  outreachReach,
  outreachSummary,
} from "../shared/outreach";

const [firstPhoto] = outreachPhotos;

export default function OutreachHighlight() {
  return (
    <section
      aria-labelledby="outreach-highlight-heading"
      className="py-20 sm:py-28"
    >
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-primary sm:text-sm">
            COMMUNITY OUTREACH
          </p>
          <h2
            id="outreach-highlight-heading"
            className="mt-5 text-3xl leading-tight font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            Care that reaches
            <br /> beyond the home.
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            {outreachSummary}
          </p>
          <dl className="mt-8 flex flex-wrap items-end gap-x-8 gap-y-4 border-l-2 border-primary/15 pl-5">
            <div className="flex flex-col gap-2">
              <dt className="order-2 text-sm text-muted-foreground">
                People reached
              </dt>
              <dd className="order-1 text-[clamp(2.25rem,5vw,3.5rem)] leading-none font-semibold tracking-tight text-brand-magenta tabular-nums">
                <AnimatedStatistic value={outreachReach} />
              </dd>
            </div>
          </dl>
          <ul className="mt-6 flex flex-wrap gap-2">
            {outreachProvisions.map(({ title, icon: Icon }) => (
              <li
                key={title}
                className="flex items-center gap-2 rounded-full bg-secondary px-3.5 py-1.5 text-sm font-medium text-primary"
              >
                <Icon className="size-4" aria-hidden="true" />
                {title}
              </li>
            ))}
          </ul>
          <Link
            href="/community-outreach"
            className={cn(buttonVariants(), "mt-8 h-12 gap-3 rounded-xl px-6")}
          >
            See our outreach
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="relative mx-auto aspect-3/4 w-full max-w-md overflow-hidden rounded-2xl bg-muted">
          <Image
            src={firstPhoto.src}
            alt={firstPhoto.alt}
            fill
            sizes="(min-width: 480px) 448px, calc(100vw - 32px)"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
