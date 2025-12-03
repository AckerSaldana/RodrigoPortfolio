import { useState } from 'react';
import Loader from './components/Loader';
import Hero from './components/Hero';
import About from './components/About';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <Loader onComplete={() => setLoading(false)} />}
      {!loading && (
        <>
          <Hero />
          <About />
        </>
      )}
    </>
  );
}

export default App;
