interface SectionConnectorProps {
  className?: string;
}

export function SectionConnector({ className = "" }: SectionConnectorProps) {
  return (
    <div className={`flex justify-center -my-2 ${className}`}>
      <svg
        width="4"
        height="64"
        viewBox="0 0 4 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-slate-300"
        aria-hidden="true"
      >
        {/* Top dot */}
        <circle cx="2" cy="4" r="2" fill="currentColor" />
        {/* Dashed vertical line */}
        <line
          x1="2"
          y1="10"
          x2="2"
          y2="54"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="3 4"
        />
        {/* Bottom dot */}
        <circle cx="2" cy="60" r="2" fill="currentColor" />
      </svg>
    </div>
  );
}
