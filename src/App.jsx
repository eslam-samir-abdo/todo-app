import { useState } from "react";
import TodoForm from "./components/TodoForm";
import FilterTabs from "./components/FilterTabs";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {
  // المهام كلها والفلتر الحالي — الاتنين هنا في الأب (Lifting State Up)
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");

  // بتضيف مهمة جديدة في آخر القايمة
  function addTodo(title) {
    const newTodo = { id: Date.now(), title: title, done: false };
    setTodos([...todos, newTodo]);
  }

  // بتقلب المهمة بين خلصت ولسه ما خلصتش
  function toggleTodo(id) {
    function changeOneTodo(todo) {
      if (todo.id === id) {
        return { id: todo.id, title: todo.title, done: !todo.done };
      } else {
        return todo;
      }
    }

    setTodos(todos.map(changeOneTodo));
  }

  // بتشيل مهمة واحدة من القايمة
  function deleteTodo(id) {
    function keepTodo(todo) {
      if (todo.id === id) {
        return false;
      } else {
        return true;
      }
    }

    setTodos(todos.filter(keepTodo));
  }

  // بتمسح كل المهام اللي خلصت مرة واحدة
  function clearCompleted() {
    function keepActiveTodo(todo) {
      if (todo.done === true) {
        return false;
      } else {
        return true;
      }
    }

    setTodos(todos.filter(keepActiveTodo));
  }

  // بترجع true لو المهمة خلصت
  function isDone(todo) {
    if (todo.done === true) {
      return true;
    } else {
      return false;
    }
  }

  // بترجع true لو المهمة لسه ما خلصتش
  function isActive(todo) {
    if (todo.done === false) {
      return true;
    } else {
      return false;
    }
  }

  // المهام اللي هتتعرض على الشاشة حسب الفلتر اللي إحنا واقفين عليه
  let visibleTodos = todos;
  if (filter === "active") {
    visibleTodos = todos.filter(isActive);
  } else if (filter === "done") {
    visibleTodos = todos.filter(isDone);
  }

  // الأعداد دي محسوبة من المهام نفسها مش State لوحدها (Derived State)
  const allCount = todos.length;
  const activeCount = todos.filter(isActive).length;
  const doneCount = todos.filter(isDone).length;
  const leftCount = activeCount;

  return (
    <div className="app">
      <h1>My Tasks ✅</h1>
      <p className="subtitle">Stay focused, one task at a time.</p>

      <TodoForm onAdd={addTodo} />

      <FilterTabs
        filter={filter}
        onFilterChange={setFilter}
        allCount={allCount}
        activeCount={activeCount}
        doneCount={doneCount}
      />

      <TodoList
        todos={visibleTodos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
      />

      <div className="footer">
        <p className="left-count">{leftCount} tasks left</p>
        <button className="clear-button" onClick={clearCompleted}>
          Clear completed
        </button>
      </div>
    </div>
  );
}

export default App;
