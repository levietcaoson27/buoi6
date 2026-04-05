import ComponentA from './ComponentA';
import ComponentB from './ComponentB';

function CounterApp() {
  return (
    <>
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>Bài 1: Counter Global</h1>
      <ComponentA />
      <ComponentB />
    </>
  );
}

export default CounterApp;