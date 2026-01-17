import { Task } from '@/types/task';
import { TaskItem } from './TaskItem';
import { EmptyState } from './EmptyState';

interface TaskListProps {
  tasks: Task[];
  title: string;
  type: 'pending' | 'completed';
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Task>) => void;
}

export function TaskList({ tasks, title, type, onToggle, onDelete, onUpdate }: TaskListProps) {
  return (
    <div className="space-y-3">
      <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide px-1">
        {title} ({tasks.length})
      </h2>
      
      {tasks.length === 0 ? (
        <EmptyState type={type} />
      ) : (
        <div className="space-y-2">
          {tasks.map((task, index) => (
            <div 
              key={task.id} 
              className="group"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <TaskItem
                task={task}
                onToggle={onToggle}
                onDelete={onDelete}
                onUpdate={onUpdate}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
