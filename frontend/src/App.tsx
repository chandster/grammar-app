import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Editor from "./components/Editor";
import OutputDisplay from "./components/OutputDisplay";
import HelpPage from "./components/HelpPage";

function HomePage() {
  const [output, setOutput] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleCheck = async (text: string) => {
    setIsLoading(true);
    setOutput(null);
    try {
      const res = await fetch(
        `http://localhost:8000/check?text=${encodeURIComponent(text)}`
      );
      if (!res.ok) {
        throw new Error(`Request failed with status ${res.status}`);
      }
      const data = await res.json();
      setOutput(data.result);
    } catch (err) {
      setOutput(`Error: ${(err as Error).message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <header className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
        <h1 className="text-xl font-bold">Grammar App</h1>
        <Link
          to="/help"
          className="text-blue-600 hover:text-blue-800"
          title="Help"
          aria-label="Help"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </Link>
      </header>
      <main className="max-w-3xl mx-auto px-6 py-8">
        <Editor onCheck={handleCheck} isLoading={isLoading} />
        {output !== null && <OutputDisplay text={output} />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/help" element={<HelpPage />} />
      </Routes>
    </BrowserRouter>
  );
}
