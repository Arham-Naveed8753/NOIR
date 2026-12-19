function Icon({ d, strokeWidth = 2 }: { d: string; strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="square"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

export const ArrowRight = () => <Icon d="M5 12h13M13 6l6 6-6 6" />;
export const ArrowUpRight = () => <Icon d="M7 17 17 7M9 7h8v8" />;
export const ArrowUp = () => <Icon d="M12 19V6M6 12l6-6 6 6" />;
export const Tick = () => <Icon d="m5 12 5 5 9-10" strokeWidth={3} />;
