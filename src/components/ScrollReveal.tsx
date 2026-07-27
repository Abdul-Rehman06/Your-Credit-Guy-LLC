import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  direction?: "up" | "down" | "left" | "right" | "none";
  delay?: number;
  className?: string;
  duration?: number;
  scale?: boolean;
}

export const ScrollReveal = ({
  children,
  direction = "up",
  delay = 0,
  className = "",
  duration = 0.8,
  scale = false,
}: ScrollRevealProps) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
    rootMargin: "-50px 0px",
  });

  const getVariants = () => {
    const hidden: any = { opacity: 0 };
    const visible: any = { opacity: 1, x: 0, y: 0, scale: 1 };

    if (scale) hidden.scale = 0.8;

    switch (direction) {
      case "up":
        hidden.y = 50;
        break;
      case "down":
        hidden.y = -50;
        break;
      case "left":
        hidden.x = 50;
        break;
      case "right":
        hidden.x = -50;
        break;
    }

    return { hidden, visible };
  };

  return (
    <motion.div
      ref={ref}
      variants={getVariants()}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};