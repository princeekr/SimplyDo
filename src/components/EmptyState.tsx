import { CheckCircle2, Sparkles } from 'lucide-react';

interface EmptyStateProps {
  type: 'pending' | 'completed';
}

export function EmptyState({ type }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center animate-fade-in">
      <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-4">
        {type === 'pending' ? (
          <Sparkles className="w-8 h-8 text-primary animate-pulse-soft" />
        ) : (
          <CheckCircle2 className="w-8 h-8 text-muted-foreground" />
        )}
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-1">
        {type === 'pending' ? 'All caught up!' : 'No completed tasks yet'}
      </h3>
      <p className="text-sm text-muted-foreground max-w-[200px]">
        {type === 'pending' 
          ? 'Add a task above to get started on your day.'
          : 'Complete some tasks and they\'ll appear here.'}
      </p>
    </div>
  );
}
