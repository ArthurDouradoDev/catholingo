'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/', label: 'Início', icon: 'home_app_logo' },
  { href: '/trilhas', label: 'Trilhas', icon: 'account_balance' },
  { href: '/leitura', label: 'Leitura', icon: 'auto_stories' },
  { href: '/perfil', label: 'Perfil', icon: 'person' },
];

export default function Navbar() {
  const pathname = usePathname();

  // A lição é uma experiência imersiva, sem navegação
  if (pathname.startsWith('/licao/')) return null;

  return (
    <nav className="bg-white border-t border-[var(--border)] pb-6 pt-3 px-6 fixed bottom-0 w-full shadow-[0_-5px_15px_rgba(0,0,0,0.03)] z-30">
      <ul className="flex justify-between items-end max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive =
            item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);

          return (
            <li key={item.href} className="flex-1 flex justify-center">
              <Link
                href={item.href}
                className={`flex flex-col items-center space-y-1 transition-colors group ${
                  isActive
                    ? 'text-[var(--marian-blue)]'
                    : 'text-gray-400 hover:text-[var(--marian-blue)]'
                }`}
              >
                <span
                  className={`material-symbols-outlined ${isActive ? 'text-[28px]' : 'text-[26px] group-hover:scale-110 transition-transform'}`}
                  style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
                >
                  {item.icon}
                </span>
                <span
                  className={`text-[10px] tracking-wide ${isActive ? 'font-semibold' : 'font-medium'}`}
                >
                  {item.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
