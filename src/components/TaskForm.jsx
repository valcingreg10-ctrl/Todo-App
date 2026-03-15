import { Plus } from "lucide-react";
import './taskForm.css'
export default function TaskForm({ formData, onChange, Add }) {
    const iconSize = 16
  return (
    <form className="afc"> 
      <input type="text" name="title" placeholder="Enter task" onChange={onChange} value={formData.title} className="a"/> 
      <input type="text" name="desc" placeholder="Enter task description" onChange={onChange} value={formData.desc} className="a"/> 
      <button type="button" onClick={() => Add(formData)} className="b"><Plus color="green" size={iconSize} />
         Add
      </button>
    </form>
  );
}