import { Link } from "react-router-dom";

export default function HelpPage() {
  return (
    <div className="min-h-screen bg-white p-8">
      <Link
        to="/"
        className="text-blue-600 hover:underline mb-4 inline-block"
      >
        &larr; Back to Editor
      </Link>
      <h1 className="text-2xl font-bold mb-4">User Guide</h1>
      <p className="text-gray-600">Help documentation coming soon.</p>
    </div>
  );
}
