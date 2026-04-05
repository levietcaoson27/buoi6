import { useTodo } from './TodoContext';
import { useState } from 'react';

function TodoInput() {
  const { addTodo } = useTodo();
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    addTodo(text);
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="todo-input-form">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Nhập công việc mới..."
        className="todo-input"
      />
      <button type="submit" className="add-btn">Thêm</button>
    </form>
  );
}

export default TodoInput;