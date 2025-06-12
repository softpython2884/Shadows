import AppLayout from '@/components/layout/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

export default function NetworkMapPage() {
  return (
    <AppLayout>
      <Card className="h-full">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary">Network Map</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center h-full">
          <Image 
            src="https://placehold.co/600x400.png" 
            alt="Network Map Placeholder" 
            width={600} 
            height={400}
            data-ai-hint="network diagram"
            className="rounded-lg shadow-lg"
          />
          <p className="mt-4 text-lg text-muted-foreground">
            Network visualization coming soon.
          </p>
        </CardContent>
      </Card>
    </AppLayout>
  );
}
