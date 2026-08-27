import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { content } from "@/i18n/content";
import { Reveal, SectionHeading } from "@/components/Reveal";

const Metric = ({ value, suffix, label }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <div ref={ref} className="border-t-2 border-[#171717] pt-6">
      <p className="font-display text-5xl md:text-6xl lg:text-7xl tracking-[-0.02em] text-[#171717]">
        {display.toLocaleString("en-IN")}
        <span className="text-[#C42021]">{suffix}</span>
      </p>
      <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#4A4A4A]">{label}</p>
    </div>
  );
};

const PublicRecord = () => {
  const { pick } = useLanguage();
  return (
    <section id="record" data-testid="record-section" className="bg-[#ECEAE4] py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12 lg:px-24">
        <SectionHeading
          eyebrow={pick(content.record.eyebrow)}
          heading={pick(content.record.heading)}
          sub={pick(content.record.sub)}
        />

        <div data-testid="record-metrics" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {content.record.metrics.map((m, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <Metric value={m.value} suffix={m.suffix} label={pick(m.label)} />
            </Reveal>
          ))}
        </div>

        <div className="mt-20 md:mt-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-7">
            {content.record.milestones.map((ms, i) => (
              <Reveal key={ms.year} delay={i * 0.06} y={26}>
                <div
                  data-testid={`milestone-${ms.year}`}
                  className="grid grid-cols-[auto_1fr] gap-6 md:gap-10 border-t border-[#171717]/15 py-7"
                >
                  <span className="font-display text-2xl md:text-3xl text-[#C42021] w-20 md:w-24">{ms.year}</span>
                  <p className="text-base md:text-lg leading-relaxed text-[#171717]/80 max-w-xl">{pick(ms.text)}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#4A4A4A] mb-6">
                {pick(content.record.alliancesTitle)}
              </h3>
            </Reveal>
            <div className="flex flex-col gap-6">
              {content.record.alliances.map((a, i) => (
                <Reveal key={a.org} delay={0.15 + i * 0.1}>
                  <article
                    data-testid={`alliance-card-${i}`}
                    className="bg-[#F7F5F0] border border-[#171717]/10 p-7 md:p-8 transition-transform duration-500 hover:-translate-y-1"
                  >
                    <p className="font-display text-xl md:text-2xl leading-snug text-[#171717]">{a.org}</p>
                    <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C42021]">
                      {pick(a.focus)}
                    </p>
                    <p className="mt-4 text-sm md:text-base leading-relaxed text-[#4A4A4A]">{pick(a.details)}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PublicRecord;
