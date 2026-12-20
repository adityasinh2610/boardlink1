import { useEffect, useState } from 'react';
import { fetchHealth } from './services/api';

function App() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchHealth()
      .then((data) => setHealth(data))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6">
      <div className="max-w-md w-full rounded-xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
        <h1 className="text-2xl font-bold tracking-tight text-white">
          MERN Stack Environment
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          React + Vite + Tailwind CSS + Express + MongoDB
        </p>

        <div className="mt-6 rounded-lg border border-slate-800 bg-slate-950 p-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            API Health Status
          </h2>
          {health ? (
            <p className="mt-2 text-sm text-emerald-400">
              Connected ({health.status})
            </p>
          ) : error ? (
            <p className="mt-2 text-sm text-rose-400">{error}</p>
          ) : (
            <p className="mt-2 text-sm text-slate-400">Checking API...</p>
          )}
        </div>
      </div>
    </main>
  );
}

export default App;
