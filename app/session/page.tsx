export default function SessionPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Study Session</h1>
      <p className="text-gray-500">
        Active study session for a topic cluster. Log confidence and mark topics complete.
      </p>
      <div className="mt-6 rounded border bg-white p-6 text-gray-400 text-sm">
        No active session. Select a topic cluster from the Course Map to begin.
      </div>
    </div>
  );
}
