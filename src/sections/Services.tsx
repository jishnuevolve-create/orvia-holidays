import { ArrowRight } from 'lucide-react';
import { Photo } from '../components/Photo.tsx';
import { Reveal } from '../components/Reveal.tsx';
import { services } from '../content/site.ts';
import { useEnquiry } from '../lib/enquiry-context.tsx';

export function Services() {
  const { openEnquiry } = useEnquiry();
  return (
    <section id="services" className="section-y bg-linear-to-b from-sky via-sky/60 to-white">
      <div className="shell">
        <Reveal><h2 className="heading-xl max-w-[36rem]">Travel Solutions Designed Around You</h2></Reveal>
        <ul className="mt-12 grid gap-4 lg:grid-cols-2 lg:gap-5">
          {services.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={(i % 2) * 0.08} className="h-full">
                <article className="group flex h-full gap-5 rounded-3xl bg-white p-3 shadow-soft transition-shadow duration-500 hover:shadow-lift sm:gap-7">
                  <div className="relative min-h-44 w-[34%] shrink-0 overflow-hidden rounded-2xl bg-shoal sm:min-h-52 sm:w-[38%]">
                    <Photo photo={s.photo} sizes="(min-width: 64rem) 24rem, 60vw" className="transition-transform duration-1000 ease-tide group-hover:scale-[1.06]" />
                  </div>
                  <div className="flex flex-col items-start justify-center py-3 pr-3">
                    <h3 className="text-[1.6rem] leading-[1.05] sm:text-3xl">{s.title}</h3>
                    <p className="mt-2.5 text-[0.95rem] leading-relaxed text-muted sm:text-base">{s.text}</p>
                    <button
                      type="button"
                      onClick={() => openEnquiry({ service: s.title })}
                      className="group/link mt-3 -ml-1 inline-flex min-h-11 items-center gap-2 rounded-lg px-1 font-semibold text-brand-dark hover:text-deep"
                    >
                      Enquire Now<span className="sr-only"> about {s.title}</span>
                      <ArrowRight aria-hidden size={18} className="transition-transform duration-300 group-hover/link:translate-x-1" />
                    </button>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
