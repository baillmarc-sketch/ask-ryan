import { DevilHeart } from "./DevilHeart";
import type { PersonaKey } from "@/lib/personas";

// Ryan gets the horned heart. Randi gets a plain one: she means well.
export function PersonaMark({
  persona,
  className,
}: {
  persona: PersonaKey;
  className?: string;
}) {
  if (persona === "ryan") return <DevilHeart className={className} />;
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d="M12 21.5s-9-5.4-9-11.6a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.200-9 11.600-9 11.600Z" />
    </svg>
  );
}
