function TodoItem({ todo, onToggle, onDelete }) {
  // لما ندوس على الـ checkbox نغيّر حالة المهمة
  function handleCheckboxChange() {
    onToggle(todo.id);
  }

  // لما ندوس على زرار الحذف نشيل المهمة
  function handleDeleteClick() {
    onDelete(todo.id);
  }

  // لو المهمة خلصت نضيف كلاس بيحط خط على الكلام
  let titleClassName = "todo-title";
  if (todo.done === true) {
    titleClassName = "todo-title done";
  }

  return (
    <li className="todo-item">
      <label className="todo-label">
        <input
          type="checkbox"
          checked={todo.done}
          onChange={handleCheckboxChange}
        />
        <span className={titleClassName}>{todo.title}</span>
      </label>
      <button className="delete-button" onClick={handleDeleteClick}>
        ✕
      </button>
    </li>
  );
}

export default TodoItem;
