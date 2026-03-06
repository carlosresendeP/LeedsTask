import { Download } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const locations = [
  {
    id: 1,
    city: "São Paulo, SP",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBoG-abTGZpJsr1s9FVmMyNa0nLYXLg_abxbBF9IIJiom_Ty4bcGZ3nQqrdx6EfxReVjv1ZpYLHbeGbNIdKgWgZrXRZHV3mkxXCPnQDRTbD2J6uICDVF2JCFsOpAwtyb9QCU3boQlCetWL57W-7tsIGvbj0t2RopnKTU0um1bHkqPc7U79WgydYj7o5CcyfgP4K9IbYyRv3PxGbQKo0eCR6DRe7uOYfuR_iw3Gua7bQ8fcLjJw4ZLNcIyW3vu1zPkvYu63DRG-B7lfZ",
    volume: "2.450",
    leads: "842",
    conversion: "4.8%",
    conversionValue: 80,
    conversionColor: "bg-green-500",
    status: "ATIVO",
    statusClass: "bg-green-100 text-green-700 hover:bg-green-200 border-none",
  },
  {
    id: 2,
    city: "Rio de Janeiro, RJ",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAiwXmmrLw-TtCncoReRPMSWP0nn4-_-YwedxCRTEoZV4sSVzKzf3fHDy-al9a3IK_jAvELrEOy3DJGovqLYrmX0p6JNiyFHS6GBskhYdDIB5EG1mu9R55wQNN0b-vL3qQt59g-EVR6YHIeYNINnyr7exLTYZQ0xdK95J_zo2CQ8pI9E4PXwWTFtG_C-yFbKK045jBbEuHBchXqu1ge34HF1ZEu7BRPleh1tZUW7i-vtadJvNIaN-cvoz5gCbbwXeQa8Hb1hmQTS3DN",
    volume: "1.820",
    leads: "412",
    conversion: "3.1%",
    conversionValue: 50,
    conversionColor: "bg-primary",
    status: "ESCALANDO",
    statusClass:
      "bg-primary/20 text-foreground hover:bg-primary/30 border-none",
  },
  {
    id: 3,
    city: "Belo Horizonte, MG",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCs5FAQKZZgADh3cAzXqNgb91JoiMPKEgHDRHJ82RC6rPUK3r3Ia-kGwnzJ9CRfj_PA-V5yRFMP-EkmkO636-mAkzgz-weoCCZqcl1opvnUsUAjxKaW98ZuPWq0ns9oPuFaQGjNlO7mulTtuvAtGguOVzg0ci1LssTXNMYIj2NCRJQ09Al4ZVHL9VpBzWsBZFRdRttduLY7h_Ra2c0O0GjxZPeWl7_9gP9ScOLpQFvIjQUDMxxEr_4unbvkB6u8w_7euEdCnGvTiK9B",
    volume: "940",
    leads: "158",
    conversion: "1.9%",
    conversionValue: 25,
    conversionColor: "bg-red-500",
    status: "INATIVO",
    statusClass: "bg-muted text-muted-foreground hover:bg-muted/80 border-none",
  },
];

export function TopLocations() {
  return (
    <Card className="bg-muted/30 rounded-xl overflow-hidden flex flex-col h-full border-border">
      <div className="p-6 border-b border-border flex justify-between items-center bg-background">
        <h3 className="text-lg font-bold text-foreground">
          Locais de Melhor Desempenho
        </h3>
        <button className="flex items-center gap-2 text-sm text-muted-foreground font-bold hover:text-foreground transition-colors px-3 py-1.5 bg-muted/50 rounded-lg border border-border">
          <span>Exportar Dados</span>
          <Download size={16} />
        </button>
      </div>
      <div className="flex-1 bg-background overflow-x-auto">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="py-4 text-[11px] uppercase tracking-wider font-bold text-muted-foreground">
                Localização
              </TableHead>
              <TableHead className="py-4 text-[11px] uppercase tracking-wider font-bold text-muted-foreground">
                Volume de Busca
              </TableHead>
              <TableHead className="py-4 text-[11px] uppercase tracking-wider font-bold text-muted-foreground">
                Novos Leads
              </TableHead>
              <TableHead className="py-4 text-[11px] uppercase tracking-wider font-bold text-muted-foreground">
                Taxa de Conv.
              </TableHead>
              <TableHead className="py-4 text-[11px] uppercase tracking-wider font-bold text-muted-foreground">
                Status
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {locations.map((loc) => (
              <TableRow
                key={loc.id}
                className="border-border hover:bg-muted/30"
              >
                <TableCell className="py-4 flex items-center gap-3">
                  <div className="size-7 rounded bg-muted border border-border overflow-hidden">
                    <div
                      className="w-full h-full bg-cover"
                      style={{ backgroundImage: `url("${loc.image}")` }}
                    ></div>
                  </div>
                  <span className="text-sm font-bold text-foreground">
                    {loc.city}
                  </span>
                </TableCell>
                <TableCell className="py-4 text-sm font-medium">
                  {loc.volume}
                </TableCell>
                <TableCell className="py-4 text-sm font-bold text-foreground">
                  {loc.leads}
                </TableCell>
                <TableCell className="py-4">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold">
                      {loc.conversion}
                    </span>
                    <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden border border-border">
                      <div
                        className={`${loc.conversionColor} h-full`}
                        style={{ width: `${loc.conversionValue}%` }}
                      ></div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="py-4">
                  <Badge
                    variant="outline"
                    className={`text-[10px] font-bold shadow-none ${loc.statusClass}`}
                  >
                    {loc.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}
