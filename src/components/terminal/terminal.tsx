"use client";

import { useState, useEffect, useRef } from 'react';
import { ScrollArea } from "@/components/ui/scroll-area";
import { TerminalInput } from "./terminal-input";
import { TerminalOutputLine } from "./terminal-output-line";
import type { TerminalLine } from './terminal-types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Maximize, Minimize } from 'lucide-react';
import { Button } from '../ui/button';

const initialWelcomeMessage: TerminalLine[] = [
  { id: 'welcome-1', type: 'system', content: 'Welcome to Shadows of the Grid v0.1.0' },
  { id: 'welcome-2', type: 'system', content: "Type 'help' for a list of available commands." },
  { id: 'welcome-3', type: 'system', content: '--------------------------------------------------'},
];

export function Terminal() {
  const [history, setHistory] = useState<TerminalLine[]>(initialWelcomeMessage);
  const [currentCommand, setCurrentCommand] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      const viewport = scrollAreaRef.current.querySelector('div[role="presentation"] > div');
      if (viewport) {
        viewport.scrollTop = viewport.scrollHeight;
      }
    }
  }, [history]);

  const addHistoryLine = (line: Omit<TerminalLine, 'id' | 'timestamp'>) => {
    setHistory(prev => [...prev, { ...line, id: crypto.randomUUID(), timestamp: Date.now() }]);
  };

  const processCommand = async (command: string) => {
    setIsProcessing(true);
    addHistoryLine({ type: 'input', content: command });

    // Simulate command processing
    await new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 500));

    switch (command.toLowerCase().trim()) {
      case 'help':
        addHistoryLine({ type: 'output', content: 
`Available commands:
  help          Show this help message
  clear         Clear the terminal screen
  echo [text]   Display a line of text
  ls            List directory contents (simulated)
  cat [file]    Display file contents (simulated)
  connect [ip]  Attempt to connect to a target (simulated)
` 
        });
        break;
      case 'clear':
        setHistory(initialWelcomeMessage);
        break;
      case '':
        // No output for empty command
        break;
      default:
        if (command.startsWith('echo ')) {
          addHistoryLine({ type: 'output', content: command.substring(5) });
        } else if (command === 'ls') {
          addHistoryLine({ type: 'output', content: "bin   dev   home   lib   usr   var" });
        } else if (command.startsWith('cat ')) {
            const fileName = command.substring(4);
            if (fileName === 'readme.txt') {
                addHistoryLine({ type: 'output', content: "This is a simulated file system. More features coming soon!"});
            } else {
                addHistoryLine({ type: 'error', content: `cat: ${fileName}: No such file or directory` });
            }
        } else if (command.startsWith('connect ')) {
            const ip = command.substring(8);
            addHistoryLine({ type: 'system', content: `Attempting connection to ${ip}...`});
            await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));
            if (Math.random() > 0.3) {
                addHistoryLine({ type: 'output', content: `Successfully connected to ${ip}. Firewall: MODERATE. Root access: DENIED.`});
            } else {
                addHistoryLine({ type: 'error', content: `Connection to ${ip} failed. Intrusion detected.`});
            }
        }
        else {
          addHistoryLine({ type: 'error', content: `Command not found: ${command}` });
        }
    }
    setIsProcessing(false);
  };

  const handleCommandSubmit = () => {
    if (currentCommand.trim() !== '' || currentCommand === '') { // Allow empty submissions to just add a new prompt
      processCommand(currentCommand);
    }
    setCurrentCommand('');
  };

  const handleTerminalClick = () => {
    // Focus the hidden input when terminal body is clicked
    const inputElement = document.querySelector('.flex-1.bg-transparent.border-none') as HTMLInputElement;
    if (inputElement) {
        inputElement.focus();
    }
  };


  return (
    <Card className="h-full flex flex-col shadow-2xl border-accent/30 overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between p-3 border-b bg-card/50 backdrop-blur-sm">
        <div className="flex items-center gap-2">
            <SidebarTrigger className="md:hidden" />
            <CardTitle className="font-headline text-lg text-accent">Command Console</CardTitle>
        </div>
        <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="w-7 h-7 text-muted-foreground hover:text-foreground">
                <Minimize className="w-4 h-4"/>
            </Button>
            <Button variant="ghost" size="icon" className="w-7 h-7 text-muted-foreground hover:text-foreground">
                <Maximize className="w-4 h-4"/>
            </Button>
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-3 md:p-4 overflow-hidden flex flex-col" onClick={handleTerminalClick}>
        <ScrollArea className="flex-1" ref={scrollAreaRef}>
          <div className="p-1">
            {history.map((line) => (
              <TerminalOutputLine key={line.id} line={line} />
            ))}
          </div>
        </ScrollArea>
        <TerminalInput
          currentCommand={currentCommand}
          onCommandChange={setCurrentCommand}
          onCommandSubmit={handleCommandSubmit}
          isProcessing={isProcessing}
        />
      </CardContent>
    </Card>
  );
}
