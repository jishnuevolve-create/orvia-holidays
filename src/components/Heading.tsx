import * as m from 'motion/react-m';
import { Fragment } from 'react';

type Props = { children: string; as?: 'h1' | 'h2'; id?: string; onDark?: boolean; className?: string };

/** Heading whose words rise into place. A newline in the text starts a new line. */
export function Heading({ children, as: Tag = 'h2', id, onDark = false, className = 'heading-xl' }: Props) {
  const lines = children.split('\n').map((line) => line.split(' '));
  const words = lines.flat();
  const breakBefore = lines.length > 1 ? lines[0]!.length : -1;
  return (
    <Tag id={id} tabIndex={id ? -1 : undefined} className={`outline-none ${onDark ? 'text-white' : 'text-brand'} ${className}`}>
      <span className="sr-only">{words.join(' ')}</span>
      <span aria-hidden>
        {words.map((word, i) => (
          <Fragment key={i}>
            {i === breakBefore && <br />}
            {/* The padding keeps descenders inside the clipped line. */}
            <span className="-mb-[0.18em] inline-block overflow-clip pb-[0.18em] align-top whitespace-pre">
              <m.span
                data-reveal
                className="inline-block"
                initial={{ y: '115%' }}
                whileInView={{ y: 0 }}
                viewport={{ once: true, margin: '0px 0px 80px 0px' }}
                transition={{ duration: 0.95, delay: i * 0.055, ease: [0.22, 0.8, 0.24, 1] }}
              >
                {word}{i < words.length - 1 ? ' ' : ''}
              </m.span>
            </span>
          </Fragment>
        ))}
      </span>
    </Tag>
  );
}
