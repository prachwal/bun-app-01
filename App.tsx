/** @jsxImportSource preact */
import { h } from 'preact';
import { useEffect, useState } from 'preact/hooks';

export const App = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const start = performance.now();
    console.log('Render start');
    return () => {
      const end = performance.now();
      console.log(`Render time: ${end - start} ms`);
    };
  });

  return (
    <div>
      <h1>Witaj w Preact z Bun!</h1>
      <p>To jest czysta aplikacja Preact bez starych komponentów.</p>
      <p>Licznik: {count}</p>
      <button onClick={() => setCount(count + 1)}>Zwiększ</button>
    </div>
  );
};