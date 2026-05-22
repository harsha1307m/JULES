import Link from 'next/link';
import { Package, ShoppingBag, Scissors, BarChart3, Settings } from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-slate-100">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex-shrink-0 hidden md:flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-slate-800">
          <Link href="/admin" className="font-serif text-xl font-bold">LUXE ADMIN</Link>
        </div>
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1 px-3">
            <li>
              <Link href="/admin/products" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-800 text-slate-300 hover:text-white transition-colors">
                <Package className="w-5 h-5" /> Products
              </Link>
            </li>
            <li>
              <Link href="/admin/orders" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-800 text-slate-300 hover:text-white transition-colors">
                <ShoppingBag className="w-5 h-5" /> Orders
              </Link>
            </li>
            <li>
              <Link href="/admin/tailoring" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-800 text-slate-300 hover:text-white transition-colors">
                <Scissors className="w-5 h-5" /> Tailoring
              </Link>
            </li>
            <li>
              <Link href="/admin/inventory" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-800 text-slate-300 hover:text-white transition-colors">
                <Settings className="w-5 h-5" /> Inventory
              </Link>
            </li>
            <li>
              <Link href="/admin/analytics" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-800 text-slate-300 hover:text-white transition-colors">
                <BarChart3 className="w-5 h-5" /> Analytics
              </Link>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="h-16 bg-white border-b flex items-center px-8">
          <h2 className="font-semibold text-lg">Dashboard</h2>
        </div>
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
