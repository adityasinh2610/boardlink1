import { useEffect, useState } from 'react';
import { fetchBoards, createBoard, deleteBoard, updateBoard } from '../services/api';

export default function AdminPage() {
  const [boards, setBoards] = useState([]);
  const [name, setName] = useState('');
  const [mcu, setMcu] = useState('');
  const [architecture, setArchitecture] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const loadBoards = async () => {
    try {
      const res = await fetchBoards();
      setBoards(res.data || []);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchBoards()
      .then((res) => setBoards(res.data || []))
      .catch((err) => setError(err.message));
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await createBoard({ name, mcu, architecture, description });
      setName('');
      setMcu('');
      setArchitecture('');
      setDescription('');
      loadBoards();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleToggleMaintenance = async (board) => {
    const nextStatus = board.status === 'maintenance' ? 'available' : 'maintenance';
    try {
      await updateBoard(board._id, { status: nextStatus });
      loadBoards();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteBoard(id);
      loadBoards();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="text-2xl font-bold text-white">Web Admin Panel</h1>
      <p className="mt-1 text-sm text-slate-400">
        Register microcontroller boards and manage hardware availability.
      </p>

      {error && (
        <div className="mt-4 rounded-lg border border-rose-800 bg-rose-950/60 px-4 py-3 text-sm text-rose-300">
          {error}
        </div>
      )}

      <form
        onSubmit={handleCreate}
        className="mt-6 grid gap-4 rounded-xl border border-slate-800 bg-slate-900 p-6 sm:grid-cols-2"
      >
        <input
          type="text"
          required
          placeholder="Board Name (e.g. STM32 Nucleo-F446RE)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-cyan-500 focus:outline-none"
        />
        <input
          type="text"
          required
          placeholder="MCU (e.g. STM32F446RE)"
          value={mcu}
          onChange={(e) => setMcu(e.target.value)}
          className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-cyan-500 focus:outline-none"
        />
        <input
          type="text"
          required
          placeholder="Architecture (e.g. ARM Cortex-M4)"
          value={architecture}
          onChange={(e) => setArchitecture(e.target.value)}
          className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-cyan-500 focus:outline-none"
        />
        <input
          type="text"
          placeholder="Short description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-cyan-500 focus:outline-none"
        />
        <button
          type="submit"
          className="sm:col-span-2 rounded-lg bg-cyan-500 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-400"
        >
          Add Board
        </button>
      </form>

      <div className="mt-8 space-y-3">
        {boards.map((board) => (
          <div
            key={board._id}
            className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-slate-900 p-4"
          >
            <div>
              <h2 className="text-sm font-semibold text-white">{board.name}</h2>
              <p className="text-xs text-slate-400">
                {board.mcu} • {board.architecture} • Status: {board.status}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleToggleMaintenance(board)}
                className="rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-200 hover:bg-slate-800"
              >
                {board.status === 'maintenance' ? 'Set Available' : 'Maintenance'}
              </button>
              <button
                onClick={() => handleDelete(board._id)}
                className="rounded-lg border border-rose-800 px-3 py-1.5 text-xs text-rose-300 hover:bg-rose-950"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
