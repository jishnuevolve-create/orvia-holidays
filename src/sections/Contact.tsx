import { Photo } from '../components/Photo.tsx';
import { Reveal } from '../components/Reveal.tsx';
import { EnquiryForm } from './EnquiryForm.tsx';

export function Contact() {
  return (
    <section id="contact" className="section-y bg-linear-to-b from-mist to-sky">
      <div className="shell grid grid-cols-1 items-start gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <div className="lg:sticky lg:top-32">
          <Reveal>
            <h2 id="enquiry-heading" tabIndex={-1} className="heading-xl outline-none">Let&rsquo;s Plan Your Next Adventure</h2>
            <p className="mt-5 max-w-[30rem] text-lg leading-relaxed text-muted-strong">
              Tell us what you&rsquo;re dreaming of. Our travel team will help you take the first step towards an unforgettable journey.
            </p>
          </Reveal>
          <div className="relative mt-9 aspect-[5/4] overflow-hidden rounded-3xl bg-shoal max-lg:hidden">
            <Photo photo="palmBeach" decorative sizes="34rem" />
          </div>
        </div>
        <div className="relative min-w-0 rounded-[2rem] bg-white p-5 shadow-lift sm:p-9 lg:p-11"><EnquiryForm /></div>
      </div>
    </section>
  );
}
