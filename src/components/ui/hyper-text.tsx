"use client";

import { useEffect, useRef, useState, type ComponentType, type RefAttributes } from "react";
import {
  AnimatePresence,
  motion,
  type DOMMotionComponents,
  type HTMLMotionProps,
  type MotionProps,
} from "motion/react";

import { cn } from "../../lib/utils";

type CharacterSet = string[] | readonly string[];

const motionElements = {
  div: motion.div,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  p: motion.p,
  span: motion.span,
} as const;

type MotionElementType = Extract<keyof DOMMotionComponents, keyof typeof motionElements>;
type HyperTextMotionComponent = ComponentType<
  Omit<HTMLMotionProps<"div">, "ref"> & RefAttributes<HTMLElement>
>;

interface HyperTextProps extends Omit<MotionProps, "children"> {
  children: string;
  className?: string;
  duration?: number;
  delay?: number;
  as?: MotionElementType;
  startOnView?: boolean;
  animateOnHover?: boolean;
  characterSet?: CharacterSet;
  onTextChange?: (text: string) => void;
  replayKey?: number;
}

const DEFAULT_CHARACTER_SET = Object.freeze("ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")) as readonly string[];
const getRandomInt = (max: number) => Math.floor(Math.random() * max);

export function HyperText({
  children,
  className,
  duration = 800,
  delay = 0,
  as: Component = "div",
  startOnView = false,
  animateOnHover = true,
  characterSet = DEFAULT_CHARACTER_SET,
  onTextChange,
  replayKey = 0,
  ...props
}: HyperTextProps) {
  const MotionComponent = motionElements[Component] as HyperTextMotionComponent;
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  const [displayText, setDisplayText] = useState<string[]>(() => children.split(""));
  const [isAnimating, setIsAnimating] = useState(false);
  const iterationCount = useRef(0);
  const elementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    onTextChange?.(reduced ? children : displayText.join(""));
  }, [displayText, children, onTextChange, reduced]);

  useEffect(() => {
    if (reduced) return;
    if (replayKey === 0) return;
    iterationCount.current = 0;
    setIsAnimating(true);
  }, [replayKey, reduced]);

  const handleAnimationTrigger = () => {
    if (animateOnHover && !isAnimating && !reduced) {
      iterationCount.current = 0;
      setIsAnimating(true);
    }
  };

  useEffect(() => {
    if (reduced || !startOnView) {
      if (!reduced && !startOnView) {
        const startTimeout = setTimeout(() => setIsAnimating(true), delay);
        return () => clearTimeout(startTimeout);
      }
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.at(-1)?.isIntersecting) {
          setTimeout(() => setIsAnimating(true), delay);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "-30% 0px -30% 0px" },
    );

    if (elementRef.current) observer.observe(elementRef.current);
    return () => observer.disconnect();
  }, [delay, startOnView, reduced]);

  useEffect(() => {
    if (!isAnimating || reduced) return;
    let frame: number | null = null;
    const maxIterations = children.length;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      iterationCount.current = progress * maxIterations;
      setDisplayText((current) =>
        current.map((letter, index) =>
          letter === " "
            ? letter
            : index <= iterationCount.current
              ? children[index]
              : characterSet[getRandomInt(characterSet.length)],
        ),
      );
      if (progress < 1) frame = requestAnimationFrame(animate);
      else setIsAnimating(false);
    };

    frame = requestAnimationFrame(animate);
    return () => {
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [children, duration, isAnimating, characterSet, reduced]);

  if (reduced) {
    return <Component className={className}>{children}</Component>;
  }

  return (
    <MotionComponent
      ref={elementRef}
      className={cn(className)}
      onMouseEnter={handleAnimationTrigger}
      {...props}
    >
      <AnimatePresence>
        {displayText.map((letter, index) => (
          <motion.span key={index}>{letter}</motion.span>
        ))}
      </AnimatePresence>
    </MotionComponent>
  );
}
