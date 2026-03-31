import React, { useState } from 'react'; // MUST HAVE THIS AT TOP

const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => setCount(prev => prev + 1);
  const decrement = () => { if (count > 0) setCount(prev => prev - 1); };
  const reset = () => setCount(0);

  const styles = {
    container: { textAlign: 'center', marginTop: '150px', fontFamily: 'BlinkMacSystemFont' },
    display: { fontSize: '3rem', margin: '20px' },
    button: { padding: '10px 20px', margin: '5px', borderRadius:'5px', cursor: 'pointer', fontSize: '1rem', fontFamily:'-apple-system' },
    message: { color: 'red', fontWeight: 'bold' }
  };

  return (
    <div style={styles.container}>
      <h1>Digital Tally Dashboard</h1>
      <div style={styles.display}>{count}</div>
      {count === 0 && <p style={styles.message}>Minimum limit reached</p>}
      <div>
        <button style={styles.button} onClick={decrement}>Decrement</button>
        <button style={styles.button} onClick={reset}>Reset</button>
        <button style={styles.button} onClick={increment}>Increment</button>
      </div>
    </div>
  );
};

export default Counter; // MUST HAVE THIS AT BOTTOM