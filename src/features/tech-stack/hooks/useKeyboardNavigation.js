import { useCallback, useRef } from "react";

const MOVES = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: "down", ArrowUp: "up", Home: "first", End: "last" };

/**
 * Roving focus across a grid of keys: arrows move between keys and select them,
 * Home/End jump to the first/last key. Returns refs to attach and a keydown handler.
 */
export function useKeyboardNavigation({ count, cols, onSelect, ids }) {
  const refs = useRef([]);

  const focusIndex = useCallback(
    (index) => {
      const next = Math.max(0, Math.min(count - 1, index));
      refs.current[next]?.focus();
      onSelect(ids[next]);
    },
    [count, onSelect, ids]
  );

  const handleKeyDown = useCallback(
    (index) => (event) => {
      const move = MOVES[event.key];
      if (move === undefined) return;
      event.preventDefault();
      if (move === "down") focusIndex(index + cols);
      else if (move === "up") focusIndex(index - cols);
      else if (move === "first") focusIndex(0);
      else if (move === "last") focusIndex(count - 1);
      else focusIndex(index + move);
    },
    [cols, count, focusIndex]
  );

  const setRef = useCallback((index) => (node) => {
    refs.current[index] = node;
  }, []);

  return { setRef, handleKeyDown };
}
