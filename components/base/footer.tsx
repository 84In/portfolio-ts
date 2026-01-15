import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-32 border-t pt-10 pb-6 text-sm text-muted-foreground">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row gap-4 justify-between">
        <span>© {new Date().getFullYear()} Tin. All rights reserved.</span>

        <div className="flex gap-6">
          <Link href="https://github.com" target="_blank">
            GitHub
          </Link>
          <Link href="https://linkedin.com" target="_blank">
            LinkedIn
          </Link>
          <Link href="mailto:you@email.com">Email</Link>
        </div>
      </div>
    </footer>
  );
}
