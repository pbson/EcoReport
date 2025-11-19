import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { FileCode, Image as ImageIcon, Type } from "lucide-react";

const resources = [
  { name: "https://www.green-coding.io/", type: "Document", size: "11.2 KB", time: "3ms", status: 200 },
  { name: "jquery.scrollTo-1.4.3.1-min.js", type: "Script", size: "1.2 KB", time: "188ms", status: 200 },
  { name: "base.min.css", type: "Stylesheet", size: "1.4 KB", time: "202ms", status: 200 },
  { name: "portfoliostyle.min.css", type: "Stylesheet", size: "5.4 KB", time: "218ms", status: 200 },
  { name: "logo-green.png", type: "Image", size: "45.2 KB", time: "340ms", status: 200 },
  { name: "inter-font.woff2", type: "Font", size: "28.1 KB", time: "150ms", status: 200 },
];

export function NetworkTable() {
  return (
    <Card className="glass-panel">
      <CardHeader>
        <CardTitle className="text-lg">Network Resources</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-white/5">
              <TableHead className="w-[400px]">Resource</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Size</TableHead>
              <TableHead>Load Time</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {resources.map((res, i) => (
              <TableRow key={i} className="hover:bg-white/5 border-white/5 transition-colors">
                <TableCell className="font-mono text-xs text-muted-foreground truncate max-w-[300px]" title={res.name}>
                  {res.name}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {res.type === 'Script' && <FileCode className="h-3 w-3 text-yellow-400" />}
                    {res.type === 'Image' && <ImageIcon className="h-3 w-3 text-purple-400" />}
                    {res.type === 'Stylesheet' && <FileCode className="h-3 w-3 text-blue-400" />}
                    {res.type === 'Font' && <Type className="h-3 w-3 text-red-400" />}
                    {res.type === 'Document' && <FileCode className="h-3 w-3 text-white" />}
                    <span className="text-xs">{res.type}</span>
                  </div>
                </TableCell>
                <TableCell className="font-mono text-xs">{res.size}</TableCell>
                <TableCell className="font-mono text-xs text-muted-foreground">{res.time}</TableCell>
                <TableCell className="text-right">
                  <Badge variant="outline" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 text-[10px]">
                    {res.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
