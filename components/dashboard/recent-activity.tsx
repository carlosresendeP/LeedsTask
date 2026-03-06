import { Card } from "@/components/ui/card";
import {
  UserPlus,
  CheckCircle,
  MapPin,
  Mail,
  AlertTriangle,
} from "lucide-react";

const activities = [
  {
    id: 1,
    icon: UserPlus,
    color: "blue",
    title: "Novo lead encontrado em São Paulo, SP",
    description: '"Café Central Ltda" adicionado à lista',
    time: "2 min atrás",
  },
  {
    id: 2,
    icon: CheckCircle,
    color: "green",
    title: 'Campanha "Tech Outreach" enviada',
    description: "Entregue com sucesso para 450 contatos",
    time: "1 hora atrás",
  },
  {
    id: 3,
    icon: MapPin,
    color: "primary",
    title: "Escaneamento de Mapa Concluído",
    description: "Detectados 82 novos negócios em Curitiba",
    time: "3 horas atrás",
  },
  {
    id: 4,
    icon: Mail,
    color: "purple",
    title: "Resposta Recebida",
    description: '"Apex Design" solicitou uma demonstração',
    time: "5 horas atrás",
  },
  {
    id: 5,
    icon: AlertTriangle,
    color: "red",
    title: "Ação Requerida",
    description: "Saldo de créditos de e-mail está baixo",
    time: "Ontem",
  },
];

export function RecentActivity() {
  return (
    <Card className="bg-muted/30 p-6 rounded-xl border-border flex flex-col h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-foreground">Atividade Recente</h3>
        <button className="text-xs text-foreground font-bold hover:text-primary-foreground bg-primary/20 hover:bg-primary px-2 py-1 rounded transition-colors">
          Ver Tudo
        </button>
      </div>
      <div className="space-y-6 flex-1">
        {activities.map((activity) => {
          const Icon = activity.icon;

          let colorClasses = "";
          switch (activity.color) {
            case "blue":
              colorClasses =
                "bg-blue-100 text-blue-600 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800";
              break;
            case "green":
              colorClasses =
                "bg-green-100 text-green-600 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800";
              break;
            case "purple":
              colorClasses =
                "bg-purple-100 text-purple-600 border-purple-200 dark:bg-purple-900/30 dark:text-purple-400 dark:border-purple-800";
              break;
            case "red":
              colorClasses =
                "bg-red-100 text-red-600 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800";
              break;
            case "primary":
              colorClasses =
                "bg-primary/20 text-foreground border-primary/40 dark:bg-primary/10 dark:text-primary dark:border-primary/20";
              break;
            default:
              colorClasses = "bg-muted text-foreground border-border";
          }

          return (
            <div key={activity.id} className="flex gap-4">
              <div
                className={`size-10 rounded-lg flex items-center justify-center flex-shrink-0 border ${colorClasses}`}
              >
                <Icon size={20} />
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-bold text-foreground truncate">
                  {activity.title}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {activity.description}
                </p>
                <p className="text-[10px] text-muted-foreground mt-1 uppercase font-bold tracking-wider">
                  {activity.time}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
