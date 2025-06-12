import AppLayout from '@/components/layout/app-layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { NotebookText, PlusCircle } from 'lucide-react';

export default function NotesPage() {
  return (
    <AppLayout>
      <Card className="h-full flex flex-col">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary flex items-center">
            <NotebookText className="mr-2 h-7 w-7" />
            My Notes
          </CardTitle>
          <CardDescription>Keep track of clues, targets, and mission objectives.</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 overflow-y-auto">
          {[...Array(3)].map((_, i) => (
            <Card key={i} className="flex flex-col">
              <CardHeader className="p-3">
                <CardTitle className="text-lg">Note Slot {i + 1}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 p-3">
                <Textarea 
                  placeholder={`Type your notes for slot ${i+1} here...`} 
                  className="h-full resize-none bg-background/50" 
                  defaultValue={i === 0 ? "Target IP: 192.168.1.101\nKnown Vulns: Old SSH version\nPossible entry: Brute-force admin creds" : ""}
                />
              </CardContent>
            </Card>
          ))}
           <Button variant="outline" className="md:col-span-2 lg:col-span-3 h-full min-h-[150px] border-dashed hover:border-primary hover:text-primary">
            <PlusCircle className="mr-2 h-5 w-5" />
            Add New Note Slot
          </Button>
        </CardContent>
      </Card>
    </AppLayout>
  );
}
