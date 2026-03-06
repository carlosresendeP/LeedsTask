import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function GrowthChart() {
  return (
    <div className="bg-muted/30 p-6 rounded-xl border border-border shadow-sm flex flex-col md:col-span-2 xl:col-span-2 h-full">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-lg font-bold text-foreground">
            Análise de Crescimento de Leads
          </h3>
          <p className="text-sm text-muted-foreground">
            Tendência de aquisição de prospectos ao longo do tempo
          </p>
        </div>
        <Select defaultValue="30">
          <SelectTrigger className="w-[140px] bg-background">
            <SelectValue placeholder="Últimos 30 Dias" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="30">Últimos 30 Dias</SelectItem>
            <SelectItem value="90">Últimos 90 Dias</SelectItem>
            <SelectItem value="365">Ano Atual</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* SVG Chart Graphic representation */}
      <div className="flex-1 min-h-[300px] w-full relative">
        <div className="absolute inset-0 flex items-end justify-between px-2">
          <div className="w-full h-full">
            <svg
              className="w-full h-full overflow-visible"
              viewBox="0 0 500 200"
              preserveAspectRatio="none"
            >
              <path
                d="M0 150 C 50 140, 100 160, 150 100 C 200 40, 250 80, 300 60 C 350 40, 400 20, 500 30"
                fill="none"
                stroke="#FFD700"
                strokeLinecap="round"
                strokeWidth="3"
              ></path>
              <path
                d="M0 150 C 50 140, 100 160, 150 100 C 200 40, 250 80, 300 60 C 350 40, 400 20, 500 30 V 200 H 0 Z"
                fill="url(#gradient-yellow-main)"
                opacity="0.15"
              ></path>
              <defs>
                <linearGradient
                  id="gradient-yellow-main"
                  x1="0"
                  x2="0"
                  y1="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#FFD700"></stop>
                  <stop
                    offset="100%"
                    stopColor="#FFD700"
                    stopOpacity="0"
                  ></stop>
                </linearGradient>
              </defs>
              <line
                className="text-border"
                stroke="currentColor"
                strokeDasharray="4"
                x1="0"
                x2="500"
                y1="50"
                y2="50"
              ></line>
              <line
                className="text-border"
                stroke="currentColor"
                strokeDasharray="4"
                x1="0"
                x2="500"
                y1="100"
                y2="100"
              ></line>
              <line
                className="text-border"
                stroke="currentColor"
                strokeDasharray="4"
                x1="0"
                x2="500"
                y1="150"
                y2="150"
              ></line>
            </svg>
          </div>
        </div>
        <div className="absolute -bottom-6 w-full flex justify-between text-[11px] text-muted-foreground font-bold px-2">
          <span>01 Mai</span>
          <span>08 Mai</span>
          <span>15 Mai</span>
          <span>22 Mai</span>
          <span>30 Mai</span>
        </div>
      </div>
    </div>
  );
}
