import { Heading } from '../components/Heading.tsx';
import { Photo } from '../components/Photo.tsx';
import { Reveal } from '../components/Reveal.tsx';
import { EnquiryForm } from './EnquiryForm.tsx';

export function Contact() {
  return (
    <section id="contact" className="sheet z-10 -mt-9 bg-linear-to-b from-white to-shoal pt-28 pb-32 md:-mt-14 md:pt-32 md:pb-44">
      <div className="shell grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <Reveal><p className="caps text-brand-dark">Contact</p></Reveal>
          <Heading id="enquiry-heading" accent="Your Next Adventure" className="heading-xl mt-4">Let’s Plan</Heading>
          <Reveal delay={0.15}>
            <p className="mt-5 max-w-[28rem] text-lg leading-relaxed text-muted-strong">
              Tell us what you&rsquo;re dreaming of. Our travel team will help you take the first step towards an unforgettable journey.
            </p>
          </Reveal>
          <div className="relative mt-9 aspect-[5/4] overflow-hidden rounded-[2rem] bg-brand max-lg:hidden">
            <Photo photo="jetty" decorative sizes="40rem" />
          </div>
        </div>
        <div className="relative min-w-0 rounded-[2rem] bg-white p-5 shadow-lift sm:p-9 lg:p-11"><EnquiryForm /></div>
      </div>
    </section>
  );
}
