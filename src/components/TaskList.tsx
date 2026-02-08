import { useTaskStore } from "../store/useTaskStore";
import { TaskItem } from "./TaskItem";

export function TaskList() {
    const tasks = useTaskStore((state) => state.tasks);

    return (
        <div className="px-8 py-4 space-y-1">
            {tasks.map((task) => (
                <TaskItem key={task.id} task={task} />
            ))}
        </div>
    );
}
