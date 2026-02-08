
export function Header() {
    return (
        <div className="p-8 pb-4">
            <div className="flex items-center justify-between mb-2">
                <h1 className="text-[#0d141b] dark:text-slate-50 text-4xl font-black leading-tight tracking-[-0.033em]">
                    Your Tasks
                </h1>
                <span className="material-symbols-outlined text-primary text-3xl">
                    task_alt
                </span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-sm">
                Stay organized and focused on your daily goals.
            </p>
        </div>
    );
}
