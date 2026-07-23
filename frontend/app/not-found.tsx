import Link from "next/link";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-8xl font-black text-slate-200 mb-4" aria-hidden="true">404</div>
        <h1 className="text-2xl font-bold text-slate-900 mb-3">Page not found</h1>
        <p className="text-slate-500 mb-7">
          Sorry, the page you were looking for doesn&rsquo;t exist or has been moved.
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Button href="/" variant="primary">Return home</Button>
          <Button href="/contact" variant="secondary">Contact us</Button>
        </div>
      </div>
    </div>
  );
}
