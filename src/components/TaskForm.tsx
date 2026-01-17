import { useState } from 'react';
import { Plus, Flag } from 'lucide-react';
import { Priority } from '@/types/task';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

interface TaskFormProps {
  onAdd: (task: { title: string; description?: string; priority: Priority }) => void;
}

export function TaskForm({ onAdd }: TaskFormProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAdd({
      title: title.trim(),
      description: description.trim() || undefined,
      priority,
    });

    setTitle('');
    setDescription('');
    setPriority('medium');
    setIsExpanded(false);
  };

  const handleQuickAdd = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !isExpanded && title.trim()) {
      onAdd({
        title: title.trim(),
        priority: 'medium',
      });
      setTitle('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="relative">
        <Plus className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={handleQuickAdd}
          onFocus={() => setIsExpanded(true)}
          placeholder="Add a new task..."
          className="pl-12 h-12 text-base bg-card border-border focus:border-primary transition-colors"
        />
      </div>

      <div className={cn(
        'space-y-3 overflow-hidden transition-all duration-300',
        isExpanded ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      )}>
        <Textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add a description (optional)"
          rows={2}
          className="resize-none bg-card"
        />

        <div className="flex items-center gap-3">
          <Select value={priority} onValueChange={(val) => setPriority(val as Priority)}>
            <SelectTrigger className="w-[140px] bg-card">
              <div className="flex items-center gap-2">
                <Flag className={cn(
                  'w-4 h-4',
                  priority === 'high' && 'text-priority-high',
                  priority === 'medium' && 'text-priority-medium',
                  priority === 'low' && 'text-priority-low'
                )} />
                <SelectValue />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-priority-low" />
                  Low
                </span>
              </SelectItem>
              <SelectItem value="medium">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-priority-medium" />
                  Medium
                </span>
              </SelectItem>
              <SelectItem value="high">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-priority-high" />
                  High
                </span>
              </SelectItem>
            </SelectContent>
          </Select>

          <Button type="submit" className="flex-1">
            Add Task
          </Button>
          <Button 
            type="button" 
            variant="ghost" 
            onClick={() => {
              setIsExpanded(false);
              setTitle('');
              setDescription('');
              setPriority('medium');
            }}
          >
            Cancel
          </Button>
        </div>
      </div>
    </form>
  );
}
