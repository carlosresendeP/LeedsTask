import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { StatCard } from "@/components/dashboard/stat-card";
import { GrowthChart } from "@/components/dashboard/growth-chart";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { TopLocations } from "@/components/dashboard/top-locations";

export default function Dashboard() {
  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground font-sans transition-colors duration-300">
      <Sidebar />
      <main className="flex-1 flex flex-col overflow-y-auto no-scrollbar bg-background">
        <Topbar />

        <div className="p-8 space-y-8">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground">
              Dashboard Principal
            </h2>
            <p className="text-muted-foreground mt-1 font-medium">
              Bem-vindo de volta, Carlos. Suas métricas de prospecção estão em
              alta hoje.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard
              title="TOTAL DE LEADS"
              value="12.482"
              trend="+12.5%"
              trendType="up"
            >
              <div className="h-16 w-full relative">
                <svg
                  className="w-full h-full overflow-visible"
                  viewBox="0 0 100 30"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0 25 Q 10 20, 20 22 T 40 10 T 60 15 T 80 5 T 100 8"
                    fill="none"
                    stroke="#FFD700"
                    strokeWidth="2.5"
                    vectorEffect="non-scaling-stroke"
                  ></path>
                  <path
                    d="M0 25 Q 10 20, 20 22 T 40 10 T 60 15 T 80 5 T 100 8 V 30 H 0 Z"
                    fill="url(#gradient-yellow-card1)"
                    opacity="0.2"
                  ></path>
                  <defs>
                    <linearGradient
                      id="gradient-yellow-card1"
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
                </svg>
              </div>
            </StatCard>

            <StatCard
              title="TAXA DE CONVERSÃO"
              value="3.2%"
              trend="-0.4%"
              trendType="down"
            >
              <div className="flex items-end gap-2 h-10 w-full mt-2">
                <div className="bg-border w-full h-[30%] rounded-sm"></div>
                <div className="bg-primary/30 w-full h-[60%] rounded-sm"></div>
                <div className="bg-primary/60 w-full h-[80%] rounded-sm"></div>
                <div className="bg-primary w-full h-[45%] rounded-sm"></div>
                <div className="bg-primary/80 w-full h-[90%] rounded-sm"></div>
              </div>
            </StatCard>

            <StatCard
              title="ROI"
              value="420%"
              trend="+18%"
              trendType="up"
              subtitle="Meta atingida: 80% do objetivo mensal"
            >
              <div className="w-full bg-border h-2 rounded-full overflow-hidden mt-2 mb-1">
                <div className="bg-primary h-full w-4/5"></div>
              </div>
            </StatCard>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <GrowthChart />
            <RecentActivity />
          </div>

          <TopLocations />
        </div>
        <div className="h-12"></div>
      </main>
    </div>
  );
}
