import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="text-sm font-medium uppercase tracking-widest text-accent">
        404
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground dark:text-foreground-dark md:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-muted dark:text-muted-light">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
        Let&apos;s get you back on track.
      </p>
      <Link href="/" className="mt-8">
        <Button variant="primary" size="lg">
          <ArrowLeft size={18} />
          Back to Home
        </Button>
      </Link>
    </div>
  );
}
