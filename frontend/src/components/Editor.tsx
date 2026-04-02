import { useRef, useCallback } from "react";

interface EditorProps {
  onCheck: (text: string) => void;
  isLoading: boolean;
}

export default function Editor({ onCheck, isLoading }: EditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);

  const execCommand = useCallback((command: string) => {
    document.execCommand(command, false);
    editorRef.current?.focus();
  }, []);

  const handleCheck = () => {
    const text = editorRef.current?.innerText.trim() ?? "";
    if (text) {
      onCheck(text);
    }
  };

  return (
    <div className="w-full">
      <div className="flex gap-1 mb-2 border border-gray-300 rounded-t-lg p-2 bg-gray-50">
        <button
          type="button"
          onClick={() => execCommand("bold")}
          className="px-3 py-1 rounded hover:bg-gray-200 font-bold"
          title="Bold"
          aria-label="Bold"
        >
          B
        </button>
        <button
          type="button"
          onClick={() => execCommand("italic")}
          className="px-3 py-1 rounded hover:bg-gray-200 italic"
          title="Italic"
          aria-label="Italic"
        >
          I
        </button>
        <button
          type="button"
          onClick={() => execCommand("underline")}
          className="px-3 py-1 rounded hover:bg-gray-200 underline"
          title="Underline"
          aria-label="Underline"
        >
          U
        </button>
      </div>
      <div
        ref={editorRef}
        contentEditable
        className="min-h-[300px] w-full border border-gray-300 border-t-0 rounded-b-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        role="textbox"
        aria-label="Text editor"
        suppressContentEditableWarning
      />
      <button
        onClick={handleCheck}
        disabled={isLoading}
        className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? "Checking..." : "Check"}
      </button>
    </div>
  );
}
