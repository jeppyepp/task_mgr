import { useState } from "react";
import { useTaskStore } from "../store/useTaskStore";

export function TaskInput() {
    const [text, setText] = useState("");
    const addTask = useTaskStore((state) => state.addTask);

    const handleSubmit = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!text.trim()) return;
        addTask(text);
        setText("");
    };

    return (
        <div className="px-8 py-6 border-t border-slate-100 dark:border-slate-800 mt-4 bg-slate-50/50 dark:bg-slate-800/50">
            <form
                className="flex flex-col sm:flex-row items-end gap-4"
                onSubmit={handleSubmit}
            >
                <div className="flex flex-col flex-1 w-full">
                    <label className="text-[#0d141b] dark:text-slate-200 text-sm font-semibold leading-normal pb-2 px-1">
                        New task
                    </label>
                    <div className="relative w-full">
                        <input
                            type="text"
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            className="form-input flex w-full min-w-0 flex-1 rounded-lg text-[#0d141b] dark:text-slate-100 focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 h-14 placeholder:text-slate-400 p-4 text-base font-normal leading-normal shadow-sm"
                            placeholder="What needs to be done?"
                        />
                    </div>
                </div>
                <button
                    type="submit"
                    disabled={!text.trim()}
                    className="flex min-w-[120px] w-full sm:w-auto cursor-pointer items-center justify-center overflow-hidden rounded-lg h-14 px-6 bg-primary hover:bg-primary/90 text-white text-base font-bold leading-normal tracking-[0.015em] transition-all shadow-md active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <span className="material-symbols-outlined mr-2">add</span>
                    <span>Add task</span>
                </button>
            </form>
        </div>
    );
}
