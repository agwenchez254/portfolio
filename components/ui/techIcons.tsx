type IconProps = {
  size?: number;
};

export function TypeScriptIcon({ size = 40 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <rect width="48" height="48" rx="8" fill="#3178C6" />
      <text x="24" y="31" textAnchor="middle" fontFamily="ui-monospace, monospace" fontWeight="700" fontSize="18" fill="#ffffff">
        TS
      </text>
    </svg>
  );
}

export function JavaScriptIcon({ size = 40 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <rect width="48" height="48" rx="8" fill="#F7DF1E" />
      <text x="24" y="31" textAnchor="middle" fontFamily="ui-monospace, monospace" fontWeight="700" fontSize="17" fill="#111827">
        JS
      </text>
    </svg>
  );
}

export function ReactIcon({ size = 40 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <g fill="none" stroke="#61DAFB" strokeWidth="2.4">
        <ellipse cx="24" cy="24" rx="16" ry="6.2" />
        <ellipse cx="24" cy="24" rx="16" ry="6.2" transform="rotate(60 24 24)" />
        <ellipse cx="24" cy="24" rx="16" ry="6.2" transform="rotate(120 24 24)" />
      </g>
      <circle cx="24" cy="24" r="3.4" fill="#61DAFB" />
    </svg>
  );
}

export function NextjsIcon({ size = 40 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="22" fill="#ffffff" />
      <text x="24" y="31" textAnchor="middle" fontFamily="ui-monospace, monospace" fontWeight="700" fontSize="20" fill="#0b0f19">
        N
      </text>
    </svg>
  );
}

export function NodejsIcon({ size = 40 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <polygon points="24,3 43,13.5 43,34.5 24,45 5,34.5 5,13.5" fill="#3C873A" />
    </svg>
  );
}

export function TailwindIcon({ size = 40 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path
        d="M24 14c-6.4 0-10.4 3.2-12 9.6 2.4-3.2 5.2-4.4 8.4-3.6 1.83.46 3.14 1.79 4.6 3.26C27.2 25.5 29.9 28 36 28c6.4 0 10.4-3.2 12-9.6-2.4 3.2-5.2 4.4-8.4 3.6-1.83-.46-3.14-1.79-4.6-3.26C32.8 16.5 30.1 14 24 14Z"
        fill="#38BDF8"
      />
      <path
        d="M12 28c-6.4 0-10.4 3.2-12 9.6 2.4-3.2 5.2-4.4 8.4-3.6 1.83.46 3.14 1.79 4.6 3.26C15.2 39.5 17.9 42 24 42c6.4 0 10.4-3.2 12-9.6-2.4 3.2-5.2 4.4-8.4 3.6-1.83-.46-3.14-1.79-4.6-3.26C20.8 30.5 18.1 28 12 28Z"
        fill="#0EA5E9"
      />
    </svg>
  );
}

export function PostgresIcon({ size = 40 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <circle cx="24" cy="24" r="22" fill="#336791" />
      <text x="24" y="30" textAnchor="middle" fontFamily="ui-monospace, monospace" fontWeight="700" fontSize="15" fill="#ffffff">
        Pg
      </text>
    </svg>
  );
}
