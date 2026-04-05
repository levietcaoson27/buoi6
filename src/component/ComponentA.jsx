import { useCounter } from './CounterContext';

function ComponentA() {
  const { count } = useCounter();

  return (
    <div className="component">
      <h2>Component A (Hiển thị)</h2>
      <h3>Count: <span style={{ color: 'blue', fontSize: '2.5rem' }}>{count}</span></h3>
    </div>
  );
}

export default ComponentA;