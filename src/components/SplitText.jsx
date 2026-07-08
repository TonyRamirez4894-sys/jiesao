import { Fragment, useMemo, useRef } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP);

function getSegments(text, splitType) {
  if (splitType === 'words') {
    if (!/\s/.test(text)) {
      const phraseSegments = text.match(/[^，。；、,.!?！？;]+[，。；、,.!?！？;]?/g);

      if (phraseSegments?.length) {
        return phraseSegments.map((part, index) => ({
          id: `${part}-${index}`,
          text: part,
          isSpace: false,
        }));
      }
    }

    return text.split(/(\s+)/).map((part, index) => ({
      id: `${part}-${index}`,
      text: part,
      isSpace: /^\s+$/.test(part),
    }));
  }

  return Array.from(text).map((char, index) => ({
    id: `${char}-${index}`,
    text: char,
    isSpace: char === ' ',
  }));
}

export default function SplitText({
  tag = 'p',
  text = '',
  className = '',
  delay = 50,
  duration = 0.9,
  ease = 'power3.out',
  splitType = 'chars',
  from = { opacity: 0, y: 40 },
  to = { opacity: 1, y: 0 },
  textAlign = 'left',
}) {
  const ref = useRef(null);
  const segments = useMemo(() => getSegments(text, splitType), [splitType, text]);
  const Tag = tag;

  useGSAP(
    () => {
      if (!ref.current || !text) return;

      const targets = ref.current.querySelectorAll('.split-text-segment');
      gsap.fromTo(
        targets,
        { ...from },
        {
          ...to,
          duration,
          ease,
          stagger: delay / 1000,
        },
      );
    },
    {
      dependencies: [delay, duration, ease, splitType, text],
      scope: ref,
    },
  );

  return (
    <Tag ref={ref} aria-label={text} className={`split-parent ${className}`.trim()} style={{ textAlign }}>
      {segments.map((segment) => (
        <Fragment key={segment.id}>
          <span
            aria-hidden="true"
            className="split-text-segment"
            style={{ display: segment.isSpace ? 'inline' : 'inline-block' }}
          >
            {segment.text}
          </span>
          {splitType === 'words' && !segment.isSpace ? <wbr /> : null}
        </Fragment>
      ))}
    </Tag>
  );
}
