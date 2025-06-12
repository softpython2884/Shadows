import AppLayout from '@/components/layout/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MessagesSquare } from 'lucide-react';

// Dummy data for forum posts
const dummyPosts = [
  { id: 1, user: "ZeroCool", title: "New exploit for Kernel v5.2 found!", replies: 15, time: "2h ago" },
  { id: 2, user: "AcidBurn", title: "Anyone else having trouble with the new ICEbreaker? ", replies: 8, time: "5h ago" },
  { id: 3, user: "PhantomPhreak", title: "Looking for a partner for the upcoming DataHeist", replies: 22, time: "1d ago" },
  { id: 4, user: "SysAdminSlayer", title: "Tutorial: Bypassing basic firewalls", replies: 30, time: "2d ago" },
];


export default function ForumsPage() {
  return (
    <AppLayout>
      <Card className="h-full flex flex-col">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary flex items-center">
            <MessagesSquare className="mr-2 h-7 w-7" />
            Hacker Forums
          </CardTitle>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col gap-4 overflow-hidden">
            <div className="flex gap-2">
                <Input placeholder="Search forums..." className="flex-1"/>
                <Button>New Post</Button>
            </div>
            <ScrollArea className="flex-1 border rounded-md p-2 bg-background/50">
                <div className="space-y-3">
                {dummyPosts.map(post => (
                    <div key={post.id} className="p-3 rounded-md border bg-card hover:bg-card/80 transition-colors">
                        <h3 className="font-semibold text-accent">{post.title}</h3>
                        <div className="text-xs text-muted-foreground flex justify-between">
                            <span>Posted by: <span className="text-primary">{post.user}</span></span>
                            <span>{post.replies} replies &bull; {post.time}</span>
                        </div>
                    </div>
                ))}
                </div>
            </ScrollArea>
            <p className="text-sm text-center text-muted-foreground mt-2">
                AI-powered forum interactions and clue generation coming soon.
            </p>
        </CardContent>
      </Card>
    </AppLayout>
  );
}
