import { useRef } from "react";

// The original cards used a pointer-driven 3D tilt. Keep the same interaction
// on semantic HTML surfaces, without creating a WebGL canvas for every card.
export default function TiltSurface({ as: Component = "div", className = "", children, ...props }) {
  const surface = useRef(null);

  function reset() {
    surface.current?.style.removeProperty("transform");
  }

  function tilt(event) {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    surface.current.style.transform = `perspective(1000px) rotateX(${-y * 12}deg) rotateY(${x * 12}deg) translateY(-3px)`;
  }

  return (
    <Component {...props} ref={surface} className={`tilt-surface ${className}`}
      onPointerMove={tilt} onPointerLeave={reset} onPointerCancel={reset} onBlur={reset}>
      {children}
    </Component>
  );
}
