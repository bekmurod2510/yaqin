import Link from "next/link";
import { NAV_LINKS } from "@/lib/constants";
import { AccountLink } from "./account-link";
import { DotsIcon } from "./icons";
import { SearchBar } from "./search-bar";

function Logo({ className }: { className: string }) {
  return (
    <Link
      href="/"
      className={`text-[44px] font-black leading-none tracking-tight ${className}`}
    >
      yaqin
    </Link>
  );
}

function Nav() {
  return (
    <nav className="hidden items-center gap-8 text-[17px] italic md:flex">
      {NAV_LINKS.map((link) => (
        <Link key={link.href} href={link.href} className="hover:underline">
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

function Actions({ hero }: { hero: boolean }) {
  return (
    <div className="flex items-center gap-3 lg:gap-7">
      <Link
        href="/listings/new"
        className="hidden rounded-full bg-action px-7 py-3 text-[17px] font-bold text-white hover:brightness-95 sm:block"
      >
        E’lon joylash
      </Link>
      <AccountLink hero={hero} />

      <details className="relative">
        <summary
          aria-label="Menyu"
          className={`grid size-[50px] cursor-pointer list-none place-items-center rounded-full ${
            hero ? "bg-white text-page" : "border border-line text-white"
          }`}
        >
          <DotsIcon />
        </summary>
        <div className="absolute right-0 z-20 mt-3 w-64 rounded-2xl border border-line bg-card p-2 text-left shadow-xl">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block rounded-xl px-4 py-3 hover:bg-white/5"
            >
              {link.label}
            </Link>
          ))}
          <Link href="/my" className="block rounded-xl px-4 py-3 hover:bg-white/5">
            Mening sahifam
          </Link>
          <Link
            href="/listings/new"
            className="block rounded-xl px-4 py-3 font-bold text-action hover:bg-white/5"
          >
            E’lon joylash
          </Link>
        </div>
      </details>
    </div>
  );
}

/**
 * "hero": transparent, sits on top of the landing photo, white logo.
 * "page": dark bar with the search box, for every other page. q and district prefill the search box.
 */
export function SiteHeader({
  variant = "page",
  q,
  district,
}: {
  variant?: "hero" | "page";
  q?: string;
  district?: string;
}) {
  if (variant === "hero") {
    return (
      <header className="px-5 pt-8 lg:px-20">
        <div className="flex items-start justify-between gap-4">
          <Logo className="text-white lg:text-[58px]" />
          <div className="flex flex-col items-end gap-4">
            <Nav />
            <Actions hero />
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="px-5 pt-6 lg:px-[70px]">
      <div className="flex justify-end">
        <Nav />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-7 gap-y-4">
        <Logo className="text-coral lg:text-[52px]" />
        <div className="order-2 ml-auto lg:order-3 lg:ml-0">
          <Actions hero={false} />
        </div>
        <SearchBar
          compact
          q={q}
          district={district}
          className="order-3 w-full lg:order-2 lg:w-auto lg:flex-1"
        />
      </div>
    </header>
  );
}
