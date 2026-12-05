import { m, stagger } from "motion/react";

/*
 * Scroll reveal: content slides up into place and fades in the first time it enters the
 * viewport. Each component renders the element itself (`as`), not a wrapper, so layout
 * classes such as `order-*`, grid placement or `self-stretch` keep working.
 * Reduced motion is handled once by <MotionConfig reducedMotion="user"> in the app shell:
 * the slide is dropped and only the fade remains.
 */

const EASE = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, amount: 0.2 };

const rise = {
  hidden: ({ distance = 32 } = {}) => ({ opacity: 0, y: distance }),
  show: ({ delay } = {}) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE, ...(delay ? { delay } : null) },
  }),
};

/** One element that slides in when it scrolls into view. `delay` in seconds. */
export function Reveal({ as = "div", delay = 0, distance = 32, children, ...rest }) {
  const Component = m[as];
  return (
    <Component initial="hidden" whileInView="show" viewport={VIEWPORT} variants={rise} custom={{ delay, distance }} {...rest}>
      {children}
    </Component>
  );
}

/** A container whose RevealItem descendants slide in one after another. */
export function RevealGroup({ as = "div", interval = 0.09, delay = 0, children, ...rest }) {
  const Component = m[as];
  const variants = { hidden: {}, show: { transition: { delayChildren: stagger(interval, { startDelay: delay }) } } };
  return (
    <Component initial="hidden" whileInView="show" viewport={VIEWPORT} variants={variants} {...rest}>
      {children}
    </Component>
  );
}

/**
 * One step of a RevealGroup; it only animates inside one. Put it on the element that carries
 * a glass (backdrop-filter) surface rather than on a parent: fading a parent turns the blur off
 * until the fade ends.
 */
export function RevealItem({ as = "div", distance = 32, children, ...rest }) {
  const Component = m[as];
  return (
    <Component variants={rise} custom={{ distance }} {...rest}>
      {children}
    </Component>
  );
}
