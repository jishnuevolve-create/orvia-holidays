import { Reveal } from '../components/Reveal.tsx';
import { reasons } from '../content/site.ts';

export function Why() {
  return (
    <section id="why" className="section-y bg-mist">
      <div className="shell">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="heading-xl">Travel With Confidence</h2>
          <p className="mt-4 text-lg text-muted-strong">Every detail matters when it comes to creating an unforgettable journey.</p>
        </Reveal>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            <li key={title}>
              <Reveal delay={i * 0.08} className="h-full">
                <div className="group h-full rounded-3xl bg-white p-7 shadow-soft transition-[transform,box-shadow] duration-500 ease-tide hover:-translate-y-1.5 hover:shadow-lift">
                  <span className="grid size-14 place-items-center rounded-2xl bg-sky text-brand transition-colors duration-500 group-hover:bg-brand group-hover:text-white">
                    <Icon aria-hidden size={26} strokeWidth={1.6} className="transition-transform duration-500 ease-tide group-hover:scale-110 group-hover:-rotate-6" />
                  </span>
                  <h3 className="mt-6 text-[1.65rem] leading-[1.08]">{title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
