import TodoItem from "./TodoItem";

function TodoList({ todos, onToggle, onDelete }) {
  // بترسم مهمة واحدة في القايمة
  function renderTodo(todo) {
    return (
      <TodoItem
        key={todo.id}
        todo={todo}
        onToggle={onToggle}
        onDelete={onDelete}
      />
    );
  }

  // لو مفيش مهام نعرض رسالة بدل القايمة (Conditional Rendering)
  if (todos.length === 0) {
    return <p className="empty">No tasks yet 🎉</p>;
  }

  return <ul className="todo-list">{todos.map(renderTodo)}</ul>;
}

export default TodoList;
