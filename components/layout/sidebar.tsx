import Link from "next/link";
import {
  Compass,
  LayoutDashboard,
  MapPinned,
  Send,
  BarChart2,
  Settings,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function Sidebar() {
  return (
    <aside className="w-64 flex-shrink-0 flex flex-col border-r border-border bg-muted/30">
      <div className="p-6 flex items-center gap-3">
        <div className="size-8 bg-primary rounded-lg flex items-center justify-center shadow-sm">
          <Compass className="text-primary-foreground stroke-[2.5]" size={20} />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-foreground">
            LeadScout AI
          </h1>
          <p className="text-xs text-muted-foreground">Plano Pro</p>
        </div>
      </div>
      <nav className="flex-1 px-4 space-y-1 mt-4">
        <Link
          href="#"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary text-primary-foreground shadow-sm group"
        >
          <LayoutDashboard size={20} className="stroke-[2.5]" />
          <span className="text-sm font-semibold">Dashboard</span>
        </Link>
        <Link
          href="#"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-background hover:text-foreground border border-transparent hover:border-border transition-all"
        >
          <MapPinned size={20} />
          <span className="text-sm font-medium">Busca no Mapa</span>
        </Link>
        <Link
          href="#"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-background hover:text-foreground border border-transparent hover:border-border transition-all"
        >
          <Send size={20} />
          <span className="text-sm font-medium">Campanhas</span>
        </Link>
        <Link
          href="#"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-background hover:text-foreground border border-transparent hover:border-border transition-all"
        >
          <BarChart2 size={20} />
          <span className="text-sm font-medium">Relatórios</span>
        </Link>
        <Link
          href="#"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-background hover:text-foreground border border-transparent hover:border-border transition-all"
        >
          <Settings size={20} />
          <span className="text-sm font-medium">Configurações</span>
        </Link>
      </nav>
      <div className="p-4 border-t border-border">
        <Button className="w-full font-bold shadow-sm hover:bg-muted-foreground hover:text-primary" size="lg">
          <Plus size={16} strokeWidth={3} />
          Novo Prospecto
        </Button>
      </div>
    </aside>
  );
}
