// The angel site uses a heart. Ours has horns.
export function DevilHeart({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      {/* horns */}
      <path d="M3.2 1.2c-.5 2.6.1 4.8 1.9 6.3l2.6-2.2C5.6 4.6 4.1 3.2 3.2 1.2Z" />
      <path d="M20.8 1.2c.5 2.6-.1 4.8-1.9 6.3l-2.6-2.2c2.1-.7 3.6-2.1 4.5-4.1Z" />
      {/* heart */}
      <path d="M12 22.2s-8.6-5.2-8.6-11.1a4.6 4.6 0 0 1 8.6-2.4 4.6 4.6 0 0 1 8.6 2.4c0 5.9-8.6 11.1-8.6 11.1Z" />
    </svg>
  );
}
