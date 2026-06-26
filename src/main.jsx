import React, { Suspense, lazy, useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import './styles.css';

const App = lazy(() => import('./App.jsx'));

function Root() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 450);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      {!ready && (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-white">
          <div className="flex flex-col items-center gap-5">
            <img
              src="/assets/ab-solutions-logo.png"
              alt="AB Solutions Redes"
              className="h-24 w-24 rounded-2xl object-contain"
            />
            <div className="h-1.5 w-44 overflow-hidden rounded-full bg-brand-100">
              <div className="h-full w-1/2 animate-load rounded-full bg-brand-500" />
            </div>
          </div>
        </div>
      )}
      <Suspense fallback={null}>
        <App />
      </Suspense>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>,
);
