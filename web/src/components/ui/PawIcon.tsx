/* Paw print: four toe pads above a main pad. Decorative, so hidden from screen readers. */
export default function PawIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <ellipse cx="5" cy="10.5" rx="2.1" ry="2.6" transform="rotate(-20 5 10.5)" />
      <ellipse cx="9" cy="5.6" rx="2.2" ry="2.8" transform="rotate(-8 9 5.6)" />
      <ellipse cx="15" cy="5.6" rx="2.2" ry="2.8" transform="rotate(8 15 5.6)" />
      <ellipse cx="19" cy="10.5" rx="2.1" ry="2.6" transform="rotate(20 19 10.5)" />
      <path d="M12 11.2c-2.6 0-6 3.6-6 6.6 0 1.9 1.4 2.9 3 2.9 1.2 0 2-.6 3-.6s1.8.6 3 .6c1.6 0 3-1 3-2.9 0-3-3.4-6.6-6-6.6Z" />
    </svg>
  );
}
