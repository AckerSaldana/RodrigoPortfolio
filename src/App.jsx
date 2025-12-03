import React, { useState } from 'react';
import Loader from './components/Loader';
import Hero from './components/Hero';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <Loader onComplete={() => setLoading(false)} />}
      {!loading && <Hero />}
    </>
  );
}

export default App;
