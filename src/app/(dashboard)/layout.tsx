import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Bell,
  BriefcaseBusiness,
  Building2,
  ChevronDown,
  FileText,
  LayoutDashboard,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";

const menu = [
  { href: "/dashboard", label: "Tableau de bord", icon: LayoutDashboard },
  { href: "/dashboard/chercheurs", label: "Chercheurs d'emploi", icon: Users },
  { href: "/dashboard/offres", label: "Offres d'emploi", icon: BriefcaseBusiness },
  { href: "/dashboard/employeurs", label: "Employeurs", icon: Building2 },
  { href: "/dashboard/candidatures", label: "Candidatures", icon: FileText },
  { href: "/dashboard/cartes", label: "Cartes ANPE", icon: ShieldCheck },
];

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-[#F3F5F4]">
      <div className="fixed bottom-0 left-0 top-0 z-40 hidden w-[250px] flex-col bg-[#064D25] text-white lg:flex">
        <Link href="/dashboard" className="flex h-20 items-center gap-3 border-b border-white/10 px-5">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white">
            <Image src="/anpe-favicon.png" alt="" width={40} height={40} className="h-10 w-10 rounded-full object-contain" />
          </div>
          <div>
            <p className="font-extrabold">ANPE</p>
            <p className="text-xs text-green-100">Administration</p>
          </div>
        </Link>
        <nav className="flex-1 px-3 py-5" aria-label="Navigation du tableau de bord">
          {menu.map((item) => {
            const Icon = item.icon;
            const active = item.href === "/dashboard";
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`mb-1 flex h-11 items-center gap-3 rounded-lg px-3 text-sm ${
                  active ? "bg-[#F28C18] font-bold text-white" : "text-green-50 hover:bg-white/10"
                }`}
              >
                <Icon size={19} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="mx-4 mb-4 overflow-hidden rounded-xl border border-white/10 bg-white/5 p-3">
          <div className="mx-auto h-16 w-16 rounded-full bg-white/10" />
          <p className="mt-2 text-center text-xs text-green-100">Monument de la Démocratie</p>
        </div>
      </div>
      <div className="lg:pl-[250px]">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6 lg:px-8">
          <label className="flex h-11 w-full max-w-md items-center gap-3 rounded-lg border border-gray-200 px-4">
            <Search size={18} className="text-gray-400" />
            <span className="sr-only">Rechercher</span>
            <input className="w-full bg-transparent text-sm outline-none" placeholder="Rechercher..." />
          </label>
          <div className="ml-4 flex items-center gap-3">
            <button type="button" aria-label="Notifications" className="relative flex h-10 w-10 items-center justify-center rounded-lg text-[#064D25]">
              <Bell size={20} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#F28C18]" />
            </button>
            <button type="button" className="hidden items-center gap-2 rounded-lg px-2 py-1.5 text-sm sm:flex">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#087333] text-xs font-bold text-white">IS</span>
              <span className="text-left"><strong className="block text-xs text-[#064D25]">Ibrahim Soumana</strong><span className="block text-[10px] text-gray-500">Administrateur</span></span>
              <ChevronDown size={15} />
            </button>
          </div>
        </header>
        <div className="p-4 sm:p-6 lg:p-8">{children}</div>
      </div>
    </main>
  );
}
