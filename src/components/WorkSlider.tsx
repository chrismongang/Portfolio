import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { LoopVideo } from "./LoopVideo";

type Slide = {
  slug: string;
  title: string;
  text: string;
  playbackId: string;
  quote?: { text: string; author: string };
};

/** Shows one film at a time, with that film's quote below. Arrows on all screens, swiping on touch screens. */
export function WorkSlider({ slides }: { slides: Slide[] }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const index = Math.round(track.scrollLeft / track.clientWidth);
      setActive(Math.min(Math.max(index, 0), slides.length - 1));
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, [slides.length]);

  const goTo = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const next = (index + slides.length) % slides.length;
    track.scrollTo({ left: next * track.clientWidth, behavior: "smooth" });
  };

  const current = slides[active];

  return (
    // At most as wide as the film on the case study pages, and narrow enough on
    // shorter screens that film, title and quote fit on one screen together.
    <div className="mx-auto w-full max-w-[min(58rem,calc((100svh-26rem)*16/9))] min-w-[min(100%,20rem)]">
      <ul
        ref={trackRef}
        className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Selected work"
      >
        {slides.map((slide, index) => (
          <li
            key={slide.slug}
            className="w-full shrink-0 snap-center"
            aria-hidden={index !== active}
          >
            <Link
              to={`/work/${slide.slug}`}
              tabIndex={index === active ? 0 : -1}
              className="block"
            >
              <LoopVideo playbackId={slide.playbackId} title={slide.title} />
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-start justify-between gap-6">
        <Link to={`/work/${current.slug}`} className="group min-w-0">
          <h3 className="text-[20px] font-medium tracking-[-0.02em] group-hover:underline md:text-[24px]">
            {current.title}
          </h3>
          <p className="mt-1.5 text-[15px] leading-snug text-muted md:text-[17px]">
            {current.text}
          </p>
        </Link>
        <div className="flex shrink-0 items-center gap-3">
          <span className="text-[14px] tabular-nums text-muted">
            {active + 1} / {slides.length}
          </span>
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            aria-label="Previous film"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-rail text-[18px] hover:bg-button"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            aria-label="Next film"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-rail text-[18px] hover:bg-button"
          >
            →
          </button>
        </div>
      </div>

      {current.quote && (
        // Fixed minimum height so the page below doesn't jump when the quote changes.
        <figure
          key={current.slug}
          className="mx-auto mt-10 flex min-h-[8rem] max-w-3xl animate-[fade-in_400ms_ease-out] flex-col items-center text-center"
          aria-live="polite"
        >
          <blockquote className="text-balance text-[22px] font-medium leading-[1.25] tracking-[-0.03em] md:text-[28px]">
            “{current.quote.text}”
          </blockquote>
          <figcaption className="mt-3 text-[14px] text-muted">
            {current.quote.author}
          </figcaption>
        </figure>
      )}
    </div>
  );
}
