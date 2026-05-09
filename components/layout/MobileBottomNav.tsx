"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Home, BarChart2, Users, Wrench, BookOpen } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const NAV_ITEMS = [
  { href: "/", labelKey: "mobile.home", Icon: Home },
  { href: "/screener", labelKey: "mobile.screener", Icon: BarChart2 },
  { href: "/brokeri", labelKey: "mobile.brokeri", Icon: Users },
  { href: "/tools", labelKey: "mobile.tools", Icon: Wrench },
  { href: "/ghiduri", labelKey: "mobile.ghiduri", Icon: BookOpen },
];

export function MobileBottomNav() {
  const pathname = usePathname();
  const { t } = useI18n();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-[950] bg-bg/95 backdrop-blur-lg border-t border-border/50 py-1.5">
      <div className="flex justify-around items-center max-w-[480px] mx-auto">
        {NAV_ITEMS.map(({ href, labelKey, Icon }) => {
          const active = pathname === href || (href !== "/" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center gap-0.5 px-3 py-1.5 no-underline transition-colors ${
                active ? "text-accent" : "text-text-muted"
              }`}
            >
              <Icon size={20} strokeWidth={active ? 2.5 : 1.8} />
              <span className={`text-[10px] leading-none ${active ? "font-bold" : "font-medium"}`}>
                {t(labelKey)}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
