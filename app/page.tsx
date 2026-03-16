export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Dashboard</h1>
      <p className="text-gray-500">
        Overview of your courses, study progress, and upcoming review sessions.
      </p>
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="rounded border bg-white p-4">
          <div className="text-sm text-gray-400">Courses</div>
          <div className="text-3xl font-bold mt-1">—</div>
        </div>
        <div className="rounded border bg-white p-4">
          <div className="text-sm text-gray-400">Topics Covered</div>
          <div className="text-3xl font-bold mt-1">—</div>
        </div>
        <div className="rounded border bg-white p-4">
          <div className="text-sm text-gray-400">Due for Review</div>
          <div className="text-3xl font-bold mt-1">—</div>
        </div>
      </div>
    </div>
  );
}
