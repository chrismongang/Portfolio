import { Link } from "react-router-dom";
import { Globe } from "../components/Globe";
import { LogoSlider } from "../components/LogoSlider";
import { Section } from "../components/Section";
import { WorkSlider } from "../components/WorkSlider";
import { copy, facts, home, whereIWork } from "../copy";
import { projects } from "../data/projects";

const selectedWork = home.selectedWork.map((item) => ({
  ...item,
  project: projects.find((project) => project.caseStudy?.slug === item.slug)!,
}));

function NumberedList({
  items,
}: {
  items: readonly { title: string; text: string }[];
}) {
  return (
    <ol className="mx-auto max-w-xl space-y-10">
      {items.map((item, index) => (
        <li key={item.title} className="grid grid-cols-[2.5rem_1fr] gap-x-4">
          <span className="pt-0.5 text-[14px] tabular-nums text-muted">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="text-[17px] font-medium">{item.title}</h3>
            <p className="mt-1.5 text-[16px] leading-relaxed text-muted">
              {item.text}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function LabelList({
  items,
}: {
  items: readonly { label: string; text: string }[];
}) {
  return (
    <dl className="mx-auto max-w-xl space-y-6">
      {items.map((item) => (
        <div
          key={item.label}
          className="grid grid-cols-1 gap-1 sm:grid-cols-[9rem_1fr] sm:gap-6"
        >
          <dt className="text-[16px] font-medium md:text-[17px]">
            {item.label}
          </dt>
          <dd className="text-[16px] leading-relaxed text-muted md:text-[17px]">
            {item.text}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function Home() {
  return (
    <div className="flex min-w-0 flex-1 flex-col overflow-x-hidden">
      <section className="flex min-h-[calc(100svh-72px)] min-w-0 flex-col items-center justify-center pb-24 pt-10 text-center md:pb-28">
        <div className="flex w-full min-w-0 flex-col items-center px-6 md:px-10">
          <h1 className="w-full max-w-full text-balance text-[32px] font-medium leading-[1.12] tracking-[-0.04em] sm:text-[44px] md:text-[56px]">
            <span className="mb-5 block text-[14px] font-normal tracking-normal text-muted md:text-[15px]">
              {copy.eyebrow}
            </span>
            {copy.headline}
          </h1>
          <p className="mt-8 w-full max-w-full break-words text-pretty text-[15px] leading-relaxed text-muted md:max-w-[36rem] md:text-[18px]">
            {copy.subline}
          </p>
        </div>
        <div className="mt-20 w-full md:mt-24">
          <p className="mb-6 text-[13px] text-muted">{copy.workedWith}</p>
          <LogoSlider />
        </div>
      </section>

      <Section title={home.selectedWorkTitle} wide>
        <WorkSlider
          slides={selectedWork.map((item) => ({
            slug: item.slug,
            title: item.title,
            text: item.text,
            playbackId: item.project.playbackId,
          }))}
        />
        <div className="mx-auto mt-20 max-w-3xl space-y-14">
          {home.quotes.map((quote) => (
            <figure key={quote.author} className="text-center">
              <blockquote className="text-balance text-[22px] font-medium leading-[1.25] tracking-[-0.03em] md:text-[28px]">
                “{quote.text}”
              </blockquote>
              <figcaption className="mt-3 text-[14px] text-muted">
                {quote.author}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-14 text-center">
          <Link to="/work" className="text-[15px] font-medium hover:underline">
            {home.seeAllWork} →
          </Link>
        </div>
      </Section>

      <Section title={home.whatTitle}>
        <div className="mx-auto max-w-xl space-y-5 text-pretty text-[16px] leading-relaxed md:text-[17px]">
          {home.what.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section>
        <figure className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <p className="text-[64px] font-medium leading-none tracking-[-0.05em] md:text-[96px]">
            {home.trust.number}
          </p>
          <blockquote className="mt-6 text-balance text-[22px] font-medium leading-[1.25] tracking-[-0.03em] md:text-[28px]">
            {home.trust.statement}
          </blockquote>
          <figcaption className="mt-3 text-[14px] text-muted">
            {home.trust.source}
          </figcaption>
          <p className="mt-10 max-w-xl text-pretty text-[16px] leading-relaxed text-muted md:text-[17px]">
            {home.trust.text}
          </p>
        </figure>
      </Section>

      <Section title={home.payoffTitle}>
        <p className="mx-auto -mt-4 mb-12 max-w-xl text-pretty text-center text-[16px] leading-relaxed text-muted md:text-[17px]">
          {home.payoffIntro}
        </p>
        <LabelList items={home.payoff} />
      </Section>

      <Section title={home.howTitle}>
        <NumberedList items={home.steps} />
      </Section>

      <Section wide>
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
          <img
            src="/chris-mongang.jpg"
            alt="Chris Mongang with his camera"
            width={1200}
            height={1500}
            loading="lazy"
            className="aspect-[4/5] w-full bg-placeholder object-cover"
          />
          <div>
            <div className="space-y-5 text-pretty text-[16px] leading-relaxed md:text-[17px]">
              {home.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-8 text-[14px] text-muted">{home.location}</p>
            <Link
              to="/about"
              className="mt-8 inline-block rounded-xl bg-button px-5 py-2.5 text-[15px] font-medium text-ink hover:bg-[#e8e8e8]"
            >
              {home.aboutMore}
            </Link>
          </div>
        </div>
      </Section>

      <Section title={whereIWork.title} wide>
        <p className="mx-auto max-w-xl text-pretty text-center text-[16px] leading-relaxed md:text-[17px]">
          {whereIWork.text}
        </p>
        <Globe labels={whereIWork.globe} lang="en" listPlaces />
      </Section>

      <Section title={home.faqTitle}>
        <div className="mx-auto max-w-xl divide-y divide-rail border-y border-rail">
          {home.faq.map((item) => (
            <details key={item.question} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[16px] font-medium md:text-[17px] [&::-webkit-details-marker]:hidden">
                {item.question}
                <span
                  className="text-[20px] font-normal leading-none text-muted transition-transform group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 pr-8 text-[16px] leading-relaxed text-muted">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
        <p className="mx-auto mt-14 max-w-xl text-pretty text-[14px] leading-relaxed text-muted">
          <span className="font-medium text-ink">{facts.label}: </span>
          {facts.text}
        </p>
      </Section>

      <Section>
        <div className="flex flex-col items-center text-center">
          <h2 className="text-balance text-[28px] font-medium leading-[1.15] tracking-[-0.03em] md:text-[40px]">
            {home.closing}
          </h2>
          <Link
            to="/start"
            className="mt-10 rounded-xl bg-gradient-to-r from-[#c9f4e6] to-[#b7e4f6] px-5 py-2.5 text-[15px] font-medium text-ink hover:from-[#bdecd9] hover:to-[#a6dcf0]"
          >
            {copy.startCta}
          </Link>
        </div>
      </Section>
    </div>
  );
}
