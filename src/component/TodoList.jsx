import { useTodo } from './TodoContext';
import TodoItem from './TodoItem';

function TodoList() {
  const { todos } = useTodo();

  return (
    <div className="todo-list">
      {todos.length === 0 ? (
        <p className="empty-message">Chưa có công việc nào. Hãy thêm mới!</p>
      ) : (
        todos.map(todo => (
          <TodoItem key={todo.id} todo={todo} />
        ))
      )}
    </div>
  );
}

export default TodoList;