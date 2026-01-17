import { useState } from 'react';
import { Trash2, Edit2, Calendar, X, Check } from 'lucide-react';
import { Task, Priority } from '@/types/task';
import { TaskCheckbox } from './TaskCheckbox';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import { format, isToday, isTomorrow, isPast, parseISO } from 'date-fns';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Task>) => void;
}

const priorityLabels: Record<Priority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
};

function formatDueDate(dateStr: string): string {
  const date = parseISO(dateStr);
  if (isToday(date)) return 'Today';
  if (isTomorrow(date)) return 'Tomorrow';
  return format(date, 'MMM d');
}

export function TaskItem({ task, onToggle, onDelete, onUpdate }: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description || '');

  const handleSave = () => {
    if (editTitle.trim()) {
      onUpdate(task.id, { 
        title: editTitle.trim(), 
        description: editDescription.trim() || undefined 
      });
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditTitle(task.title);
    setEditDescription(task.description || '');
    setIsEditing(false);
  };

  const isOverdue = task.dueDate && isPast(parseISO(task.dueDate)) && !task.completed;

  return (
    <div 
      className={cn(
        'task-card relative overflow-hidden animate-fade-in',
        task.completed && 'task-completed'
      )}
    >
      <div className={cn('priority-indicator', `priority-${task.priority}`)} />
      
      <div className="pl-3 flex gap-3 items-start">
        <TaskCheckbox
          checked={task.completed} 
          onToggle={() => onToggle(task.id)}
        />
        
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <div className="space-y-3">
              <Input
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="font-medium"
                placeholder="Task title"
                autoFocus
              />
              <Textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                placeholder="Description (optional)"
                rows={2}
                className="resize-none"
              />
              <div className="flex gap-2">
                <Button size="sm" onClick={handleSave} className="gap-1">
                  <Check className="w-3 h-3" />
                  Save
                </Button>
                <Button size="sm" variant="ghost" onClick={handleCancel} className="gap-1">
                  <X className="w-3 h-3" />
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <>
              <h3 className={cn(
                'task-title font-medium text-foreground leading-snug',
                task.completed && 'line-through text-muted-foreground'
              )}>
                {task.title}
              </h3>
              
              {task.description && (
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                  {task.description}
                </p>
              )}
              
              <div className="flex items-center gap-3 mt-2 flex-wrap">
                {task.dueDate && (
                  <span className={cn(
                    'inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full',
                    isOverdue 
                      ? 'bg-destructive/10 text-destructive' 
                      : 'bg-secondary text-secondary-foreground'
                  )}>
                    <Calendar className="w-3 h-3" />
                    {formatDueDate(task.dueDate)}
                  </span>
                )}
                <span className={cn(
                  'text-xs px-2 py-0.5 rounded-full font-medium',
                  task.priority === 'high' && 'bg-priority-high/10 text-priority-high',
                  task.priority === 'medium' && 'bg-priority-medium/10 text-priority-medium',
                  task.priority === 'low' && 'bg-priority-low/10 text-priority-low'
                )}>
                  {priorityLabels[task.priority]}
                </span>
              </div>
            </>
          )}
        </div>
        
        {!isEditing && (
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 hover:bg-secondary"
              onClick={() => setIsEditing(true)}
            >
              <Edit2 className="w-4 h-4 text-muted-foreground" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 hover:bg-destructive/10 hover:text-destructive"
              onClick={() => onDelete(task.id)}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
