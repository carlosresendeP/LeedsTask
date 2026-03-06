import { Search, Bell } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";

export function Topbar() {
  return (
    <header className="flex items-center justify-between px-8 py-4 bg-background border-b border-border sticky top-0 z-10">
      <div className="flex items-center flex-1 max-w-xl">
        <div className="relative w-full text-muted-foreground focus-within:text-primary">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground z-10"
            size={18}
          />
          <Input
            className="w-full bg-muted/50 pl-10 h-[46px] rounded-lg border-border text-accent-foreground font-medium"
            placeholder="Pesquisar leads ou locais..."
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 text-muted-foreground hover:bg-muted/50 rounded-lg transition-colors">
          <Bell size={20} />
        </button>
        <div className="h-8 w-px bg-border mx-1"></div>
        <div className="flex items-center gap-3 pl-2">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-foreground">Carlos</p>
            <p className="text-xs text-muted-foreground">Administrador</p>
          </div>
          <Avatar className="size-13 border border-border">
            <AvatarImage
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDoYfC0EhYQ1D-n56P0VRhhiZ5M4aqu-T4NqqDoc6Ouozp_wg3Lb4K8-OKi31nY9Ti_fP4i7-oyfOYUR9nOtH9b1-Jm5EioA5RE3q2aGG_tiT6TOMMRh-KqJmFB-YtKxqDTda1KOPqflUuInomUmgwOBGtyMwDjbhUVw2FSITExJHeJwTYJkSrC1_bq3KduslhjZQ3hI9XiVMbpVYeWwqTz_u7ZfBpaAKE8aJHyU5_Q-IBRGrOEmiwtmZPCzPrHo7TgOMXt6J2mfDU3"
              alt="Foto de perfil"
            />
            <AvatarFallback>CR</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
