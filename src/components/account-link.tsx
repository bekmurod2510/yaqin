"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

/** Reads the first name from the "yaqin_user" cookie set at login. Display only. */
function readName(): string | null {
  const match = document.cookie.match(/(?:^|; )yaqin_user=([^;]*)/);
  return match ? decodeURIComponent(match[1]) : null;
}

const subscribe = () => () => {};

/** Header button: "log in or register" for guests, the user's name (link to /my) when logged in. */
export function AccountLink({ hero }: { hero: boolean }) {
  const name = useSyncExternalStore(subscribe, readName, () => null);
  const className = `rounded-full border px-5 py-3 text-[17px] font-bold hover:bg-white/10 sm:px-7 ${
    hero ? "border-white" : "border-line"
  }`;

  if (name) {
    return (
      <Link href="/my" className={className}>
        {name}
      </Link>
    );
  }

  return (
    <Link href="/login" className={className}>
      <span className="sm:hidden">Kirish</span>
      <span className="hidden sm:inline">Kirish yoki ro‘yxatdan o‘tish</span>
    </Link>
  );
}
