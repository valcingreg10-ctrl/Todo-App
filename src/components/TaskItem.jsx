import { Trash } from "lucide-react";
import { CheckCircle } from "lucide-react";
export default function TaskItem({ task, onDelete, onComplete }) {
    const iconSize = 16
  return (
    <ul> 
            <li>
            <p>{task.title}</p>
            <p>{task.desc}</p>
            {onDelete && (
                <button onClick={() => onDelete(task.id)}><Trash color="red" size={iconSize} />Delete</button>
            )}
            {onComplete && (
             <button onClick={() => onComplete(task.id)}><CheckCircle color="green" size={iconSize} />Complete</button>
            )}
        </li>
    </ul>

  );
}