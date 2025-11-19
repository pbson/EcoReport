import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { FileCode, Image as ImageIcon, Type, ArrowDownUp, Filter, MoreHorizontal, Download } from "lucide-react";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip as RechartsTooltip } from 'recharts';

const resources = [
  { name: "https://www.green-coding.io/", type: "Document", size: "11.2 KB", time: 3, status: 200 },
  { name: "jquery.scrollTo-1.4.3.1-min.js", type: "Script", size: "1.2 KB", time: 188, status: 200 },
  { name: "base.min.css", type: "Stylesheet", size: "1.4 KB", time: 202, status: 200 },
  { name: "portfoliostyle.min.css", type: "Stylesheet", size: "5.4 KB", time: 218, status: 200 },
  { name: "logo-green.png", type: "Image", size: "45.2 KB", time: 340, status: 200 },
  { name: "inter-font.woff2", type: "Font", size: "28.1 KB", time: 150, status: 200 },
  { name: "analytics.js", type: "Script", size: "15.3 KB", time: 280, status: 200 },
  { name: "hero-banner.jpg", type: "Image", size: "128.5 KB", time: 450, status: 200 },
];

const donutData = [
  { name: 'Scripts', value: 400, color: 'hsl(var(--primary))' },
  { name: 'Images', value: 300, color: 'hsl(var(--accent))' },
  { name: 'Fonts', value: 100, color: '#38bdf8' },
  { name: 'Styles', value: 100, color: '#fbbf24' },
  { name: 'Other', value: 50, color: 'hsl(var(--muted))' },
];

export function ResourceIntelligence() {
  return (
    <Card className="glass-panel overflow-hidden border-white/10 shadow-2xl">
      <CardHeader className="border-b border-white/5 bg-black/20 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg font-display tracking-tight flex items-center gap-2">
              <ArrowDownUp className="h-4 w-4 text-primary" />
              Resource Intelligence
            </CardTitle>
            <CardDescription className="font-mono text-xs text-muted-foreground">
              Asset composition and network waterfall analysis
            </CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <button className="h-8 w-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors border border-white/5">
              <Filter className="h-3 w-3 text-muted-foreground" />
            </button>
            <button className="h-8 w-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors border border-white/5">
              <Download className="h-3 w-3 text-muted-foreground" />
            </button>
            <button className="h-8 w-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors border border-white/5">
              <MoreHorizontal className="h-3 w-3 text-muted-foreground" />
            </button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/5">
          
          {/* Left: Network Table */}
          <div className="lg:col-span-8 p-0 bg-black/10">
            <Table>
              <TableHeader className="bg-white/5">
                <TableRow className="hover:bg-transparent border-white/5">
                  <TableHead className="w-[280px] font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Resource</TableHead>
                  <TableHead className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Type</TableHead>
                  <TableHead className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground text-right">Size</TableHead>
                  <TableHead className="w-[150px] font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Waterfall</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {resources.map((res, i) => (
                  <TableRow key={i} className="hover:bg-white/5 border-white/5 transition-colors group cursor-pointer">
                    <TableCell className="font-mono text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                      <div className="flex items-center gap-2 max-w-[250px]">
                        <div className={`w-1.5 h-1.5 rounded-full ${res.status === 200 ? 'bg-emerald-500' : 'bg-red-500'}`} />
                        <span className="truncate" title={res.name}>{res.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="font-mono text-[10px] bg-white/5 border-white/10 text-muted-foreground group-hover:border-primary/30 group-hover:text-primary transition-colors">
                        {res.type}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-mono text-xs text-right">{res.size}</TableCell>
                    <TableCell>
                      {/* Waterfall Visualization */}
                      <div className="w-full h-6 flex items-center relative">
                        <div className="absolute inset-0 bg-white/5 rounded-sm" />
                        <div 
                          className="h-1.5 rounded-full bg-primary/50 absolute"
                          style={{ 
                            left: `${(i * 5)}%`, 
                            width: `${Math.max(10, (res.time / 10))}%` 
                          }}
                        />
                        <span className="absolute right-1 text-[9px] font-mono text-muted-foreground">{res.time}ms</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="p-3 border-t border-white/5 bg-white/[0.02] text-center">
                <span className="text-xs text-muted-foreground hover:text-primary cursor-pointer transition-colors">View all 42 requests</span>
            </div>
          </div>

          {/* Right: Donut Chart */}
          <div className="lg:col-span-4 p-6 flex flex-col">
            <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-6">Asset Composition</h4>
            
            <div className="relative flex-1 min-h-[200px] flex items-center justify-center">
               <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none z-10">
                  <span className="text-3xl font-bold font-display tracking-tighter">0.43</span>
                  <span className="text-[10px] text-muted-foreground uppercase tracking-widest">MB Total</span>
               </div>
               
               {/* Decorative outer ring */}
               <div className="absolute inset-0 rounded-full border border-white/5 scale-90 animate-[spin_60s_linear_infinite]" />
               <div className="absolute inset-0 rounded-full border border-dashed border-white/10 scale-110 animate-[spin_40s_linear_infinite_reverse]" />

              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={donutData}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={90}
                    paddingAngle={4}
                    dataKey="value"
                    stroke="none"
                    cornerRadius={4}
                  >
                    {donutData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={entry.color} 
                        className="stroke-background stroke-2 hover:opacity-80 transition-opacity cursor-pointer"
                      />
                    ))}
                  </Pie>
                  <RechartsTooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      borderColor: 'hsl(var(--border))',
                      borderRadius: '8px',
                      color: 'hsl(var(--foreground))',
                      fontSize: '12px',
                      boxShadow: '0 10px 30px -10px rgba(0,0,0,0.5)'
                    }}
                    itemStyle={{ color: 'hsl(var(--foreground))' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-6 space-y-3">
              {donutData.map((item, i) => (
                 <div key={i} className="flex items-center justify-between text-xs group cursor-pointer">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-muted-foreground group-hover:text-foreground transition-colors">{item.name}</span>
                    </div>
                    <span className="font-mono opacity-50 group-hover:opacity-100 transition-opacity">{Math.round((item.value / 950) * 100)}%</span>
                 </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
