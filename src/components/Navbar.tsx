import Link from 'next/link';
import { ShoppingCart, User, Menu, Search } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button className="md:hidden p-2">
            <Menu className="h-6 w-6" />
          </button>
          <Link href="/" className="font-serif text-2xl font-bold tracking-tight">
            LUXE
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/shop" className="hover:text-slate-600">Shop All</Link>
          <Link href="/sarees" className="hover:text-slate-600">Sarees</Link>
          <Link href="/dresses" className="hover:text-slate-600">Dresses</Link>
          <Link href="/pre-stitched" className="hover:text-slate-600">Pre-stitched</Link>
          <Link href="/custom-stitching" className="hover:text-slate-600 text-amber-600">Custom Tailoring</Link>
        </nav>

        <div className="flex items-center gap-4">
          <button className="p-2 hidden md:block hover:bg-slate-100 rounded-full">
            <Search className="h-5 w-5" />
          </button>
          <Link href="/account" className="p-2 hover:bg-slate-100 rounded-full">
            <User className="h-5 w-5" />
          </Link>
          <Link href="/cart" className="p-2 hover:bg-slate-100 rounded-full relative">
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute top-0 right-0 h-4 w-4 bg-slate-900 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              0
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
