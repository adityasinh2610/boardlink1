import { useEffect, useState } from 'react';
import { fetchReservations, cancelReservation } from '../services/api';
import { useAuth } from '../context/useAuth';

export default function DashboardPage() {
  const { user } = useAuth();
  const [reservations, setReservations] = useState([]);
  const [error, setError] = useState('');

  const loadReservations = async () => {
    try {
      const res = await fetchReservations();
      setReservations(res.data || []);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchReservations()
      .then((res) => setReservations(res.data || []))
      .catch((err) => setError(err.message));
  }, []);

  const handleCancel = async (id) => {
    try {
      await cancelReservation(id);
      loadReservations();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="text-2xl font-bold text-white">Customer Dashboard</h1>
      <p className="mt-1 text-sm text-slate-400">
        Welcome back, {user?.name}. Manage your reserved boards and cloud workspaces.
      </p>

      {error && (
        <div className="mt-4 rounded-lg border border-rose-800 bg-rose-950/60 px-4 py-3 text-sm text-rose-300">
          {error}
        </div>
      )}

      <div className="mt-8 space-y-4">
        {reservations.length === 0 ? (
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 text-sm text-slate-400">
            You have no reservations yet. Visit the Boards page to reserve hardware.
          </div>
        ) : (
          reservations.map((item) => (
            <div
              key={item._id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-slate-900 p-5"
            >
              <div>
                <h2 className="text-base font-semibold text-white">
                  {item.board?.name || 'Board'} — {item.workspaceName}
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  MCU: {item.board?.mcu} • Status:{' '}
                  <span className="font-medium text-cyan-400">{item.status}</span>
                </p>
              </div>

              {item.status === 'active' && (
                <button
                  onClick={() => handleCancel(item._id)}
                  className="rounded-lg border border-rose-700 px-3 py-1.5 text-xs font-medium text-rose-300 hover:bg-rose-950"
                >
                  Release Board
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
