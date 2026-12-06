import { KEYBOARD, techKeys } from "../techStack.data";
import { useKeyboardNavigation } from "../hooks/useKeyboardNavigation";
import { Keycap } from "./Keycap";

const ids = techKeys.map((k) => k.id);
const u = (n) => `calc(${n} * var(--u))`;

/**
 * The tilted backlit keyboard. Sizes are Figma units × --u (set by the parent per breakpoint);
 * the parent also provides the perspective, the horizontal anchor --kleft (default: centred) and
 * the --kx/--ky offset.
 */
export function Keyboard({ selectedId, onSelect }) {
  const { setRef, handleKeyDown } = useKeyboardNavigation({
    count: techKeys.length,
    cols: KEYBOARD.cols,
    onSelect,
    ids,
  });

  return (
    <div
      role="group"
      aria-label="Tech stack keyboard. Use the arrow keys to move between technologies."
      className="absolute top-1/2 [transform-style:preserve-3d]"
      style={{
        left: "var(--kleft, 50%)",
        width: u(KEYBOARD.width),
        height: u(KEYBOARD.height),
        transform:
          "translate(-50%, -50%) translate(var(--kx, 0px), var(--ky, 0px)) rotateX(48deg) rotateZ(-26deg)",
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#05040f]"
        style={{
          borderRadius: u(34),
          transform: `translateZ(${u(-26)})`,
          boxShadow: `0 0 ${u(60)} ${u(4)} rgb(168 85 247 / 0.55)`,
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 border-[1.5px] border-border-subtle bg-[#0d0a24]"
        style={{ borderRadius: u(32) }}
      />
      {techKeys.map((tech, index) => (
        <Keycap
          key={tech.id}
          ref={setRef(index)}
          tech={tech}
          index={index}
          pressed={tech.id === selectedId}
          tabIndex={tech.id === selectedId ? 0 : -1}
          onSelect={onSelect}
          onKeyDown={handleKeyDown(index)}
        />
      ))}
    </div>
  );
}
