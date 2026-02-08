import { useTaskStore, type Task } from "../store/useTaskStore";
import { cn } from "../lib/utils";

interface TaskItemProps {
    task: Task;
}

export function TaskItem({ task }: TaskItemProps) {
    const toggleTask = useTaskStore((state) => state.toggleTask);

    return (
        <label className="flex items-center gap-x-4 py-3 px-4 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer group">
            <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
                className="task-checkbox h-6 w-6 rounded border-slate-300 dark:border-slate-600 border-2 bg-transparent text-primary checked:bg-primary checked:border-primary focus:ring-0 focus:ring-offset-0 focus:outline-none transition-all"
            />
            <p
                className={cn(
                    "text-[#0d141b] dark:text-slate-200 text-lg font-medium leading-normal transition-all",
                    task.completed && "line-through text-slate-400"
                )}
            >
                {task.text}
            </p>
        </label>
    );
}
