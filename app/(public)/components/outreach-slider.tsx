"use client";

import { useMemo, useState, useSyncExternalStore, useEffect } from "react";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import type { OutreachPhoto } from "../shared/outreach";

const motionQuery = "(prefers-reduced-motion: reduce)";
function subscribe(callback: () => void) {
  const preference = window.matchMedia(motionQuery);
  preference.addEventListener("change", callback);
  return () => preference.removeEventListener("change", callback);
}

export default function OutreachSlider({ photos }: { photos: OutreachPhoto[] }) {
  const reducedMotion = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(motionQuery).matches,
    () => true,
  );
  const autoplay = useMemo(
    () =>
      Autoplay({
        active: !reducedMotion,
        delay: 4000,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
        stopOnFocusIn: true,
      }),
    [reducedMotion],
  );

  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    if (!api) return;
    const update = () => setCurrent(api.selectedScrollSnap());
    update();
    api.on("select", update);
    return () => {
      api.off("select", update);
    };
  }, [api]);

  return (
    <Carousel
      opts={{ align: "start", loop: true }}
      plugins={[autoplay]}
      setApi={setApi}
      aria-label="Photos from our outreaches"
      className="mt-10 min-w-0"
    >
      <CarouselContent className="-ml-4 sm:-ml-5">
        {photos.map((photo, index) => {
          const ratio = photo.width / photo.height;
          return (
            <CarouselItem
              key={photo.src}
              aria-label={`${index + 1} of ${photos.length}`}
              className="basis-auto pl-4 sm:pl-5"
            >
              <figure>
                <div
                  className="relative h-72 max-w-[calc(100vw-3rem)] overflow-hidden rounded-2xl bg-muted sm:h-96 lg:h-112"
                  style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes={`(min-width: 1024px) ${Math.round(448 * ratio)}px, (min-width: 640px) ${Math.round(384 * ratio)}px, ${ratio > 1 ? "100vw" : `${Math.round(288 * ratio)}px`}`}
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-sm font-medium text-body-text">
                  {photo.caption}
                </figcaption>
              </figure>
            </CarouselItem>
          );
        })}
      </CarouselContent>

      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground tabular-nums">
          {current + 1} / {photos.length}
        </p>
        <div className="flex gap-3">
          <CarouselPrevious size="icon" className="static inset-auto my-0 size-11" />
          <CarouselNext size="icon" className="static inset-auto my-0 size-11" />
        </div>
      </div>
    </Carousel>
  );
}
