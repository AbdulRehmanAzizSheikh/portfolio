import { useId } from "react";

interface CircularTextProps {
  text: string;
  className?: string;
  radius?: number;
}

/** Rotating circular text badge (SVG textPath). */
export default function CircularText({
  text,
  className = "",
  radius = 46,
}: CircularTextProps) {
  const rawId = useId();
  const id = `circle-${rawId.replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <div aria-hidden="true" className={`pointer-events-none ${className}`}>
      <svg viewBox="0 0 120 120" className="h-full w-full animate-spin-slow">
        <defs>
          <path
            id={id}
            d={`M 60,60 m -${radius},0 a ${radius},${radius} 0 1,1 ${radius * 2},0 a ${radius},${radius} 0 1,1 -${radius * 2},0`}
          />
        </defs>
        <text className="fill-current text-[9px] font-mono uppercase tracking-[0.32em]">
          <textPath href={`#${id}`}>{text}</textPath>
        </text>
      </svg>
    </div>
  );
}
