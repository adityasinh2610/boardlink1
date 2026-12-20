import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchBoards, createReservation } from '../services/api';
import { useAuth } from '../context/useAuth';

export default function HomePage() {
  const [boards, setBoards] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  const loadBoards = async () => {
    try {
      const params = {};
      if (search) params.search = search;
      if (statusFilter) params.status = statusFilter;
      const res = await fetchBoards(params);
      setBoards(res.data || []);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    const params = {};
    if (search) params.search = search;
    if (statusFilter) params.status = statusFilter;
    fetchBoards(params)
      .then((res) => setBoards(res.data || []))
      .catch((err) => setError(err.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  const handleReserve = async (boardId) => {
    if (!user) {
      navigate('/login');
      return;
    }
    setError('');
    setMessage('');
    try {
      await createReservation({
        boardId,
        workspaceName: `${user.name.split(' ')[0]}-workspace`,
        durationHours: 2,
      });
      setMessage('Board reserved! Manage it in your Dashboard.');
      loadBoards();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <section className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-8">
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Remote Access to Physical Microcontroller Boards
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          Discover available hardware, reserve a board, and launch your cloud
          workspace directly from your browser.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by board, MCU, or architecture..."
            className="w-full max-w-sm rounded-lg border border-slate-700 bg-slate-950 px-4 py-2 text-sm text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-200 focus:border-cyan-500 focus:outline-none"
          >
            <option value="">All Statuses</option>
            <option value="available">Available</option>
            <option value="reserved">Reserved</option>
            <option value="maintenance">Maintenance</option>
          </select>
          <button
            onClick={loadBoards}
            className="rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-400"
          >
            Search
          </button>
        </div>
      </section>

      {message && (
        <div className="mt-6 rounded-lg border border-emerald-800 bg-emerald-950/60 px-4 py-3 text-sm text-emerald-300">
          {message}
        </div>
      )}
      {error && (
        <div className="mt-6 rounded-lg border border-rose-800 bg-rose-950/60 px-4 py-3 text-sm text-rose-300">
          {error}
        </div>
      )}

      <section className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {boards.length === 0 ? (
          <p className="text-sm text-slate-400">
            No boards found. An admin can add boards from the Admin Panel.
          </p>
        ) : (
          boards.map((board) => (
            <div
              key={board._id}
              className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900 p-5"
            >
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-white">{board.name}</h2>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      board.status === 'available'
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : board.status === 'reserved'
                        ? 'bg-amber-500/20 text-amber-300'
                        : 'bg-rose-500/20 text-rose-300'
                    }`}
                  >
                    {board.status}
                  </span>
                </div>
                <p className="mt-1 text-xs text-cyan-400">
                  {board.mcu} • {board.architecture}
                </p>
                {board.description && (
                  <p className="mt-3 text-sm text-slate-400">{board.description}</p>
                )}
              </div>

              <button
                disabled={board.status !== 'available'}
                onClick={() => handleReserve(board._id)}
                className="mt-5 w-full rounded-lg bg-cyan-500 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-400 disabled:cursor-not-allowed disabled:bg-slate-800 disabled:text-slate-500"
              >
                {board.status === 'available' ? 'Reserve Board' : 'Unavailable'}
              </button>
            </div>
          ))
        )}
      </section>
    </div>
  );
}
