import TaskItem from "./TaskItem";
import './taskList.css'
export default function TaskList({ title, tasks, onDelete, onComplete }) {
  return (
    <div className="te">
      <h2>{title}</h2>
      <ul>
        {tasks.map((task) => (
          <TaskItem key={task.id} task={task} onDelete={onDelete} onComplete={onComplete} />
        ))}
      </ul>
    </div>
  );
}