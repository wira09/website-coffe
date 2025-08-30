import { motion } from "motion/react";
import { HTMLAttributes } from "react";

interface WaveRevealProps extends HTMLAttributes<HTMLDivElement> {
  text: string;
  direction?: "up" | "down";
  duration?: string;
  delay?: number;
  className?: string;
}

export default function WaveReveal({
  text,
  direction = "up",
  duration = "500ms",
  delay = 100,
  className,
  ...props
}: WaveRevealProps) {
  const directionValue = direction === "up" ? -20 : 20;

  return (
    <div className={`inline-flex flex-wrap ${className || ""}`} {...props}>
      {text.split("").map((char, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, y: directionValue }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: parseFloat(duration) / 1000,
            delay: index * (delay / 1000),
          }}
          className="inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </div>
  );
}