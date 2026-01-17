import { useState, useMemo } from 'react';
import { useTasks } from '@/hooks/useTasks';
import { useTheme } from '@/hooks/useTheme';
import { ThemeToggle } from '@/components/ThemeToggle';
import { ProgressBar } from '@/components/ProgressBar';
import { TaskForm } from '@/components/TaskForm';
import { TaskList } from '@/components/TaskList';
import { TaskFilters } from '@/components/TaskFilters';
import { CheckSquare, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Priority } from '@/types/task';

type FilterOption = 'all' | Priority;

const Index = () => {
  const { isDark, toggleTheme } = useTheme();
  const { 
    pendingTasks, 
    completedTasks, 
    progress, 
    addTask, 
    updateTask, 
    deleteTask, 
    toggleComplete,
    clearAllTasks
  } = useTasks();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');

  const totalTasks = pendingTasks.length + completedTasks.length;

  // Filter counts for pending tasks
  const filterCounts = useMemo(() => ({
    all: pendingTasks.length,
    high: pendingTasks.filter(t => t.priority === 'high').length,
    medium: pendingTasks.filter(t => t.priority === 'medium').length,
    low: pendingTasks.filter(t => t.priority === 'low').length,
  }), [pendingTasks]);

  // Filtered pending tasks
  const filteredPendingTasks = useMemo(() => {
    return pendingTasks.filter(task => {
      const matchesSearch = searchQuery === '' || 
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description?.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesFilter = activeFilter === 'all' || task.priority === activeFilter;
      
      return matchesSearch && matchesFilter;
    });
  }, [pendingTasks, searchQuery, activeFilter]);

  // Filtered completed tasks
  const filteredCompletedTasks = useMemo(() => {
    return completedTasks.filter(task => {
      const matchesSearch = searchQuery === '' || 
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description?.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesFilter = activeFilter === 'all' || task.priority === activeFilter;
      
      return matchesSearch && matchesFilter;
    });
  }, [completedTasks, searchQuery, activeFilter]);

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      <div className="max-w-2xl mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <CheckSquare className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Tasks</h1>
              <p className="text-sm text-muted-foreground">Stay organized, stay productive</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  title="Reset all tasks"
                >
                  <RotateCcw className="w-4 h-4" />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Clear all tasks?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently delete all your tasks. This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={clearAllTasks}>
                    Clear All
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
            <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
          </div>
        </header>

        {/* Progress */}
        {totalTasks > 0 && (
          <div className="mb-6 p-4 rounded-xl bg-card shadow-sm">
            <ProgressBar 
              progress={progress}
              completedCount={completedTasks.length}
              totalCount={totalTasks}
            />
          </div>
        )}

        {/* Add Task Form */}
        <div className="mb-6">
          <TaskForm onAdd={addTask} />
        </div>

        {/* Filters */}
        {totalTasks > 0 && (
          <div className="mb-6">
            <TaskFilters
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
              counts={filterCounts}
            />
          </div>
        )}

        {/* Task Lists */}
        <div className="space-y-8">
          <TaskList
            tasks={filteredPendingTasks}
            title="To Do"
            type="pending"
            onToggle={toggleComplete}
            onDelete={deleteTask}
            onUpdate={updateTask}
          />

          {filteredCompletedTasks.length > 0 && (
            <TaskList
              tasks={filteredCompletedTasks}
              title="Completed"
              type="completed"
              onToggle={toggleComplete}
              onDelete={deleteTask}
              onUpdate={updateTask}
            />
          )}
        </div>

        {/* Footer */}
        <footer className="mt-12 pt-6 border-t border-border text-center">
          <p className="text-xs text-muted-foreground">
            Built with ❤️ for productivity
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
