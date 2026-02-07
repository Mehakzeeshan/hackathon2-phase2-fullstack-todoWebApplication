// src/components/todo/todo-card.tsx
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { formatRelativeTime } from "@/lib/utils";
import { Task } from "@/types";

interface TodoCardProps {
  task: Task;
  onToggle: (task: Task) => void;
  onDelete: (taskId: string) => void;
}

export function TodoCard({ task, onToggle, onDelete }: TodoCardProps) {
  return (
    <Card className={`transition-all ${task.completed ? 'opacity-70' : ''}`}>
      <CardContent className="p-4 flex items-start gap-3">
        <Checkbox
          checked={task.completed}
          onCheckedChange={() => onToggle(task)}
          aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
          className="mt-1"
        />
        <div className="flex-1 min-w-0">
          <p className={`truncate ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
            {task.title}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            {formatRelativeTime(task.updatedAt)}
          </p>
        </div>
        <button
          onClick={() => onDelete(task.id)}
          className="text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Delete task"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 6h18"/>
            <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/>
            <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>
          </svg>
        </button>
      </CardContent>
    </Card>
  );
}