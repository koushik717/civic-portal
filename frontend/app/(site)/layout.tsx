// Passthrough layout for the (site) route group.
// All site pages share the root layout (Header, Footer, SkipLink).
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
