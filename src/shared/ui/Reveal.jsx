import { m, stagger, useReducedMotion } from "motion/react";

/*
 * Scroll reveal: content glides up into place and fades in the first time it enters the
 * viewport. Each component renders the element itself (`as`), not a wrapper, so layout
 * classes such as `order-*`, grid placement or `self-stretch` keep working.
 *
 * The slide animates a plain CSS `transform` (not Motion's `y`), so Motion hands it to the
 * browser's compositor: it stays smooth while the main thread is busy scrolling or typing.
 * A soft ease-out over a full second keeps the movement even instead of a jump then a creep.
 * Reduced motion: no slide, only the fade.
 */

const EASE = [0.33, 1, 0.68, 1]; // ease-out cubic
const DURATION = 1;
const VIEWPORT = { once: true, amount: 0.2 };

const rise = {
  hidden: ({ distance = 24 } = {}) => ({ opacity: 0, transform: `translateY(${distance}px)` }),
  show: ({ delay } = {}) => ({
    opacity: 1,
    transform: "none",
    transition: { duration: DURATION, ease: EASE, ...(delay ? { delay } : null) },
  }),
};

/** One element that glides in when it scrolls into view. `delay` in seconds, `distance` in px. */
export function Reveal({ as = "div", delay = 0, distance = 24, children, ...rest }) {
  const Component = m[as];
  const still = useReducedMotion();
  return (
    <Component
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={rise}
      custom={{ delay, distance: still ? 0 : distance }}
      {...rest}
    >
      {children}
    </Component>
  );
}

/** A container whose RevealItem descendants glide in one after another. */
export function RevealGroup({ as = "div", interval = 0.12, delay = 0, children, ...rest }) {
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
export function RevealItem({ as = "div", distance = 24, children, ...rest }) {
  const Component = m[as];
  const still = useReducedMotion();
  return (
    <Component variants={rise} custom={{ distance: still ? 0 : distance }} {...rest}>
      {children}
    </Component>
  );
}
