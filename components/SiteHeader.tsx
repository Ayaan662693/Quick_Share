import Link from 'next/link';
import { Zap } from 'lucide-react';
import type { ReactNode } from 'react';

export default function SiteHeader({ children }: { children?: ReactNode }) {
  return (
    <header className="site-nav">
      <Link className="brand" href="/">
        <span className="brand-mark"><Zap size={18} fill="currentColor" aria-hidden="true" /></span>
        QuickShare
      </Link>
      {children && <nav aria-label="Main navigation">{children}</nav>}
    </header>
  );
}
