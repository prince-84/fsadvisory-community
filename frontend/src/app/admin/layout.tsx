import Link from 'next/link';
import { LayoutDashboard, Building2, MessageSquare, Settings, LogOut } from 'lucide-react';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#F8F6F2] text-[#171717]">
      {/* Sidebar */}
      <aside className="w-64 border-r border-[#171717]/5 flex flex-col">
        <div className="p-8 border-b border-[#171717]/5">
          <div className="text-xl font-bold tracking-tighter">
            <span className="text-[#BFA16A]">FS</span> ADMIN
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <Link href="/admin" className="flex items-center gap-3 px-4 py-3 rounded-sm bg-[#BFA16A]/10 text-[#BFA16A] font-medium transition-all">
            <LayoutDashboard size={20} />
            Dashboard
          </Link>
          <Link href="/admin/properties" className="flex items-center gap-3 px-4 py-3 rounded-sm hover:bg-[#171717]/5 text-[#171717]/70 hover:text-[#171717] transition-all">
            <Building2 size={20} />
            Properties
          </Link>
          <Link href="/admin/leads" className="flex items-center gap-3 px-4 py-3 rounded-sm hover:bg-[#171717]/5 text-[#171717]/70 hover:text-[#171717] transition-all">
            <MessageSquare size={20} />
            Leads
          </Link>
          <Link href="/admin/settings" className="flex items-center gap-3 px-4 py-3 rounded-sm hover:bg-[#171717]/5 text-[#171717]/70 hover:text-[#171717] transition-all">
            <Settings size={20} />
            Settings
          </Link>
        </nav>

        <div className="p-4 border-t border-[#171717]/5">
          <button className="flex items-center gap-3 px-4 py-3 w-full rounded-sm hover:bg-red-500/10 text-red-500 transition-all font-medium">
            <LogOut size={20} />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 overflow-auto">
        {children}
      </main>
    </div>
  );
}
