import Link from "next/link";

const linkClasses = "text-sm font-medium text-slate-100 hover:text-white transition-colors";

export function Navigation() {
  return (
    <nav className="bg-slate-900 text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4 md:px-8">
        <div className="text-lg font-semibold tracking-tight">nextjs-intro</div>
        <div className="flex flex-wrap items-center gap-4">
          <Link className={linkClasses} href="/">
            Home
          </Link>
          <Link className={linkClasses} href="/about">
            About
          </Link>
          <Link className={linkClasses} href="/services">
            Services
          </Link>
          <Link className={linkClasses} href="/contact">
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}
