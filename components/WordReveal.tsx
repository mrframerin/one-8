const DURATION = 750;
const EASING = "cubic-bezier(0.4, 0, 0.2, 1)";

export function Word({
  children,
  revealed,
  delay = 0,
}: {
  children: string;
  revealed: boolean;
  delay?: number;
}) {
  return (
    <span style={{ overflow: "clip", display: "inline-block", position: "relative" }}>
      <span
        style={{
          position: "relative",
          display: "inline-block",
          opacity: revealed ? 1 : 0,
          transform: revealed ? "translate3d(0, 0em, 0)" : "translate3d(0, 1em, 0)",
          transition: `transform ${DURATION}ms ${EASING} ${delay}ms, opacity ${DURATION}ms ${EASING} ${delay}ms`,
          willChange: "transform, opacity",
        }}
      >
        {children}
      </span>
    </span>
  );
}

/** Split a string into Word components with sequential stagger delays. */
export function SplitWords({
  text,
  revealed,
  startDelay = 0,
  stagger = 55,
  className,
}: {
  text: string;
  revealed: boolean;
  startDelay?: number;
  stagger?: number;
  className?: string;
}) {
  const words = text.split(" ");
  return (
    <span className={`flex flex-wrap gap-x-[0.25em] ${className ?? ""}`}>
      {words.map((w, i) => (
        <Word key={i} revealed={revealed} delay={startDelay + i * stagger}>
          {w}
        </Word>
      ))}
    </span>
  );
}
