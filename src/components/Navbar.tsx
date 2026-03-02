'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/', label: 'Home', icon: 'home_app_logo', settings: "'FILL' 1, 'wght' 500" },
  { href: '/bible', label: 'Bible', icon: 'auto_stories', settings: "'FILL' 0" },
  { href: '/trails', label: 'Learn', icon: 'account_balance', settings: "'FILL' 0" },
  { href: '/profile', label: 'Profile', icon: 'person', settings: "'FILL' 0" },
];

export default function Navbar() {
  const pathname = usePathname();

  // Don't show navbar on lesson pages
  if (pathname.startsWith('/lesson/')) return null;

  return (
    <nav className="bg-white border-t border-[var(--accent-soft-gold)] pb-6 pt-3 px-6 fixed bottom-0 w-full shadow-[0_-5px_15px_rgba(0,0,0,0.02)] z-30">
      <ul className="flex justify-between items-end max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive =
            item.href === '/'
              ? pathname === '/'
              : pathname.startsWith(item.href);
          
          return (
            <li key={item.href} className="flex-1 flex justify-center">
              <Link
                href={item.href}
                className={`flex flex-col items-center space-y-1 transition-colors group ${
                  isActive 
                    ? 'text-[var(--primary-gold-dark)]' 
                    : 'text-gray-400 hover:text-[var(--primary-gold-dark)]'
                }`}
              >
                <span 
                  className={`material-symbols-outlined text-[26px] ${!isActive ? 'group-hover:scale-110 transition-transform' : 'text-[28px]'}`}
                  style={isActive ? { fontVariationSettings: item.settings } : {}}
                >
                  {item.icon}
                </span>
                <span className={`text-[10px] tracking-wide ${isActive ? 'font-semibold' : 'font-medium'}`}>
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
