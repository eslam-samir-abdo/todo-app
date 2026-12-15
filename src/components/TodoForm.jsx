import { useState } from "react";

function TodoForm({ onAdd }) {
  // الكلام اللي بيتكتب في الـ input (Controlled Input)
  const [title, setTitle] = useState("");

  // بتتخزن كل حرف بيتكتب
  function handleChange(event) {
    setTitle(event.target.value);
  }

  // لما ندوس Add: نضيف المهمة ونفضي الـ input
  function handleSubmit(event) {
    event.preventDefault();

    // لو الـ input فاضي ما نضيفش مهمة
    if (title.trim() === "") {
      return;
    }

    onAdd(title.trim());
    setTitle("");
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={handleChange}
        placeholder="Add a new task..."
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default TodoForm;
