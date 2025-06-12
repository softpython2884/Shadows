import AppLayout from '@/components/layout/app-layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Settings } from 'lucide-react';

export default function SettingsPage() {
  return (
    <AppLayout>
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-primary flex items-center">
            <Settings className="mr-2 h-7 w-7" />
            Settings
          </CardTitle>
          <CardDescription>Customize your game experience.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-accent">Profile</h3>
            <div className="space-y-1">
              <Label htmlFor="username">Username</Label>
              <Input id="username" defaultValue="PlayerOne" />
            </div>
            <div className="space-y-1">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" defaultValue="playerone@example.com" />
            </div>
          </div>

          <Separator />

          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-accent">Interface</h3>
            <div className="flex items-center justify-between">
              <Label htmlFor="terminal-animations" className="flex flex-col space-y-1">
                <span>Terminal Animations</span>
                <span className="font-normal leading-snug text-muted-foreground">
                  Enable or disable flashy terminal animations.
                </span>
              </Label>
              <Switch id="terminal-animations" defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="sound-effects" className="flex flex-col space-y-1">
                <span>Sound Effects</span>
                 <span className="font-normal leading-snug text-muted-foreground">
                  Toggle in-game sound effects.
                </span>
              </Label>
              <Switch id="sound-effects" defaultChecked />
            </div>
          </div>
          
          <Separator />

          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-accent">Gameplay</h3>
             <div className="flex items-center justify-between">
              <Label htmlFor="ai-difficulty" className="flex flex-col space-y-1">
                <span>Antagonistic AI Difficulty</span>
                 <span className="font-normal leading-snug text-muted-foreground">
                  Adjust how challenging the AI opponents are.
                </span>
              </Label>
              {/* Replace with Select or RadioGroup later */}
              <Input id="ai-difficulty" defaultValue="Normal" className="w-1/3"/> 
            </div>
          </div>
          
          <div className="flex justify-end pt-4">
            <Button>Save Changes</Button>
          </div>
        </CardContent>
      </Card>
    </AppLayout>
  );
}
