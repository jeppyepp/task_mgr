import { Header } from "./components/Header";
import { TaskList } from "./components/TaskList";
import { TaskInput } from "./components/TaskInput";
import { LogoutButton } from "./components/LogoutButton";

function App() {
  return (
    <>
      <div className="w-full max-w-[600px] bg-white dark:bg-slate-900 shadow-xl rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
        <Header />
        <TaskList />
        <TaskInput />
        <LogoutButton />
      </div>

      {/* Decorative Elements */}
      <div className="fixed top-0 left-0 w-full h-1 bg-primary"></div>
      <div className="fixed bottom-4 right-4 opacity-20 pointer-events-none">
        <span className="material-symbols-outlined text-8xl text-primary">
          edit_note
        </span>
      </div>
    </>
  );
}

export default App;
