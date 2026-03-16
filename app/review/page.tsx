export default function ReviewQueuePage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Review Queue</h1>
      <p className="text-gray-500">
        Topics flagged for review, sorted by priority and last-studied date.
      </p>
      <div className="mt-6 rounded border bg-white p-6 text-gray-400 text-sm">
        Review queue is empty. Topics flagged during study sessions will appear here.
      </div>
    </div>
  );
}
