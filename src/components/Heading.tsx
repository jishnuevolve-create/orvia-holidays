import * as m from 'motion/react-m';

type Props = { children: string; accent?: string; as?: 'h1' | 'h2'; id?: string; onDark?: boolean; className?: string };

/** Heading whose words rise into place. `accent` continues the sentence in the lighter logo blue. */
export function Heading({ children, accent, as: Tag = 'h2', id, onDark = false, className = 'heading-xl' }: Props) {
  const plain = children.split(' ');
  const words = [...plain, ...(accent?.split(' ') ?? [])];
  return (
    <Tag id={id} tabIndex={id ? -1 : undefined} className={`outline-none ${onDark ? 'text-white' : 'text-deep'} ${className}`}>
      <span className="sr-only">{words.join(' ')}</span>
      <span aria-hidden>
        {words.map((word, i) => (
          // The padding keeps descenders inside the clipped line.
          <span key={i} className="-mb-[0.18em] inline-block overflow-clip pb-[0.18em] align-top whitespace-pre">
            <m.span
              data-reveal
              className={`inline-block ${i >= plain.length ? (onDark ? 'text-glow' : 'text-brand') : ''}`}
              initial={{ y: '115%' }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, margin: '0px 0px 80px 0px' }}
              transition={{ duration: 0.95, delay: i * 0.055, ease: [0.22, 0.8, 0.24, 1] }}
            >
              {word}{i < words.length - 1 ? ' ' : ''}
            </m.span>
          </span>
        ))}
      </span>
    </Tag>
  );
}
