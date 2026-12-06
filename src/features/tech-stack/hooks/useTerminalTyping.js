import { useEffect, useState } from "react";

const KEY_MS = 42; // the command, typed by hand
const ENTER_MS = 180; // pause on Enter before the output prints
const STREAM_MS = 9; // the output streams in, faster than typing

/**
 * Terminal timing for one run: the command types after the prompt, Enter, then the output
 * streams in. Mount it fresh for every run (key the component by the command): it starts at
 * zero when `running` turns true and stops once everything is printed. `instant` shows the
 * finished run straight away (reduced motion).
 */
export function useTerminalTyping(command, output, { running, instant }) {
  const [elapsed, setElapsed] = useState(instant ? Infinity : 0);
  const outputAt = command.length * KEY_MS + ENTER_MS;
  const total = outputAt + output.length * STREAM_MS;

  useEffect(() => {
    if (!running || instant) return undefined;
    let frame = 0;
    let start = 0;
    const tick = (now) => {
      if (!start) start = now;
      const t = now - start;
      setElapsed(t);
      if (t < total) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running, instant, total]);

  const t = instant ? Infinity : elapsed;
  const printed = t >= outputAt;
  return {
    command: command.slice(0, Math.floor(t / KEY_MS)),
    printed,
    output: printed ? output.slice(0, Math.floor((t - outputAt) / STREAM_MS)) : "",
    done: t >= total,
  };
}
