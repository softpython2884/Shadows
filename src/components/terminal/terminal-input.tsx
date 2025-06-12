"use client";

import type { FormEvent } from 'react';
import { Input } from "@/components/ui/input";

interface TerminalInputProps {
  currentCommand: string;
  onCommandChange: (command: string) => void;
  onCommandSubmit: () => void;
  isProcessing: boolean;
}

export function TerminalInput({
  currentCommand,
  onCommandChange,
  onCommandSubmit,
  isProcessing,
}: TerminalInputProps) {
  
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isProcessing) {
      onCommandSubmit();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-2">
      <span className="font-code text-sm">
        <span className="text-primary">guest@sotg</span><span className="text-foreground">:</span><span className="text-accent">~</span><span className="text-foreground">$</span>
      </span>
      <Input
        type="text"
        value={currentCommand}
        onChange={(e) => onCommandChange(e.target.value)}
        className="flex-1 bg-transparent border-none focus-visible:ring-0 focus-visible:ring-offset-0 p-0 h-auto font-code text-sm text-foreground placeholder-muted-foreground"
        placeholder="Type a command..."
        autoFocus
        spellCheck="false"
        autoComplete="off"
        disabled={isProcessing}
      />
    </form>
  );
}
