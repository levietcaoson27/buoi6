import { useCounter } from './CounterContext';

function ComponentB() {
  const { increase, decrease } = useCounter();

  return (
    <div className="component">
      <h2>Component B (Điều khiển)</h2>
      <button onClick={increase}>Tăng (+1)</button>
      <button onClick={decrease} style={{ marginLeft: '15px' }}>Giảm (-1)</button>
    </div>
  );
}

export default ComponentB;