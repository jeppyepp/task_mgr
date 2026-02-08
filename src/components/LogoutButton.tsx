export function LogoutButton() {
    return (
        <div className="px-8 py-6 flex justify-center bg-white dark:bg-slate-900">
            <button className="flex items-center justify-center gap-2 min-w-[120px] cursor-pointer overflow-hidden rounded-lg h-10 px-6 bg-slate-100 dark:bg-slate-800 hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 text-sm font-bold leading-normal tracking-[0.015em] transition-all border border-transparent hover:border-red-200">
                <span className="material-symbols-outlined text-lg">logout</span>
                <span>Logout</span>
            </button>
        </div>
    );
}
