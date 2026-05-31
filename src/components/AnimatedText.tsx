import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface AnimatedTextProps {
  text: string;
  className?: string;
}

function AnimatedCharacter({
  char,
  progress,
  start,
  end,
}: {
  char: string;
  progress: any;
  start: number;
  end: number;
}) {
  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  const displayChar = char === " " ? "\u00A0" : char;

  return (
    <span className="relative">
      <span className="opacity-20">{displayChar}</span>

      <motion.span
        style={{ opacity }}
        className="absolute left-0 top-0"
      >
        {displayChar}
      </motion.span>
    </span>
  );
}

export default function AnimatedText({
  text,
  className = "",
}: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.2"],
  });

  const characters = text.split("");

  return (
    <p
      ref={ref}
      className={`flex flex-wrap justify-center ${className}`}
    >
      {characters.map((char, index) => {
        const start = index / characters.length;
        const end = start + 0.04;

        return (
          <AnimatedCharacter
            key={`${char}-${index}`}
            char={char}
            progress={scrollYProgress}
            start={start}
            end={end}
          />
        );
      })}
    </p>
  );
}