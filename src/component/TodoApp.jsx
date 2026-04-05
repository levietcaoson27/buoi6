import TodoInput from './TodoInput';
import TodoList from './TodoList';

function TodoApp() {
  return (
    <div className="todo-container">
      <h1>Bài 4: Todo List Global</h1>
      <TodoInput />
      <TodoList />
    </div>
  );
}

export default TodoApp;