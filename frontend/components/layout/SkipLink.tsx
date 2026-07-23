import Link from "next/link";

/**
 * SkipLink — hidden until focused, for keyboard-only users (WCAG 2.4.1).
 * Renders at the very top of the page, before the <header>.
 */
export default function SkipLink() {
  return (
    <a
      href="#main-content"
      className="skip-link"
      aria-label="Skip to main content"
    >
      Skip to main content
    </a>
  );
}
