import type { TerminalLine } from './terminal-types';
import { cn } from '@/lib/utils';

interface TerminalOutputLineProps {
  line: TerminalLine;
}

export function TerminalOutputLine({ line }: TerminalOutputLineProps) {
  const prompt = (
    <>
      <span className="text-primary">guest@sotg</span>
      <span className="text-foreground">:</span>
      <span className="text-accent">~</span>
      <span className="text-foreground">$ </span>
    </>
  );

  return (
    <div
      className={cn(
        'whitespace-pre-wrap break-words font-code text-sm leading-relaxed',
        {
          'text-muted-foreground': line.type === 'input',
          'text-destructive': line.type === 'error',
        }
      )}
    >
      {line.type === 'input' && prompt}
      {line.content}
    </div>
  );
}
