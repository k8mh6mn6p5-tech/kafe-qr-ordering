"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  { href: "/order", icon: "local_cafe", label: "Menu", match: "/order" },
  { href: "/cart", icon: "receipt_long", label: "My Order", match: "/cart" },
  { href: "/track", icon: "room_service", label: "Service", match: "/track" },
  { href: "/admin", icon: "payments", label: "Bill", match: "/admin" },
];

export default function BottomNav() {
  const path = usePathname();
  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 pb-safe bg-[#fcf9f4]/90 backdrop-blur-xl shadow-[0_-4px_20px_rgba(61,35,20,0.06)]">
      <div className="max-w-[480px] mx-auto flex justify-around items-center h-16 px-2">
        {ITEMS.map((it) => {
          const active = path.startsWith(it.match);
          return (
            <Link
              key={it.href}
              href={it.href}
              className={`flex flex-col items-center justify-center min-w-[56px] h-12 gap-0.5 text-xs font-semibold ${
                active ? "text-[#3d2314]" : "text-[#706e6b]"
              }`}
            >
              <span className="material-symbols-outlined text-[22px]">{it.icon}</span>
              <span className="text-[11px]">{it.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
