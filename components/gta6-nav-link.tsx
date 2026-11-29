"use client";

import Link from "next/link";
import { useEffect } from "react";

import { gta6NavFont } from "@/lib/gta6-font";

export function Gta6NavLink({ href, active }: { href: string; active: boolean }) {
  useEffect(() => {
    document.documentElement.setAttribute("data-gta6-nav", "on");
  }, []);

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`${gta6NavFont.className} gta6-nav-link underline underline-offset-4`}
    >
      GTA 6
    </Link>
  );
}
