import AppLayout from '@/components/layout/app-layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Store, ShieldAlert, Zap, VenetianMask } from 'lucide-react';

const marketItems = [
  { id: 1, name: "ICEBreaker v2.1", description: "Bypass moderate intrusion countermeasures.", price: "5000 V$", icon: ShieldAlert, stock: 5, imageHint: "cybersecurity tool" },
  { id: 2, name: "ZeroDay Exploit (Phoenix OS)", description: "Untraceable exploit for Phoenix OS.", price: "25000 V$", icon: Zap, stock: 1, imageHint: "computer exploit" },
  { id: 3, name: "Anonymous Proxy Chain", description: "Route your connection through multiple untraceable nodes.", price: "2500 V$", icon: VenetianMask, stock: 12, imageHint: "anonymous mask" },
];

export default function BlackMarketPage() {
  return (
    <AppLayout>
      <div className="h-full">
        <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
                <CardTitle className="font-headline text-2xl text-primary flex items-center">
                    <Store className="mr-2 h-7 w-7" />
                    Black Market
                </CardTitle>
                <p className="text-lg font-semibold text-accent">Balance: 12,300 V$</p>
            </div>
          <CardDescription>Trade tools, viruses, zero-days, and exploits.</CardDescription>
        </CardHeader>
        <CardContent className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {marketItems.map(item => (
            <Card key={item.id} className="flex flex-col overflow-hidden hover:shadow-accent/20 hover:shadow-lg transition-shadow">
              <CardHeader className="p-4">
                <div className="flex items-start gap-3">
                    <item.icon className="h-8 w-8 text-accent flex-shrink-0 mt-1" />
                    <div>
                        <CardTitle className="text-lg font-semibold">{item.name}</CardTitle>
                        <CardDescription className="text-xs">{item.description}</CardDescription>
                    </div>
                </div>
              </CardHeader>
              <CardContent className="p-4 flex-1 flex flex-col items-center">
                <Image 
                  src={`https://placehold.co/300x200.png`} 
                  alt={item.name} 
                  width={300} 
                  height={200}
                  data-ai-hint={item.imageHint}
                  className="rounded-md mb-3 object-cover aspect-video"
                />
              </CardContent>
              <CardFooter className="p-4 bg-card/50 flex items-center justify-between">
                <p className="text-lg font-bold text-primary">{item.price}</p>
                <Button size="sm" variant={item.stock > 0 ? "default" : "secondary"} disabled={item.stock === 0}>
                  {item.stock > 0 ? `Purchase (${item.stock} left)` : "Out of Stock"}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </CardContent>
      </div>
    </AppLayout>
  );
}
