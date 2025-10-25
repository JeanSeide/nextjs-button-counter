// app/page.js

import Counter from '../components/Counter';

export default function HomePage() {
  return (
    <main style={{ padding: '20px' }}>
      <h1>Next.js Button Counter Project</h1>
      <p>A demonstration of reusable React state components.</p>
      
      <hr style={{ margin: '20px 0' }} />

      <h2>Counter Instances</h2>

      {/* Counter 1: Renders with all default props (initialCount=0, initialStep=1) */}
      <Counter />

      {/* Counter 2: Renders with custom props */}
      <Counter 
        initialCount={5} 
        initialStep={2} 
      />
    </main>
  );
}