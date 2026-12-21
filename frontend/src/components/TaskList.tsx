// Week 17-19: JavaScript -> TypeScript -> React -> Redux.
// TODO(week-17): plain JS version first; TODO(week-18): hooks + data fetching;
// TODO(week-19): move state to Redux Toolkit slice in src/store.
import { useEffect, useState } from "react";

export interface Task {
  id: number;
  title: string;
  status: "TODO" | "IN_PROGRESS" | "DONE";
  priority: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
}

export function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  useEffect(() => {
    fetch("/api/tasks").then(r => r.json()).then(setTasks);
  }, []);
  return (
    <ul className="task-list">
      {tasks.map(t => (
        <li key={t.id} data-status={t.status}>{t.title} — {t.priority}</li>
      ))}
    </ul>
  );
}
