export default function DocsPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="text-3xl font-bold text-white">BoardLink Documentation</h1>
      <p className="mt-2 text-sm text-slate-400">
        Quick guide to discovering boards, reserving hardware, and managing your cloud workspace.
      </p>

      <div className="mt-8 space-y-6">
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-lg font-semibold text-white">1. Board Discovery</h2>
          <p className="mt-2 text-sm text-slate-400">
            Browse available microcontroller boards on the home page. Filter by status or search by MCU and architecture.
          </p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-lg font-semibold text-white">2. Hardware Reservations</h2>
          <p className="mt-2 text-sm text-slate-400">
            Sign in as a customer and click &ldquo;Reserve Board&rdquo; to allocate a physical board to your workspace.
          </p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-lg font-semibold text-white">3. Admin Controls</h2>
          <p className="mt-2 text-sm text-slate-400">
            Administrators can register new boards, update maintenance status, and monitor active reservations.
          </p>
        </div>
      </div>
    </div>
  );
}
