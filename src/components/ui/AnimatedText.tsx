import { useMemo, useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';

interface CharRevealProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function CharReveal({ char, progress, range }: CharRevealProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <span className="relative inline-block">
      <span className="opacity-20 select-none">{char}</span>
      <motion.span style={{ opacity }} className="absolute inset-0">
        {char}
      </motion.span>
    </span>
  );
}

function ScrollAnimatedParagraph({
  text,
  className,
}: {
  text: string;
  className: string;
}) {
  const ref = useRef<HTMLParagraphElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  });

  const wordsWithRanges = useMemo(() => {
    const words = text.split(' ');
    const totalChars = words.reduce((acc, w) => acc + Array.from(w).length, 0) || 1;
    let cursor = 0;

    return words.map((word) => {
      const chars = Array.from(word).map((ch) => {
        const start = cursor / totalChars;
        cursor += 1;
        const end = Math.min(1, start + 1 / totalChars);
        return { ch, range: [start, end] as [number, number] };
      });
      return chars;
    });
  }, [text]);

  return (
    <p ref={ref} aria-label={text} className={className}>
      <span aria-hidden="true">
        {wordsWithRanges.map((chars, wIdx) => (
          <span key={wIdx} className="inline-block whitespace-nowrap">
            {chars.map((item, cIdx) => (
              <CharReveal
                key={cIdx}
                char={item.ch}
                progress={scrollYProgress}
                range={item.range}
              />
            ))}
            {wIdx < wordsWithRanges.length - 1 ? (
              <span className="inline-block">&nbsp;</span>
            ) : null}
          </span>
        ))}
      </span>
    </p>
  );
}

export interface AnimatedTextProps {
  text: string;
  className?: string;
}

export function AnimatedText({ text, className = '' }: AnimatedTextProps) {
  const reducedMotion = useReducedMotionPref();

  if (reducedMotion) {
    return <p className={className}>{text}</p>;
  }

  return <ScrollAnimatedParagraph text={text} className={className} />;
}
